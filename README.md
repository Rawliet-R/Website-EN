# Rawliet.EN (English edition)

English version of the Rawliet website. Only MNN Learning (English edition) is live; the other apps are "Coming Soon".
SSW Learning Center has no English edition and is not listed.

## Before deploying
- Site domain: https://hub-en.rawliet-app.uk (default in `app/layout.js`; override with `NEXT_PUBLIC_SITE_URL`).
- App URL: `config/apps.js` -> `MNN_EN_URL` (currently https://mnn-en.rawliet-app.uk).
- Public download counter uses the Firestore doc `downloadStats/mnn-en` (separate from the Indonesian site).
  `config/firebase.js` still points at the Indonesian site's Firebase project: use a new project if you want separate data.
- Legal pages: the Indonesian Privacy Policy / Terms were removed. Add English pages (drafts exist in the app's `legal-drafts/`,
  they need review) and link them in `components/Footer.js` and `app/support/page.js`.
- Social links in `config/socials.js` are the English accounts (Instagram, TikTok, YouTube, Facebook). No WhatsApp group.
- Removed on purpose: bundle banner and promo toast (Rupiah pricing), reviews section (shared Indonesian reviews).

Run locally: `npm install && npm run dev`
