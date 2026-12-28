# AR Advance Physiotherapy and Rehabilitation Center

A responsive static website for AR Advance Physiotherapy and Rehabilitation Center in Anantapur, Andhra Pradesh.

The site includes English, Telugu and Hindi language options, physiotherapy service and condition information, a searchable exercise library with joint and spine mobility, stretching and strengthening examples, a copyable `Recovery10%` offer code, and social profile links.

## Preview locally

Open `index.html` in a browser. The supplied doctor and equipment photos are used directly from this folder.

## Publish with GitHub Pages

The included GitHub Actions workflow publishes the site when changes are pushed to the `main` branch. In the repository, enable **Settings → Pages → Build and deployment → GitHub Actions** if Pages is not enabled automatically.

Before publishing:

1. Update the Google Maps iframe and directions link in `index.html` with the clinic's exact Google Maps pin.
2. Confirm the clinic's public contact details, credentials, treatment descriptions, and discount eligibility/terms.
3. Exercise cards link to YouTube search results rather than unverified individual videos. The library is educational, not an individualized exercise prescription; patients should check movements with their physiotherapist.
4. To show patient reviews, add up to 40 genuine, permission-approved `{ name, text }` entries to `patientReviews` in `script.js`. The site intentionally does not contain invented testimonials.
5. After deployment, submit the live site URL to Google Search Console. Search engines decide when and where a site appears; SEO cannot guarantee a ranking.

## Site files

- `index.html` — content, local search metadata, structured data, contact details and map
- `styles.css` — responsive layout and visual design
- `script.js` — mobile navigation, current-year footer, exercise library and filters
- `.github/workflows/deploy.yml` — GitHub Pages deployment
