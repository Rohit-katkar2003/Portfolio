# Rohit Katkar — personal site

A small, static portfolio for an AI/ML engineer. Five main pages (plus three draft article placeholders), one stylesheet, a small vanilla script, a self-hosted Mermaid build for the project diagrams, no framework, no build step, and no external requests. The design is editorial: warm paper tones, a serif display face, restrained color, and a lot of whitespace.

## Pages

| URL | File |
| --- | --- |
| `/` | `index.html` |
| `/about/` | `about/index.html` |
| `/projects/` | `projects/index.html` |
| `/writing/` | `writing/index.html` |
| `/say-hi/` | `say-hi/index.html` |
| `/writing/enterprise-rag-agentic-ai/` | `writing/enterprise-rag-agentic-ai/index.html` (draft) |
| `/writing/pid-to-3d/` | `writing/pid-to-3d/index.html` (draft) |
| `/writing/lidar-3d-reconstruction/` | `writing/lidar-3d-reconstruction/index.html` (draft) |

## Structure

```
.
├── index.html
├── about/index.html
├── projects/index.html
├── writing/
│   ├── index.html
│   ├── enterprise-rag-agentic-ai/index.html
│   ├── pid-to-3d/index.html
│   └── lidar-3d-reconstruction/index.html
├── say-hi/index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js             # theme toggle + home-page role rotator
│   ├── js/diagrams.js         # Mermaid render + theme re-render
│   ├── js/vendor/             # self-hosted Mermaid 11 (MIT)
│   ├── fonts/                 # self-hosted Newsreader + Inter (subset to site text)
│   ├── favicon.svg
│   └── og-image.png
├── Resume/ROHIT_RESUME.pdf    # preserved from the previous site
└── README.md
```

## Local preview

The site uses directory URLs (`/about/`, `/projects/`), so preview it through a local server rather than opening the files directly.

```bash
# from the repository root
python -m http.server 8000
```

Then open <http://localhost:8000>.

Any static server works — `npx serve`, `php -S localhost:8000`, or the VS Code Live Server extension (the existing `.vscode/settings.json` uses port 5501).

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. The site will be published at `https://<username>.github.io/<repository>/`.

All links are relative, so the site works both at a user site root and under a repository subpath. Directory `index.html` files provide the clean URLs.

## Deploy to Netlify

1. Connect the repository in Netlify, or drag the project folder onto the Netlify dashboard.
2. Leave the build command empty.
3. Set the publish directory to `.` (the repository root).
4. Deploy.

No environment variables, redirects, or build plugins are required.

## Before going live

- **Canonical URLs.** Each page has a commented placeholder in `<head>`. Once the domain is known, replace it with a real `<link rel="canonical" href="https://…">`.
- **Open Graph image.** `og:image` currently uses a relative path so the site works without a domain. For the most reliable social previews, change it to an absolute URL after deployment.
- **Email.** The site uses `katkarrohit203@gmail.com`, matching the résumé PDF in `Resume/`. Update the `mailto:` links and contact copy if the address changes.
- **Draft articles.** The three writing entries are explicitly marked as drafts. Replace the placeholder pages with real articles when they are ready, and remove `noindex` from those pages at that point.

## Notes

- **Fonts.** Newsreader and Inter are self-hosted as WOFF2 subsets under `assets/fonts/`, trimmed to the characters used on the site (the italic Newsreader face is trimmed to the subtitle only). Both are licensed under the SIL Open Font License 1.1; see `assets/fonts/OFL.txt`. If you add copy with characters outside the current set, regenerate the subsets with `pyftsubset` or re-download the full fonts.
- **JavaScript.** Minimal vanilla JavaScript in `assets/js/main.js` for the theme toggle and the home-page role rotator. `assets/js/diagrams.js` renders the Mermaid diagrams on the projects page and re-renders them when the theme changes. A tiny inline script in each `<head>` applies a saved theme before paint to avoid a flash. No framework, no build step, and no network calls.
- **Dark mode.** Follows `prefers-color-scheme` by default. The header toggle overrides it and stores the choice in `localStorage` under `theme`.
- **Architecture diagrams.** The projects page uses Mermaid flowcharts inside `<pre class="mermaid">` blocks. The source uses `{{token}}` placeholders for colors; `assets/js/diagrams.js` fills them from a light/dark palette before rendering, so the diagram follows the theme. Edit the flowchart text in `projects/index.html` to change a diagram. The draft article pages still use the `.arch` component in `assets/css/style.css`: a numbered stage timeline with six color tones, branch pills, and an optional stores strip. To add a stage there, copy an `<li class="arch-stage" data-tone="…">` block and choose a tone: `blue`, `violet`, `amber`, `green`, `rose`, or `slate`.
- **Mermaid.** Mermaid 11 is self-hosted at `assets/js/vendor/mermaid.min.js` (MIT; see `mermaid.LICENSE`) and loaded only on the projects page. It is about 3.5 MB, so keep it off pages that do not need diagrams.
- **Dynamic role.** The home subtitle rotates through the roles listed in the `data-roles` attribute in `index.html`. Edit that attribute to change them; the initial text is the first role.
- **Motion.** A short page-load fade and a subtle role crossfade; both are disabled under `prefers-reduced-motion`.
- **Accessibility.** Skip link, semantic landmarks, visible focus states, `aria-current` on the active nav item, and a logical heading order.
- **Performance.** No external requests, no images on the pages, preloaded fonts, a single stylesheet, and small local scripts. Mermaid is loaded only on the projects page.
