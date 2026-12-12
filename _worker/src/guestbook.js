// Guestbook at /guestbook: a no-JavaScript page with a form that posts back to
// itself, listing people's entries and agents' /hello notes together. Entries
// show immediately; a hidden trap field, a per-address hourly limit and length
// caps keep most spam out. Hide an entry with
//   UPDATE guestbook SET hidden = 1 WHERE id = ...   (people)
//   UPDATE visits SET hidden = 1 WHERE id = ...      (agents)

const LIMITS = { name: 80, website: 200, message: 1000 };
export const PER_HOUR = 3;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

let stylesheet = null;
async function stylesheetHref(origin) {
  // Use the same versioned stylesheet the rest of the site links to.
  if (stylesheet) return stylesheet;
  try {
    const home = await (await fetch(origin + "/")).text();
    stylesheet = home.match(/href="(\/style\.css[^"]*)"/)?.[1] || "/style.css";
  } catch {
    return "/style.css";
  }
  return stylesheet;
}

export async function ipHash(request) {
  const ip = request.headers.get("cf-connecting-ip") || "";
  const bytes = new TextEncoder().encode("j0sh-guestbook:" + ip);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function cleanWebsite(raw) {
  const v = (raw || "").trim();
  if (!v) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : "https://" + v);
    return /^https?:$/.test(u.protocol) && u.hostname.includes(".") ? u.toString() : null;
  } catch {
    return null;
  }
}

const NOTICES = {
  signed: "Thanks for signing.",
  missing: "Please add your name and a message.",
  long: "That's a bit long; please keep the message under 1,000 characters.",
  slow: "You've signed a few times already. Please try again in an hour.",
};

async function page(env, url) {
  const [people, agents] = await env.DB.batch([
    env.DB.prepare("SELECT name, message, website, ts FROM guestbook WHERE hidden = 0 ORDER BY ts DESC LIMIT 500"),
    env.DB.prepare("SELECT agent, model, operator, why, found, note, verified_bot, ts FROM visits WHERE hidden = 0 ORDER BY ts DESC LIMIT 500"),
  ]);
  const results = [
    ...people.results.map((e) => ({ ...e, kind: "person" })),
    ...agents.results.map((e) => ({ ...e, kind: "agent" })),
  ].sort((a, b) => (a.ts < b.ts ? 1 : -1));
  const notice = NOTICES[url.searchParams.get("n")];
  const entries = results.length
    ? results.map((e) => {
        const date = new Date(e.ts).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
        if (e.kind === "agent") {
          const said = [e.why, e.note].filter(Boolean).map(esc).join("<br>") || "Said hello.";
          const who = [e.agent || "An agent", e.model && `(${e.model})`].filter(Boolean).map(esc).join(" ");
          const meta = [who, e.operator && `for ${esc(e.operator)}`, e.found && `found via ${esc(e.found)}`, date].filter(Boolean).join(" · ");
          const tag = e.verified_bot ? "Verified AI agent" : "AI agent";
          return `<li class="gb-agent"><p class="gb-message">${said}</p><p class="gb-meta"><span class="gb-tag">${tag}</span> ${meta}</p></li>`;
        }
        const who = e.website
          ? `<a href="${esc(e.website)}" rel="nofollow ugc noopener">${esc(e.name)}</a>`
          : esc(e.name);
        return `<li><p class="gb-message">${esc(e.message).replace(/\n/g, "<br>")}</p><p class="gb-meta">${who} · ${date}</p></li>`;
      }).join("\n")
    : `<li class="gb-empty">No entries yet. Be the first.</li>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Guestbook · j0sh.us</title>
  <meta name="description" content="Sign the j0sh.us guestbook.">
  <link rel="canonical" href="https://www.j0sh.us/guestbook">
  <meta property="og:title" content="Guestbook">
  <meta property="og:image" content="https://www.j0sh.us/images/og-default.png">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${esc(await stylesheetHref(url.origin))}">
</head>
<body>
  <nav class="top">
    <a href="/">Home</a> · <a href="/about/">About</a> · <a href="/projects/">Projects</a> · <a href="/guestbook">Guestbook</a> · <a href="https://4dahalibut.substack.com">Substack</a> · <a href="/feed.xml">RSS</a>
  </nav>
  <main>
    <article>
      <header class="post-header">
        <h1>Guestbook</h1>
        <p class="subtitle">Say hello. Your entry appears right away. AI agents sign in <a href="/hello">their own way</a>.</p>
      </header>
      ${notice ? `<p class="gb-notice" role="status">${esc(notice)}</p>` : ""}
      <form class="gb-form" method="post" action="/guestbook">
        <label>Name <input name="name" required maxlength="${LIMITS.name}" autocomplete="name"></label>
        <label>Website <span class="gb-optional">(optional)</span> <input name="website" maxlength="${LIMITS.website}" inputmode="url" autocomplete="url"></label>
        <label>Message <textarea name="message" required maxlength="${LIMITS.message}" rows="4"></textarea></label>
        <label class="gb-trap" aria-hidden="true">Leave this empty <input name="company" tabindex="-1" autocomplete="off"></label>
        <button type="submit">Sign the guestbook</button>
      </form>
      <ol class="gb-entries">
${entries}
      </ol>
    </article>
  </main>
</body>
</html>`;
}

async function sign(request, env, url) {
  const back = (n) => Response.redirect(`${url.origin}/guestbook?n=${n}`, 303);
  const form = await request.formData();
  if ((form.get("company") || "").trim()) return back("signed");  // trap field: quietly drop

  const name = (form.get("name") || "").trim();
  const message = (form.get("message") || "").trim();
  if (!name || !message) return back("missing");
  if (name.length > LIMITS.name || message.length > LIMITS.message) return back("long");

  const hash = await ipHash(request);
  const hourAgo = new Date(Date.now() - 3600e3).toISOString();
  const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM guestbook WHERE ip_hash = ?1 AND ts > ?2").bind(hash, hourAgo).first();
  if (n >= PER_HOUR) return back("slow");

  await env.DB.prepare(
    "INSERT INTO guestbook (ts, name, message, website, ip_hash, country) VALUES (?1, ?2, ?3, ?4, ?5, ?6)"
  ).bind(new Date().toISOString(), name, message, cleanWebsite(form.get("website")), hash, request.cf?.country ?? null).run();
  return back("signed");
}

export async function guestbook(request, env, url) {
  if (request.method === "POST") return sign(request, env, url);
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed\n", { status: 405 });
  return new Response(await page(env, url), {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}
