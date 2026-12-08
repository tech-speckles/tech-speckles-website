# Tech Speckles — Website content and information architecture

Updated after homepage review and professional portfolio review.

## Positioning and editorial guidelines

Tech Speckles is a founder-led software development business based in India. Professional services focus on geospatial engineering; software products and Our Creations are distinct activities. The founder's broader experience in platform and backend engineering establishes credibility but does not expand the advertised service offering.

Use a neutral, specific company voice. Use first-person singular only in the identified founder's account of personal experience. Retain Our Creations as a heading. Avoid unnecessary "independent" language, exaggerated size, claims of unverified outcomes and generic marketing copy.

Use GIS for established spatial data, analysis and desktop/web GIS workflows; geospatial engineering for the broader technical practice; and mapping for software-facing map applications, APIs and platform integration. Use the terms where they describe the work naturally, rather than adding repeated keywords. Retain Geospatial Services as the navigation label and do not expand the client service scope beyond geospatial work.

## Site structure

| Route | Purpose |
| --- | --- |
| / | Geospatial services first, selected professional work, products, Our Creations, founder background, contact |
| /services/ | AI & Geospatial Integration; GIS Applications & Mapping Platforms; Geospatial Data Engineering; deliverables |
| /projects/ | Professional work and future completed technical demonstrations |
| /projects/ai-assisted-mapping/ | Ongoing AI-assisted mapping engagement |
| /projects/web-gis-data-exploration/ | Completed web GIS and statistical data exploration client demonstration |
| /products/ | Business and workplace software products |
| /google-addons/ | Google Workspace add-ons |
| /our-creations/ | Creative applications |
| /our-creations/fork-n-bake/ | Fork n Bake product concept, design and engineering |
| /about/ | Founder and professional background |
| /contact/ | Direct email for geospatial project inquiries; product support stays on the respective product pages |
| /smart-column-cleaner/ | Existing product, payment, support and legal pages, preserved |

Primary navigation stays Geospatial Services · Projects · Products · Our Creations · About · Contact. Category and detail pages are linked within the relevant sections, not added to the primary navigation. The live homepage is unchanged until an approved merge.

## Professional work

Present both current assignments as professional portfolio evidence, not as open-source demos. Describe capabilities and general engineering work without identifying clients, project geography, internal URLs, code, credentials, implementation details that could identify them, screenshots or proprietary datasets. The AI-assisted mapping project is ongoing; do not claim it is completed or provide unverified deployment outcomes. The Web GIS project is a completed client demonstration, not evidence of a deployed government service. No links to either private repository.

The About page may name former employers NRSC/ISRO, Reliance and Rediff. Discuss 25+ years across geospatial and software engineering, including geospatial mapping systems and broader platform architecture (identity, data pipelines, messaging, distributed infrastructure). No award, personal phone number, or personal email from the resume. The public company contact email is hello@techspeckles.com. Add founder photo, external profiles and open-source links only after review.

## Products and Our Creations

Google Workspace Add-ons contains Smart Column Cleaner with links to its existing pages and Marketplace. Do not advertise download totals as a credibility metric. AtoZQR and future chatbot products remain unlisted. Fork n Bake has a dedicated creative and technical overview, with a link to its live application. It is about experimentation, iteration, variety and learning from cooking attempts; avoid implying that every change is improvement. Do not publish implementation details beyond the general product model and stack.

## Technical demonstrations

Publish each project only when reviewed results and a verified repository link are ready. Do not show empty sections or Coming Soon cards. Technical demonstration pages should explain problem and data source/license, approach, actual outputs and limitations, reproduction instructions, and verified repository link.

Internal backlog (not a published completed portfolio):

| Priority | Demonstration | Proposed route | Status |
| --- | --- | --- | --- |
| 1 | GIS Data Cleaning & Quality Assurance | /projects/gis-data-cleaner/ | Development started |
| 2 | AI-based Spatial Data Extraction, Labeling & Correction | /projects/geoai-data-quality/ | High-priority planned |
| 3 | OSM + Government Data Integration | /projects/osm-data-integration/ | Planned |
| 4 | US Parcel Data Processing | /projects/parcel-data-processing/ | Planned |
| 5 | PostGIS Spatial Database | /projects/postgis-database/ | Planned |
| 6 | GIS Web Application | /projects/gis-web-application/ | Planned |

GeoAI demonstration concept: extract geographic features, validate, report issues, review or visually edit, revalidate and produce a final report. AI-assisted labeling and human review are part of the proposed workflow. Exact models, datasets, architecture and performance are not yet decided.


## Design direction

Use a compact editorial design with a reading rail and active section navigation for longer case studies and services, and open portfolio rows, meaningful two-column layouts and restrained project references elsewhere. The homepage remains an overview with the same hierarchy and top navigation. Lead services with ongoing AI mapping work and the completed Web GIS client demonstration; treat data engineering as service capabilities until reviewed demonstrations are available. Avoid excessive whitespace, repeated shopping-style cards, artificial imagery and invented outcomes. Use genuine approved project images only where useful. About biography remains subject to separate review.

## Publishing and review

Retain static HTML/CSS/JavaScript, CNAME, GitHub Pages and legacy product stylesheet. Use the separate company stylesheet for new pages. Titles, descriptions, canonical URLs and Open Graph metadata are page-specific. Check links, desktop and mobile visual layouts, keyboard accessibility, legacy page compatibility and sitemap before merging. Ensure internal planning documents under _docs/ are excluded from published output. Review the redesign branch before merging into main; never merge without approval.
