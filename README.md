# Flagstaff Solutions

Responsive static marketing website deployed from main to Vercel.

## Local preview
Run npm run dev, then open http://localhost:4173. Run npm run check for JavaScript syntax validation.

## Site structure
- index.html: homepage, static service links, inquiry form, phone/email contact, and mobile contact bar.
- services/*.html: eleven dedicated service pages with project scope, estimate factors, FAQs, and related services.
- content/services.json: service catalog used by the page generator.
- scripts/build-service-pages.cjs: regenerate service pages with npm run build:pages after updating their content or shared homepage header/footer.
- scripts/optimize-images.cjs: reproduce responsive WebP derivatives, lightweight embedded-logo portraits, and the small PNG favicon with npm run optimize:images. Requires npm install.
- sitemap.xml and robots.txt: public page discovery. Update the origin if a custom domain is connected.

## Contact
Phone: 516-582-7938. Email: sales@flagstaffsolutions.com.
The inquiry form prepares an email draft for the visitor to send. It has no submission backend and does not save inquiries. Service-page buttons preselect the corresponding service on the homepage.

## Imagery and real-work evidence
Generated images are illustrative, not completed customer projects. Original full-resolution images are retained but the page serves optimized WebP derivatives. The SVG wordmarks embed an optimized raster portrait; they are hybrid artwork, not all-vector images.
No verified customer projects, reviews, or team biographies have been supplied. The website uses factual project-planning guidance in their place. See content/REAL-CONTENT.md for the material needed before adding those sections. content/proof.json is an empty editorial intake file, not an active integration.

## Deployment
Static site; existing Vercel Git integration deploys main. Generated service HTML and optimized assets are committed, so no build step is required. All eleven pages and the homepage use shared styles. There are no paid runtime dependencies or third-party form services.
