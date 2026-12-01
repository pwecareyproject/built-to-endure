# Built to Endure — Robotics Research Exhibition

An interactive editorial gallery exploring why **open-source, reproducible, and community-driven robotics research** outlasts benchmark-maxing papers in the era of flooded conferences and AI-assisted reviewing.

Designed for **early-career robotics researchers & reviewers** (Undergraduates, Masters, PhD students, and Tenure-Track Assistant Professors) and hosted for [`pwecareyproject`](https://github.com/pwecareyproject).

## Quick Local Preview

Because the page uses standard ES modules (`type="module"`), run any lightweight local static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Adding New Robotics Works Over Break

All curated projects live in a single clean data file: **`data/works.js`**.

To add a new work:
1. Drop an editorial image or robot photo into `assets/` (e.g., `assets/plate-aloha.jpg`).
2. Duplicate one entry in `CURATED_WORKS` inside `data/works.js` and update its title, links, metrics, curatorial notes, and community voices.
3. Refresh the page — the gallery plate, filter pills, Comparative Impact Atlas, and Monograph Dossier update automatically.

## Making the Website Public While Keeping Commit History Private

Yes! Two clean ways to publish this site publicly without exposing your working commit history:

1. **Cloudflare Pages or Netlify (Easiest, Free):** Keep your source repository **private** on GitHub, and connect it to Cloudflare Pages or Netlify. The deployed website is completely public, while the repo and commit history remain private.
2. **GitHub Pages (`pwecareyproject.github.io`) with a Private Source Repo:** Keep your development repo **private**, and add a small GitHub Action that force-pushes only the final static files as a single clean commit to a public `pwecareyproject.github.io` repository whenever you push to `main`.
