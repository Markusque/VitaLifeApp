# ElettroService interactive demo

Static demo ready for GitHub Pages. No build step is required.

## Publish
1. Create a GitHub repository, for example `elettroservice-demo`.
2. Upload every file and folder from this package to the repository root. Keep `.github/workflows/pages.yml` and `.nojekyll`.
3. Use `main` as the default branch.
4. In GitHub go to **Settings > Pages**.
5. Under **Build and deployment > Source**, choose **GitHub Actions**.
6. Commit/push. The included workflow deploys the site automatically.
7. When the workflow succeeds, GitHub shows the public Pages URL in **Settings > Pages**.

You may alternatively choose **Deploy from a branch**, branch `main`, folder `/(root)`. In that case the workflow file is not required.

## Files
- `index.html` — entry point
- `styles.css` — visual styles and responsive phone layout
- `data.js` — fictional demo data and state logic
- `views.js` — UI rendering
- `actions.js` — interactions and simulated AI flows
- `robots.txt` — discourages search-engine crawling
- `.nojekyll` — tells GitHub Pages to serve the static files directly
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment

## Demo limitations
AI, voice input, photos, QR, email/SMS delivery and other external integrations are simulated. All business data is fictional.
