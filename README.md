# Atharva Nagare · Portfolio

A static, framework-free career timeline site for GitHub Pages. You only need to edit **`data.js`**.

## Add a project or a link
1. Open `data.js` and find `projects`.
2. Copy one `{ ... }` block, give it a unique `id`, and fill in `title`, `year`, `blurb`, `stack` and `status` (`live` / `building` / `archived`). Add `featured: true` to make the card wide.
3. Put URLs in `links`. The keys are `github`, `demo`, `writeup`, `paper` and `video`. Blank links are hidden, and a card with no links shows "Link coming soon".
4. Optional: add a `timeline` entry with `project: "<id>"` so the links also appear on the timeline.

Timeline entries are sorted by `date` (`YYYY-MM`). The `kind` field sets the colour and filter: `work`, `education`, `project`, `award`, `life` or `next`.

Other things you can edit in `data.js`:
- **`person.bio`, `person.now`, `person.photo`:** the intro, the "Now" card and an optional photo (`assets/me.jpg`) on the entry page.
- **`person.links.linkedin`:** add your URL and the LinkedIn button appears everywhere.
- **`github`:** your username, plus repos to `hide` or `pin`. Repos load live from GitHub, so a new public repo shows up by itself.
- **`cv.pdf`:** drop a PDF in `assets/` and point to it to get a PDF tab and a Download button. Without one, the CV page builds itself from this file and visitors can use "Save as PDF".

The site has five views, each with its own URL: `#/` (overview), `#/journey`, `#/projects`, `#/github` and `#/cv`.

## Preview locally
```powershell
python -m http.server 5510
```
Then open http://localhost:5510.

## Deploy to GitHub Pages
1. Create a repo named **`<your-username>.github.io`** (to serve at the root URL) or any other name (to serve at `/<repo>/`).
2. Push the contents of this folder to the `main` branch:
   ```powershell
   git init; git add .; git commit -m "Portfolio"; git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git; git push -u origin main
   ```
3. Go to the repo's **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save. The site goes live in about a minute.

## Themes

The site has a light (cream) and a dark (black) theme. The toggle in the header remembers the visitor's choice; first-time visitors get light. Colours are variables at the top of `styles.css`.

## Checks

GitHub Actions runs these on every push and pull request. They need Node 20+ and Chrome or Edge, nothing to install:

```bash
node tests/check-content.mjs   # data.js fields, dates and links; theme colours and contrast
node tests/check-pages.mjs     # every page, both themes, three window sizes
```
