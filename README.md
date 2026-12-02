# Flagstaff Solutions

Local, responsive marketing website with an original SVG mountain logo and all eleven service categories from the brief, including tree removal.

## Preview

Run `npm run dev` in this folder, then open http://localhost:4173. No packages need installing. `npm run check` validates JavaScript syntax.

## Files

- `index.html`: page content and accessible inquiry form
- `styles.css`: responsive design
- `app.js`: service catalog, filters, service dialogs, mobile navigation, email inquiry preparation
- `assets/logo.svg`: reusable vector logo
- `assets/hero.png`: AI-generated illustrative mountain setting; not a photograph of completed company work
- `assets/reference.png`: supplied brand reference, displayed as a crop for Luka and Leda

## Before launch

Confirm the email address from the reference, service area, offered services, and any licensing/insurance language. The supplied 555 phone number was intentionally omitted. No testimonials, credentials, completed projects, or guaranteed response times are claimed. The inquiry form prepares an email for the visitor to send; it has no backend and does not save submissions. Add a real form endpoint if desired before launch. Google Fonts are optional remote resources with system fallbacks. All image assets are local.

## Later Vercel deployment

This is a static site. Select this folder as the project root, use the Other framework preset, and leave the build command unset. Deployment has not been performed.

## Dog logo assets

The primary logo is now a scalable line-art portrait of Luka and Leda. Use assets/logo.svg on light backgrounds, assets/logo-reversed.svg on dark backgrounds, assets/dogs-mark.svg for the standalone emblem, and assets/dogs-icon.svg at favicon sizes. Keep the proportions intact. The original mountain logo is preserved as assets/logo-mountain-original.svg.

