# CompuSoft Computer Support

One-page website for CompuSoft Computer Support, with service descriptions, published rates, a monthly business support plan, FAQs and a support request form. The legacy `index_old.html` route redirects to the current pricing section.

## Cloudflare deployment

- The site assets are served from `dist/`, which contains the public pages and assets used by the active website.
- The Cloudflare Worker in `src/index.js` handles `/api/contact`, `/api/problem-report`, and `/api/quote-intake`, and serves static assets.
- Configure the `EMAIL` send-email binding in `wrangler.jsonc` before deploying.

Contact form messages and product quote requests are saved as inquiries. Wrangler's custom domain publishes the Worker at `www.compusoft.co.za`; it provisions DNS and certificates for the Worker.
