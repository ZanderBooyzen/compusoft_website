# CompuSoft Computer Support

CompuSoft Computer Support website with a service and pricing homepage, a dedicated monthly business package page, FAQs and a support request form. Package names, user bands, pricing, subscription terms and support hours are configured in `assets/monthly-packages.json`. The legacy `index_old.html` route redirects to the current pricing section.

## Cloudflare deployment

- The site assets are served from `dist/`, which contains the public pages and assets used by the active website. Keep the matching source files at the project root and in `assets/` in sync with their `dist/` copies.
- The Cloudflare Worker in `src/index.js` handles `/api/contact`, `/api/problem-report`, and `/api/quote-intake`, and serves static assets.
- Configure the `EMAIL` send-email binding in `wrangler.jsonc` before deploying.

Contact form messages and product quote requests are saved as inquiries. Wrangler's custom domain publishes the Worker at `www.compusoft.co.za`; it provisions DNS and certificates for the Worker.
