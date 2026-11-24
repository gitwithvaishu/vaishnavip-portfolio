# Vaishnavi P — Portfolio (split files)

This version separates the original single-file portfolio into HTML, CSS, JavaScript behavior, and editable content data. The existing visual design and interactions are retained.

## Folder structure

```text
vaishnavi-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── theme.js
│   ├── data.js
│   └── app.js
└── assets/
```

## What belongs where?

- `index.html` — page structure and section containers.
- `css/style.css` — all styling, responsive rules, themes, and print styles.
- `js/theme.js` — applies the saved/system theme before the page renders.
- `js/data.js` — editable portfolio content: personal profile, contact links, metrics, skills, experience, education, certifications, and projects.
- `js/app.js` — interactions and rendering: navigation, theme toggle, timeline accordion, project cards and filters, modals, resume printing, contact form validation, draft saving, and toast messages.

## Run locally

You can open `index.html` directly in a browser because this version does not fetch data from a server. For a local development server, run this from the project directory:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Updating portfolio content

Edit `js/data.js` to update your profile, links, experience, education, certifications, skills, and projects. Project cards and the experience/education/certification sections are rendered from this file.

The printable resume preview is still written as HTML in `index.html` so its print layout remains easy to customize. If you update resume-specific wording, update that preview too.

## Notes

- Keep the relative file paths and folder names unchanged, or update the `<link>` and `<script>` paths in `index.html`.
- The contact form validates and opens the visitor's email client using a `mailto:` link. It does not store submissions in a database or send email from a server.
- The content has been carried over from the uploaded HTML; review dates, metrics, links, and claims before publishing.


## Important: seeing old content after editing data.js?

The site reads dynamic portfolio content from `js/data.js`. Experience, education,
certifications, skills, project cards, and the resume preview are now rendered from
that file. After replacing or editing files:

1. Save all files.
2. Restart Live Server if necessary.
3. Hard-refresh the browser (Ctrl + Shift + R on Windows/Linux, Cmd + Shift + R on Mac).
4. Confirm `index.html`, `js/data.js`, `js/app.js`, and `css/style.css` are deployed together
   and preserve their folder structure.

Local CSS and JavaScript references include a version query string to reduce stale-cache
issues. Update the version in `index.html` when making a later deployment if a host or CDN
continues serving cached assets.
