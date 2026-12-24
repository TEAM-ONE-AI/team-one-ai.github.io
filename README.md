# TEAM ONE

A one-page GitHub Pages portfolio for TEAM ONE's projects from the Machine Learning for Microscopy Hackathon 3 (December 2026).

It is plain static HTML, CSS and JavaScript, so there's no build step and nothing to install. All of the content lives in **`projects.js`**.

```
index.html          page skeleton: intro, project list, team, footer
projects.js         ← the content: projects and team (edit this)
assets/site.css     styles (TEAM ONE paper, ink and green palette)
assets/site.js      renders projects.js into the page
assets/figures/     one evidence figure per project
assets/brand/       TEAM ONE logo and wordmark (original files)
assets/fonts/       Geist, Geist Mono and Newsreader (SIL OFL, licences included)
.nojekyll           tells GitHub Pages to serve the files as they are
```

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly from disk also works.

## Add a project

1. Put one figure in `assets/figures/`, e.g. `my-project.png`, about 1200 to 2000 px wide. Use a figure your team made and is allowed to publish. Don't copy upstream diagrams, datasets, movies or microscope images unless their licence allows it.
2. Open `projects.js`, copy the template at the top and paste it into the `window.PROJECTS` list where you want it to appear. The order in the list is the order on the page, and numbering is automatic.
3. Fill in the fields:
   - Required: `title`, `challenge` and `summary`.
   - Also used: `id`, `tagline`, `result` (`value` + `text`, the one key result), `figure` (`src`, `alt`, `caption`, `width`, `height` in pixels) and `note`.
   - `links`: any of `code`, `report`, `video` and `demo`. **Leave a link out until it is confirmed and public.** A missing link is simply not shown.
   - `video`: a YouTube/Vimeo URL or a direct `.mp4`/`.webm` file. The player loads only when someone presses *Play video*. Optional `poster` sets the still image.
   - `hidden: true` keeps a project off the page while details are pending.
4. Preview locally and check the page at phone and desktop widths.

Ground every number in the project's report or result files, and say what it was measured on.

## Team and social links

At the bottom of `projects.js`, `window.TEAM` has two lists:

```js
window.TEAM = {
  members: [{ name: "…", role: "…", url: "…", links: [{ label: "ORCID", url: "https://…" }] }],
  social: [{ label: "Bluesky", url: "https://…" }],
};
```

Each list appears in the Team section once it has entries. Add only links the team has approved.

## Deploy (GitHub Pages)

This is the organisation site, so the repository must be named `team-one-ai.github.io` under the `TEAM-ONE-AI` organisation. It will be served at `https://team-one-ai.github.io/`.

```sh
git remote add origin git@github.com:TEAM-ONE-AI/team-one-ai.github.io.git
git push -u origin main
```

Then on GitHub go to **Settings → Pages → Build and deployment**, choose *Deploy from a branch*, then `main` and `/ (root)`. Later pushes to `main` redeploy automatically within a minute or two. All paths are relative, so the site also works from a project-site URL or a fork.

### Before publishing

- Check that every code, report and video link opens for a signed-out visitor. On 18 Dec 2026 all of them did.
- Use plain `https://www.youtube.com/watch?v=…` links for videos, not YouTube Studio `…/edit` links.

## Figure sources

| Figure | Source |
|---|---|
| `cascade-hunters-fig1.png` | `mic3-cascade-hunters/docs/figures/report_fig1_inverse.png` (report FIG. 1, unchanged) |
| `short-pulse-hot-film-fig1b.png` | Panel (b) cropped from `mic3-waviks-2.9/docs/figures/report_fig1_thermal.png`. The labels of neighbouring panel (c) are painted out. |
| `physaudit-si-002.png` | Drawn for this site from the numbers in `mic3-temview-audit/findings/07-silicon-double-diffraction/REPORT.md`: TEM-view at 1,000 mm and 3 px, patched values from `repro.py --check-fix`, and abTEM at 192². |
| `scope-fig1.png` | `mic3-gui-agent/docs/figures/report_fig1_demo.png` (report FIG. 1, unchanged) |
| `twinlitho-fig1.png` | `mic3-twinlitho/docs/figures/report_fig1_planning.png` (report FIG. 1, unchanged) |
| `know-when-to-stop-overview.png` | `mic3-know-when-to-stop/results/overview.png` (unchanged) |
| `force-curve-reconstruction-overview.png` | `mic3-force-curve-reconstruction/results/overview.png` (unchanged) |
| `ising-descriptors-overview.png` | `mic3-ising-descriptor-learning/reports/results/overview.png` (unchanged) |

The logo and wordmark are the original TEAM ONE files from `mic3-cascade-hunters/docs/brand/`.
