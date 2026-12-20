# Windshield Doctor — Analytics and reviews

The Google Analytics measurement tag `G-VLWH8H3111` is installed across all website pages.

## Review carousel — client demo only

The homepage and windshield replacement page show a 15-card customer reviews carousel. The carousel is static, works without any Google Places API key, and supports arrows, keyboard navigation, and mobile swipe.

Before any public deployment, remove the demo review section or replace the fictional testimonials with authentic customer statements that you have permission to display, and change the labels as appropriate. There is no Google review fetching and no associated Places API billing.

Reviews can be edited in `public/index.html` and `public/windshield-replacement.html`; the carousel controls are in `public/assets/reviews.js`.

## Other retained features

Hours: Monday–Friday, 9 AM–5 PM; closed weekends. Competitive quotes text.
Resend form: `RESEND_API_KEY`, `RESEND_FROM_EMAIL` in Vercel; primary inbox `info.Windshielddoctorautoglass@gmail.com`, CC `Windshielddoctorautoglass@gmail.com`, public display `Windshielddoctorautoglass@gmail.com`.
Deploy the ZIP contents as the Vercel project root (containing `public/`, `api/`, and `vercel.json`).
