# j0sh.us

Jekyll site served by GitHub Pages at https://www.j0sh.us.

Public posts from https://4dahalibut.substack.com are mirrored hourly by the
`substack-sync` job in ~/workspace/mac-jobs (Substack blocks GitHub Actions),
which runs `_scripts/sync_substack.py` and pushes any changes.
The script owns `_posts/substack/` (HTML posts at `/p/<slug>/`, canonical to
Substack) and `p/` (raw Markdown at `/p/<slug>.md`); don't edit those by hand.

Run the sync locally:

    pip install -r _scripts/requirements.txt
    python _scripts/sync_substack.py
