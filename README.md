# Dukaan OS — GitHub-ready website + dashboard demo

This project is a static, GitHub Pages-compatible frontend prototype that preserves the supplied Dukaan OS direction:
- Bebas Neue display typography and Inter body typography
- Dark charcoal/black palette with coral accent
- Modules, Why Dukaan, Cities, demo request and help sections
- A separate dashboard preview with interactive sample inventory and sample bill creation

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Publish free with GitHub Pages
1. Create a **public** repository named `dukaan-os` on GitHub.
2. Upload the contents of this folder (not the outer folder itself) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages deployment. Your URL will look like:
   `https://YOUR-USERNAME.github.io/dukaan-os/`

## Important prototype limitations
- The dashboard is a frontend demo. Product additions and demo requests use browser `localStorage` only.
- Data is stored only in the current browser/device and is not shared between users.
- There is no real login, database, payment processing, GST invoice engine, cloud sync, role permissions or backup.
- Do not enter real customer personal information, passwords, financial records or business-confidential data.
- The demo request form currently saves a local preview record only. Before launch, connect a trusted form backend (for example, Formspree or your own API) and update the contact email.
- The current figures and customers shown in the dashboard are illustrative demo data, not real business results.
- For production use, add a secure backend, database, authentication, authorization, validation, backups and privacy/security review.

## Customise
- Colours and layout: `assets/css/style.css`
- Landing page interactions: `assets/js/site.js`
- Dashboard demo interactions: `assets/js/dashboard.js`
- Main page: `index.html`
- Dashboard preview: `dashboard.html`

## Images
The poster and city tiles use CSS gradients rather than remote image dependencies, so the page still renders if external image services are unavailable. Replace these gradients with properly licensed shop photography if desired.


## Photo assets update
This version includes five original generated retail photos in `assets/images/`.
The landing-page feature posters, 14 module tiles, and Why Dukaan cards now use these local image files. Because the images are stored in the repository, they do not depend on an external image host.


## Cities section
The city directory is intentionally text-only. City names are displayed in a clean responsive grid with subtle dividers; no city photos, gradients, or image placeholders are used.


## Consolidated visual update
- Each of the 14 module cards now has its own distinct image file under `assets/images/module-*.jpg`.
- The five hero posters use separate local retail photographs.
- The three Why Dukaan cards use separate supporting images.
- The Cities section is text-only: no photos, gradients, or placeholder image blocks.
- All images are stored locally in this repository; no remote image host is required for these visuals.
- Existing landing page, dashboard prototype, navigation, and local demo-form behavior are preserved.
