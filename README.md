# VALTENOR — corporate site and travel atlas

Self-contained static site with a corporate home, six industry sections, eleven route pages, About, and Contacts. Serve `dist/` at the origin root.

Edit `sectors.mjs` for business content, `dist/assets/data.mjs` and `dist/assets/atlas-details.mjs` for itineraries, and `render.mjs` for markup. Run `node render.mjs` to regenerate static files. WebP assets are original illustrations, not evidence of completed projects. Optional terrain visualizations use Mapzen Terrarium altitude grids collected by `tools/dem.py`; source credits are on About. The Canvas renderer is self-contained and runs in a browser without WebGL.

No server-side inquiry processing or analytics. Both request forms prepare local drafts only. Before public launch, verify company service scope and travel terms, replace indicative prices, and add confirmed contact channels.

The five corporate sector indexes have three linked service descriptions each, maintained in `services.mjs`. The homepage reviews section uses only the entries explicitly added to `customerReviews` after approval to display them. The review draft form does not submit to a server or automatically publish testimonials.
