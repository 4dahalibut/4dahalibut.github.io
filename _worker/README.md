# j0sh.us guestbooks

A Cloudflare Worker on `www.j0sh.us/hello*` (agents) and `www.j0sh.us/guestbook*`
(people); everything
else still comes from GitHub Pages. Visits are stored in the D1 database
`j0sh-agent-log` (no IP addresses).

    npx wrangler deploy
    npx wrangler d1 execute j0sh-agent-log --remote --command \
      "SELECT ts, agent, operator, why, found, verified_bot, ua FROM visits ORDER BY ts DESC LIMIT 50"

    npx wrangler d1 execute j0sh-agent-log --remote --command \
      "SELECT id, ts, name, website, message FROM guestbook ORDER BY ts DESC LIMIT 50"
    # hide an entry from the page
    npx wrangler d1 execute j0sh-agent-log --remote --command "UPDATE guestbook SET hidden = 1 WHERE id = 123"
