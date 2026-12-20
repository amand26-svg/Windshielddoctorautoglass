# Windshield Doctor — Google Analytics & Google Reviews setup

## Google Analytics (already installed)
Every website HTML page has the Google tag with Measurement ID `G-VLWH8H3111` immediately before `</head>`. You do **not** need to add it again in Vercel.

To verify after production deployment, go to Google Analytics → Reports → Realtime and visit the website. You can also use Google Tag Assistant. Browser tracking protection and consent settings may affect measurement.

## Business hours and competitive quote text (already installed)
Monday–Friday 9:00 AM–5:00 PM; Saturday and Sunday closed. Business hours appear in the contact details and global footer, as well as business structured data.

## Live Google Reviews carousel (requires a Google Places API connection)
The carousel is already coded directly beneath the three service links on the homepage. It also appears on the windshield replacement service page. It only displays genuine reviews supplied by the Google Places API; we have not created or copied fake reviews.

Google Analytics and the Google Reviews API are **different Google services**. Your Google Analytics tag alone does not provide reviews.

1. Make sure your Windshield Doctor Auto Glass Google Business Profile exists for the correct Sarnia location, **523 Vidal Street South**.
2. In Google Cloud Console, create or choose a project, enable **Places API (New)**, and enable billing. Place Details reviews are chargeable at the **Enterprise + Atmosphere** tier. Set quota / billing alerts to avoid unexpected charges.
3. Create a server-side Google Maps Platform API key, restricting it to Places API (New). Do not set an HTTP referrer website restriction on a *server-side* key; use API restrictions and, where compatible, server restrictions. Never place this key in public JavaScript.
4. Find your business's **Place ID** using [Google Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) or Google Cloud Text Search (New). Verify it matches your business, not a similarly named business elsewhere.
5. In Vercel → Windshield Doctor project → Settings → Environment Variables (Production), add:

   - `GOOGLE_PLACES_API_KEY` = your Google Maps Platform API key (Secret)
   - `GOOGLE_PLACE_ID` = your exact Google Place ID (Config, e.g. `ChIJ...`)

6. Save the variables and trigger a new Production deployment. Visit the homepage, scroll to Reviews from Google, and check that authentic cards load. Each review includes stars, text, author attribution, date and links back to Google Maps. Google supplies up to five reviews, ordered by its relevance default.

If the Google configuration is not present, the website keeps a clean **View on Google Maps** reviews link visible instead of showing invented testimonials. If the business has no Google reviews yet, the link remains visible. No reviews or ratings are embedded in the source code.

The web function `api/reviews.mjs` makes an on-demand call only after the review section approaches the viewport. Review results are not cached/stored. You can disable API calls by deleting the two `GOOGLE_` environment variables and redeploying.

## Existing quote email setup
Preserved: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, primary inbox `info.Windshielddoctorautoglass@gmail.com`, and CC `Windshielddoctorautoglass@gmail.com`. The visible contact email is `Windshielddoctorautoglass@gmail.com`.

## Deployment
Upload the **contents** of this ZIP (not an enclosing folder). `public/`, `api/` and `vercel.json` belong at the project root. Do not set the root directory to `public` or the serverless functions may not be deployed. Framework preset **Other**, output directory **public**.
