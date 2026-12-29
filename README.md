# madhavthakur.com — v1 starter

Static, framework-free starter for Cloudflare Pages.

## Structure
- `index.html` — homepage
- `essays/`, `leverage/`, `models/`, `notes/`, `about/`, `now/` — content sections
- `assets/css/styles.css` — design tokens, typography and responsive layout
- `assets/js/site.js` — theme toggle, year and newsletter placeholder
- `feed.xml`, `sitemap.xml`, `robots.txt` — publishing basics

## Important before launch
- Replace sample notes and essay copy with original, verified writing. The sample is scaffolding, not a claim about your actual experience.
- Replace generic LinkedIn, X and Chess.com links with your real profile URLs.
- Newsletter form is intentionally not connected. Choose a provider and add its official embed/action before collecting emails.
- Search/filter is not yet wired: implement once we have a real content index and enough entries to make it useful.
- Add a real social preview image (1200×630), favicon and unique metadata for each page.
- Update RSS and sitemap whenever publishing.

## Deploy using GitHub + Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder to its root.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository; framework preset **None**, build command blank, output directory `/`.
4. Deploy and test the `*.pages.dev` URL.
5. In Pages → Custom domains, add `madhavthakur.com` and follow the DNS instructions.
6. At Hostinger, change DNS/nameservers exactly as Cloudflare instructs. Preserve MX, SPF, DKIM and DMARC records so `me@madhavthakur.com` keeps working.
7. Test every route, mobile layout, HTTPS and RSS.

This static site can use Cloudflare Pages' free tier. No paid hosting is required for this starter.
