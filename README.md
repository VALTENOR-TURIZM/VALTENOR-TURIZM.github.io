# VALTENOR — corporate site and travel atlas

Self-contained static site with a corporate home, six industry sections, eleven route pages, About, and Contacts. Serve `dist/` at the origin root.

Each route's `#places` gallery has three generated illustrations in `dist/assets/places/`. Edit the map stop indices, captions and alternative text in `places.mjs`. The prompts are in `tools/place-prompts.md`. The two Maasai Mara slides share one map marker. Leaflet loads when a visitor selects «Карта».

Edit `sectors.mjs` for business content, `dist/assets/data.mjs` and `dist/assets/atlas-details.mjs` for itineraries, and `render.mjs` for markup. Run `node render.mjs` to regenerate static files. WebP assets are original illustrations, not evidence of completed projects. Each route page shows its key places on an OpenStreetMap map (Leaflet 1.9.4, self-hosted in `dist/assets/vendor/`); the coordinates live in `geo` in `dist/assets/atlas-details.mjs`, in the same order as each tour's stops. The header logo is an inline SVG (`mark` in `render.mjs`) animated with CSS in `corporate.css`; `dist/assets/logo.svg` is the favicon.

No server-side inquiry processing or analytics. Both request forms prepare local drafts only. Before public launch, verify company service scope and travel terms, replace indicative prices, and add confirmed contact channels.

The five corporate sector indexes have three linked service descriptions each, maintained in `services.mjs`. The homepage reviews section appears only once real, approved entries are added to `customerReviews`; until then it is not rendered. `demoReviews` are kept for reference and are not shown.
