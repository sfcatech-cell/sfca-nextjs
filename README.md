# Springforth Capital Advisors

The corporate site runs on Next.js 16.4, React 19.3 and TypeScript. It uses the App Router, global CSS, CSS modules and Lucide icons. Manrope and Inter are served locally. Both pages export as static HTML with images and scripts alongside them.

## Local preview

Use Node.js 24 and npm. Run `npm ci` once in a fresh checkout, then `npm run dev` to develop at [localhost on port 3005](http://localhost:3005). To preview the static files, run `npm run build` and then `npm start`. Both previews use port 3005, so run one at a time.

## Checks and deployment

- `npm run typecheck` checks the TypeScript sources.
- `npm test` checks the staff groups, images, links and email drafts with Vitest.
- `npm run build` regenerates `out/`. Serve its **contents** from the root of a static website with directory index support. A local web server is needed to preview the root-relative assets.
- The included website ZIP contains the ready-to-host files. Rebuild and package `out/` again after making changes.

## Content and maintenance

- Update the directory, services, sectors and office information in `app/content.ts`. Save each portrait as `<id>.webp` under `public/team/` or `public/leadership/` to match the person's group and ID. The 2026 profile takes precedence for staff names, roles and groups.
- In [Our leadership](http://localhost:3005/#leadership) and [Our team](http://localhost:3005/#team), press and hold a card with a mouse or finger to enlarge its profile. Keyboard users can hold Space or Enter on a focused card. Releasing or pressing Escape closes the preview. Only Leadership portraits have the green highlight and hover animation. LinkedIn badges work independently. The interaction is in `app/people-grid.tsx` and `app/page.module.css`.
- The homepage is in `app/page.tsx`. The headline and four figures are in `app/hero.tsx`. The sector descriptions are editorial examples of advisory needs.
- [Sectors we serve](http://localhost:3005/#sectors) advances by one card every three seconds. Adjust `rotationInterval` in `app/sectors.tsx` to change the timing in milliseconds. Rotation pauses on hover, keyboard focus within the cards and while a sector is open. Reduced motion starts the row paused. The play and pause control, arrows and touch scrolling remain available.
- Edit [Selected Transactions](http://localhost:3005/#transactions) in `app/transactions-data.ts`. Each company has a logo and an illustration under `public/transactions/`. Keep the transaction value null when the deal type is unpublished. See [company sources and artwork](docs/transactions.md). The logo tabs wrap on narrower screens. Visitors can select a logo, use the keyboard or swipe across the company details. Reduced motion displays the complete text and image immediately.
- The [published financing article](https://springforthcap.com/equity-or-structured-debt-choosing-the-right-capital-route/) is condensed into its own static page under the same URL path. Other WordPress pages are outside this export.
- [Events](http://localhost:3005/#events) shows 18 photos on desktop and the original 12 at widths up to 700px. The outer thumbnails crop at the section edges. Select a photo to see the full frame, use the arrows to browse and press Escape to close. To replace a photo, run `npm run event:photo -- 1 "path/to/photo.jpg"` with its file ID from `app/events.tsx`. ID 4 also appears behind the quote. The command saves both sizes in `public/events/`. Update the description, orientation and thumbnail focus in `app/events.tsx` and rebuild.
- The [contact globe](http://localhost:3005/#contact) stays still until the cursor moves over the section. One pass lights up the routes for about 2.5 seconds. Touch and reduced motion keep the globe still. Edit the routes and timing in `app/contact-globe.tsx`.
- The consultation form opens a draft addressed to the firm in the visitor’s email application. The visitor sends the draft. The site stores no enquiries and requires no API, database, keys or authentication.
- The [About Us animation](http://localhost:3005/#about) draws the growth curve once as it scrolls into view. The five icons appear over 3.4 seconds. Selecting an icon changes the description, which stays in place until another icon is selected. Reduced motion displays the completed diagram immediately.
- Edit the five stages in `app/content.ts`, the diagram in `app/growth-path.tsx` and the timing and styles in `app/growth-path.module.css`. See [the image sources and generation prompts](docs/imagery.md) for the artwork.
