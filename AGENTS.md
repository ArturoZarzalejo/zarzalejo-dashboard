# How an assistant works here

For any assistant. Arturo's public site: static HTML and CSS served by GitHub Pages from `main`, no build.
This repo is public: nothing private goes in.

- **Reading**: the files as they are (`index.html`, `privacidad.html`, `style.css`, `map.yml`).
- **The only way to write**: a change made by Claude Code with Arturo, in a separate worktree, with
  `node .github/check.mjs` green, pushed straight to `main`. What lands on `main` is published at once.
- **What never goes in**: a client's or an employer's name, tokens or secrets, anything that is not meant to be
  read by anyone.
- **The privacy policy stays** (`privacidad.html`, linked from the home page): Google asks for it for the
  channel-data app. The check refuses a home page without that link.
- **If something fails**, say so to Arturo in one line with the first line of the error, and do not do it another
  way.

## Commands

| Command | Reads or writes | Rehearsal | Exit codes |
| --- | --- | --- | --- |
| `node .github/check.mjs` | reads the pages | – | 0 every local link is there · 1 something is broken, listed |
