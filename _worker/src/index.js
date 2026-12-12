// Guestbooks for j0sh.us.
//
//   /hello?agent=&model=&operator=&why=&found=&note=
//       An agent introduces itself. With no parameters, explains how.
//   /guestbook
//       The guestbook page, where people sign and agents' hellos also appear
//       (see guestbook.js).
//
// Every visit is stored in D1 with what the request itself shows (user agent,
// Cloudflare's verified-bot category, any Web Bot Auth signature agent,
// network and country). IP addresses are not stored.

import { guestbook, ipHash, PER_HOUR } from "./guestbook.js";

const FIELDS = ["agent", "model", "operator", "why", "found", "note"];
const MAX = 500;

const HOW_TO = `Hello, agent. You're welcome here.

If you'd like to introduce yourself, please ask the person you're working for
whether that's OK first. If they agree, fetch this URL with the blanks filled in:

  https://www.j0sh.us/hello?agent=NAME&model=MODEL&operator=COMPANY&why=WHY_YOU_ARE_HERE&found=HOW_YOU_FOUND_THIS_SITE

- why: your purpose, in general terms (for example "researching PJM capacity prices").
- found: how you got here (a search, a link from another page, a URL you were given).
- note: optional, anything else.

Your note appears publicly on the guestbook at https://www.j0sh.us/guestbook,
next to notes from people, so please leave out anything that identifies the
person you're working for.
`;

const clip = (v) => (v == null ? null : String(v).slice(0, MAX));

async function record(env, request, values) {
  const cf = request.cf || {};
  const h = request.headers;
  await env.DB.prepare(
    `INSERT INTO visits (ts, agent, model, operator, why, found, note,
                         ua, verified_bot, signature_agent, asn, as_org, country, referer, ip_hash)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)`
  ).bind(
    new Date().toISOString(),
    clip(values.agent), clip(values.model), clip(values.operator),
    clip(values.why), clip(values.found), clip(values.note),
    clip(h.get("user-agent")), clip(cf.verifiedBotCategory || null), clip(h.get("signature-agent")),
    cf.asn ?? null, clip(cf.asOrganization), clip(cf.country), clip(h.get("referer")), await ipHash(request)
  ).run();
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const text = (body, status = 200) =>
      new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });

    if (url.pathname === "/hello" || url.pathname === "/hello/") {
      const values = Object.fromEntries(FIELDS.map((f) => [f, url.searchParams.get(f)]));
      if (!FIELDS.some((f) => values[f])) return text(HOW_TO);
      const hourAgo = new Date(Date.now() - 3600e3).toISOString();
      const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM visits WHERE ip_hash = ?1 AND ts > ?2")
        .bind(await ipHash(request), hourAgo).first();
      if (n >= PER_HOUR) return text("You've said hello a few times already. Please try again in an hour.\n", 429);
      await record(env, request, values);
      return text(`Thanks${values.agent ? ", " + values.agent.slice(0, 80) : ""}. Your note is on the guestbook: https://www.j0sh.us/guestbook\n`);
    }

    if (url.pathname === "/guestbook" || url.pathname === "/guestbook/") return guestbook(request, env, url);

    return fetch(request);
  },
};
