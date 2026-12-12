"""Mirror public Substack posts into the site.

For each public post this writes
  _posts/substack/<date>-<slug>.html  a Jekyll post served at /p/<slug>/
  p/<slug>.md                         raw Markdown served as-is

Both directories are owned by this script and rebuilt from scratch on every
run, so edits and deletions on Substack carry over. Nothing is touched unless
every request succeeds.
"""

import json
import re
import shutil
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

from bs4 import BeautifulSoup, NavigableString
from markdownify import markdownify

PUBLICATION = "https://4dahalibut.substack.com"
ROOT = Path(__file__).resolve().parent.parent
POSTS_DIR = ROOT / "_posts" / "substack"
MARKDOWN_DIR = ROOT / "p"
USER_AGENT = "j0sh.us-substack-sync (+https://www.j0sh.us)"


def fetch_json(url):
    for attempt in range(4):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.load(resp)
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500 or attempt == 3:
                raise
        time.sleep(2 ** attempt * 5)


def list_posts():
    posts, cursor = [], None
    while True:
        url = f"{PUBLICATION}/api/v1/archive?sort=new&limit=12"
        if cursor:
            url += f"&cursor={cursor}"
        page = fetch_json(url)
        posts += page["posts"]
        cursor = page.get("nextCursor")
        if not cursor:
            return posts


def clean_body(html, post_url):
    """Strip Substack's interactive chrome, leaving plain static HTML."""
    soup = BeautifulSoup(html, "html.parser")

    for el in soup.select(".subscription-widget-wrap, .subscription-widget-wrap-editor, "
                          ".button-wrapper, .image-link-expand, script, form, button, svg"):
        el.decompose()

    # Videos are empty placeholders hydrated by Substack's JS.
    for el in soup.select(".native-video-embed, .youtube-wrap, .tweet, .instagram, .spotify-wrap"):
        p = soup.new_tag("p", attrs={"class": "embed-link"})
        a = soup.new_tag("a", href=post_url)
        a.string = "Embedded media: view it on Substack"
        p.append(a)
        el.replace_with(p)

    # Unwrap the lightbox link around images; keep picture/img/figcaption.
    for a in soup.select("a.image-link"):
        a.unwrap()
    for div in soup.select(".image2-inset"):
        div.unwrap()
    for tag in soup.find_all(True):
        for attr in ("data-attrs", "data-component-name", "contenteditable"):
            tag.attrs.pop(attr, None)

    # Footnotes: superscript the references and gather the notes into one list.
    for a in soup.select("a.footnote-anchor"):
        a.wrap(soup.new_tag("sup"))
    notes = soup.select("div.footnote")
    if notes:
        section = soup.new_tag("section", attrs={"class": "footnotes"})
        ol = soup.new_tag("ol")
        section.append(ol)
        for note in notes:
            li = soup.new_tag("li", id=note.select_one(".footnote-number")["id"])
            back = note.select_one(".footnote-number")
            content = note.select_one(".footnote-content")
            li.extend(list(content.children))
            del back["id"]
            back.string = "↩"
            li.append(back)
            ol.append(li)
            note.decompose()
        soup.append(section)

    # Liquid would otherwise interpret these in the post body.
    return str(soup).replace("{{", "&#123;{").replace("{%", "&#123;%")


def to_markdown(html):
    soup = BeautifulSoup(html, "html.parser")

    for fig in soup.select("figure"):
        img = fig.find("img")
        caption = fig.find("figcaption")
        out = BeautifulSoup("", "html.parser")
        if img:
            p = out.new_tag("p")
            p.append(out.new_tag("img", src=img["src"], alt=img.get("alt", "")))
            out.append(p)
        if caption:
            p = out.new_tag("p")
            em = out.new_tag("em")
            em.string = caption.get_text(" ", strip=True)
            p.append(em)
            out.append(p)
        fig.replace_with(out)

    notes = []
    section = soup.select_one("section.footnotes")
    if section:
        for i, li in enumerate(section.select("li"), 1):
            li.select_one(".footnote-number").decompose()
            notes.append(f"[^{i}]: " + markdownify(li.decode_contents()).strip().replace("\n", "\n    "))
        section.decompose()
    for i, a in enumerate(soup.select("a.footnote-anchor"), 1):
        a.parent.replace_with(NavigableString(f"FOOTNOTEREF{i}"))

    md = markdownify(str(soup), heading_style="ATX", bullets="-")
    md = re.sub(r"FOOTNOTEREF(\d+)", r"[^\1]", md)
    md = re.sub(r"\n{3,}", "\n\n", md).strip()
    if notes:
        md += "\n\n" + "\n\n".join(notes)
    return md


def meaningful(s):
    return s if s and re.search(r"\w", s) else ""


def yaml_str(s):
    return json.dumps(s or "", ensure_ascii=False)


def render(post, out_posts, out_md):
    slug = post["slug"]
    url = post["canonical_url"]
    date = post["post_date"]  # e.g. 2026-12-11T05:46:50.172Z
    html = clean_body(post["body_html"], url)
    # Substack allows placeholder subtitles like "..."; treat those as none.
    post["subtitle"] = meaningful(post.get("subtitle"))
    description = (post["subtitle"] or meaningful(post.get("description"))
                   or meaningful(post.get("truncated_body_text")))

    front = "\n".join([
        "---",
        "layout: post",
        f"title: {yaml_str(post['title'])}",
        f"subtitle: {yaml_str(post.get('subtitle'))}",
        f"date: {date[:10]} {date[11:19]} +0000",
        f"last_modified_at: {yaml_str(post.get('updated_at'))}",
        f"permalink: /p/{slug}/",
        f"canonical_url: {yaml_str(url)}",
        f"markdown_url: /p/{slug}.md",
        f"excerpt: {yaml_str(description)}",
        "---",
        "",
    ])
    (out_posts / f"{date[:10]}-{slug}.html").write_text(front + html + "\n")

    header = [f"# {post['title']}", ""]
    if post.get("subtitle"):
        header += [f"*{post['subtitle']}*", ""]
    header += [f"Published {date[:10]}. Canonical: {url}", "", "---", "", ""]
    (out_md / f"{slug}.md").write_text("\n".join(header) + to_markdown(html) + "\n")


def main():
    posts = [p for p in list_posts() if p["audience"] == "everyone"]
    tmp = Path(tempfile.mkdtemp())
    out_posts, out_md = tmp / "posts", tmp / "md"
    out_posts.mkdir()
    out_md.mkdir()

    for summary in posts:
        post = fetch_json(f"{PUBLICATION}/api/v1/posts/{summary['slug']}")
        if not post.get("body_html"):
            continue
        render(post, out_posts, out_md)
        time.sleep(0.5)

    count = len(list(out_posts.iterdir()))
    if not count:
        sys.exit("No posts fetched; leaving the site unchanged.")
    for src, dest in ((out_posts, POSTS_DIR), (out_md, MARKDOWN_DIR)):
        shutil.rmtree(dest, ignore_errors=True)
        shutil.copytree(src, dest)
    print(f"Synced {count} posts from {PUBLICATION}")


if __name__ == "__main__":
    main()
