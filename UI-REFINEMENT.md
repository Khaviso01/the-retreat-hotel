# The Retreat — UI refinement

The original React/Vite architecture, routes, API contracts, server and database files are retained. The forest green, teal, cream and white palette remains unchanged. Geist is loaded alongside the existing Playfair Display and DM Sans fallback via Google Fonts.

## Changes
- Shared premium stylesheet: guest editorial typography, larger hero, photographic borderless hotel cards, search layout, booking and account surfaces, authentication tabs, loading indicators, focus states, reduced motion.
- Guest navigation: desktop labels and active indicators, mobile access to Explore and Alerts alongside existing destinations, structured footer.
- Administration: forest sidebar, responsive drawer and dismissible backdrop, KPI hierarchy, tables, forms, charts and account surfaces.
- Favourite button accessibility and loading status semantics.

## Run locally
From the project root, follow the existing README for server environment and database setup, then run `npm install` and `npm run dev`. Run `npm run build -w client` for the frontend build. Test both guest and administrator flows at desktop and mobile sizes before deployment.

## Validation limits
All client TypeScript/TSX files were syntax-transpiled and CSS parsed. Dependency installation was unavailable in the editing environment, so a full typecheck, Vite build, live backend tests and browser screenshot review were not completed. Remote fonts and original hotel photography require network access. No server changes were made. Existing functional issues, if any, remain outside this visual refinement.
