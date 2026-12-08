# Tech Speckles — Website content and information architecture

Stage 1 · Review draft · December 2026

## Positioning

Tech Speckles is an independent software development business with a professional specialization in geospatial engineering. It also develops its own software products and creative applications.

Three distinct activities:
- Geospatial services: the only client-facing service offering.
- Software products: practical tools for work and business.
- Our Creations: independently conceived applications inspired by everyday life and curiosity.

Do not advertise general web development, backend development, chatbot development or non-geospatial automation as client services. Do not imply a large team, certifications, client outcomes or experience that cannot be substantiated. Use specific language and describe deliverables rather than generic promises.

## Editorial voice

Use neutral, specific company language throughout. Use first person singular only for a clearly identified founder speaking about personal experience or motivation. Retain established section labels such as Our Creations; do not use collective pronouns in body copy merely to sound warmer. Avoid implying a team.

## Information architecture

| Route | Navigation label | Purpose |
| --- | --- | --- |
| / | Brand / Home | Company introduction and selected work |
| /services/ | Geospatial Services | GIS and GeoAI capabilities, deliverables and inquiries |
| /projects/ | Projects | Anonymized professional work and independently developed GIS demonstrations |
| /products/ | Products | Business and workplace software products |
| /our-creations/ | Our Creations | Fork n Bake and future independent initiatives |
| /about/ | About | Company background and approach |
| /contact/ | Contact | Geospatial project inquiries and product support routes |
| /google-addons/ | Linked from Products | Google Workspace add-ons |
| /smart-column-cleaner/ | Linked from Google Add-ons | Existing product and support pages, unchanged |

Primary navigation: Geospatial Services · Projects · Products · Our Creations · About · Contact.
Logo links home. Footer repeats key navigation and provides product support links. Preserve all existing Smart Column Cleaner URLs, pricing, payment, support and legal pages. Do not list AtoZQR at launch. No empty categories or placeholders in public navigation.

## Homepage — proposed copy

### Hero

**Geospatial engineering and independent software products**

Tech Speckles is an independent software business specializing in geospatial data processing, GIS automation and AI integration. It also develops independent applications and software tools.

Primary action: Explore geospatial services → /services/
Secondary action: Discuss a GIS project → /contact/

### Geospatial Services

Services cover geographic datasets, spatial databases and processing workflows, from cleaning raw data to integrating it into applications.

- **GIS data cleaning and validation:** Identify invalid geometries, duplicate features, inconsistent attributes and coordinate reference system issues. Deliver cleaned data and documented quality checks.
- **Spatial data integration:** Combine geographic datasets from different sources, including OpenStreetMap, government open data and customer-provided records.
- **GIS automation and spatial databases:** Build repeatable processing scripts and workflows; organize, query and transform spatial data using PostGIS.
- **GeoAI and mapping integration:** Integrate AI-assisted workflows with geospatial applications and interactive maps.

Action: View geospatial services → /services/

### Selected Professional Work

- **Geospatial and AI integration — ongoing:** Engineering work combining geospatial software and AI-assisted workflows for mapping applications.
- **Geospatial demonstration — completed:** A demonstration project developed for a business. Specific scope and results to be added only after the owner confirms what can be disclosed.

Editorial note: Do not publish the second card as written if it remains too vague; omit until approved details are available. Do not reveal client names, locations that identify clients, proprietary data, internal URLs, screenshots or confidential implementation details. The first card must not imply completed outcomes. Use anonymous descriptions only.

Action: Explore projects → /projects/

### Technical Demonstrations

Independent GIS and GeoAI projects illustrating specific processing workflows, with code and example outputs where available.

Editorial note: Display only completed, reviewed demonstrations with verified links. If none are ready, omit this homepage section rather than presenting plans as completed projects. Keep the internal project backlog below.

Action: View technical demonstrations → /projects/#demonstrations (only when section exists)

### Software Products

Software tools for everyday work and business workflows.

**Google Workspace Add-ons**
Tools that work within Google Workspace, including Smart Column Cleaner for cleaning and deduplicating spreadsheet data.

Action: Explore Google Workspace Add-ons → /google-addons/

Do not feature QR or chatbot products until they have a defined public offering.

### Our Creations

Some ideas begin with curiosity about everyday life. Fork n Bake is one such initiative.

**Fork n Bake**
A recipe journaling application for people who develop and improve their recipes over time. Keep recipe versions, record cooking and baking attempts, add observations and mark the best version so far.

Action: Visit Fork n Bake → https://forknbake.com/

Do not call these hobby projects, personal projects or experiments. Do not imply the product is commercially mature. Link to the product for its current availability.

### About Tech Speckles

Tech Speckles brings software engineering experience to geospatial data and mapping projects. The approach is to understand the data, build a reproducible workflow and make the results easy to inspect and use.

Action: About Tech Speckles → /about/

### Contact

**Working with geographic data?**

Describe your dataset, the problem you are trying to solve and the output you need.

Action: Discuss a project → /contact/
Email: hello@techspeckles.com

## Supporting pages — content drafts

### /services/ — Geospatial Services

Title: GIS Data Processing, Automation & GeoAI Integration

Intro: Geographic data preparation, integration and processing for businesses, with a focus on reliable data, reproducible workflows and outputs suitable for spatial databases, GIS tools or mapping applications.

| Service | Typical work | Example deliverables |
| --- | --- | --- |
| GIS data cleaning and QA | Geometry validity, topology checks, duplicate detection, attribute consistency and CRS transformation | Cleaned GeoPackage or GeoJSON, validation report |
| Spatial data integration | Schema mapping, spatial joins and combining OpenStreetMap, open government data or supplied datasets | Integrated dataset, documented matching rules |
| GIS automation | Repeatable imports, transformations, validation and exports | Python scripts, configuration, run instructions |
| PostGIS development | Spatial schema design, data loading, indexing and queries | SQL scripts, database schema, query examples |
| OSM data extraction | Extract and filter relevant geographic features within a defined area | GeoJSON, GeoPackage or database tables |
| Property and parcel processing | Standardize parcel attributes and match property data to geographic boundaries | Cleaned parcel dataset, match and exception reports |
| GIS web mapping | Build or integrate interactive maps for geographic data | MapLibre-based map or integration code |
| GeoAI integration | Integrate AI-assisted extraction and validation into geospatial workflows | Workflow integration, review and QA outputs |

GeoAI extraction, labeling and correction is a development priority; do not claim production-scale model training, annotation services or verified accuracy before the demonstration is ready. Distinguish proposed deliverables from completed work.

Technical tools: Python, GeoPandas, GDAL, PostgreSQL/PostGIS, GeoJSON and MapLibre, as appropriate to the task. No implication that every tool is used on every project.

CTA: Share your dataset format, approximate size, intended output and key constraints. Contact hello@techspeckles.com. Do not ask for confidential data in an initial email.

### /projects/ — Projects

Intro: Selected geospatial engineering work and independent technical demonstrations. Professional engagements and demonstrations are presented separately.

Professional work: use the anonymized entries above, subject to disclosure review.

Technical demonstrations: publish completed entries only. Each detail page should explain:
- Problem and input data (with source/license).
- Processing approach and technologies.
- Actual results, sample outputs and limitations.
- Reproduction instructions and verified GitHub link.
- Whether it is an independent demonstration or professional work.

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

### /products/ — Software Products

Intro: Software tools designed to make everyday work and business workflows easier.

Google Workspace Add-ons — Smart Column Cleaner helps users clean and organize spreadsheet data without leaving Google Sheets.
Link: /google-addons/

Future QR-code and chatbot offerings are not listed at launch.

### /google-addons/ — Google Workspace Add-ons

Intro: Focused tools for working with Google Workspace.
Smart Column Cleaner — Remove duplicates, trim whitespace, normalize text and clean spreadsheet data directly in Google Sheets.
Links: /smart-column-cleaner/ and its existing help and support pages.
Do not duplicate pricing or privacy claims here; the existing product pages are the source of those details.

### /our-creations/ — Our Creations

Intro: Some ideas begin with a question about everyday life. These applications give those ideas a useful form.

Fork n Bake — Recipes evolve with every attempt. Fork n Bake helps people keep track of that evolution: recipe versions, cooking and baking results, observations and the best version so far. It is designed for people who want to learn from their own cooking rather than simply save recipes.
Link: https://forknbake.com/

Leave future nature-related initiatives unlisted until they exist.

### /about/ — About Tech Speckles

Tech Speckles is an independent software development business based in India. Its professional work focuses on geospatial engineering, including spatial data processing, mapping and AI integration.

The approach to geospatial projects is straightforward: understand the source data, define the required output, build repeatable processing steps and document how the results were produced.

Alongside client work, Tech Speckles develops independent software products and applications.

Tech Speckles is a founder-led business. Clients communicate directly with the engineer working on their project.

Editorial note: Add a founder bio, open-source links and professional experience details only after verifying accuracy and public disclosure permission. Do not publish client names. Do not invent years of experience, team size or testimonials.

### /contact/ — Contact

For geospatial projects, email hello@techspeckles.com. A short description of the problem, dataset format, approximate size, required deliverables and any deadlines is useful.

For product support, use the appropriate product's support channel:
- Smart Column Cleaner: /smart-column-cleaner/support.html
- Fork n Bake: https://forknbake.com/ (use its published support information)

No backend or contact form is required. Use ordinary email links.

## Metadata and publishing rules

| Page | Suggested HTML title |
| --- | --- |
| Home | Tech Speckles — Geospatial Engineering & Software Products |
| Services | GIS Data Processing, Automation & GeoAI Integration — Tech Speckles |
| Projects | Geospatial Projects & Demonstrations — Tech Speckles |
| Products | Software Products — Tech Speckles |
| Our Creations | Our Creations — Tech Speckles |
| About | About Tech Speckles |
| Contact | Discuss a GIS Project — Tech Speckles |
| Google Add-ons | Google Workspace Add-ons — Tech Speckles |

Use unique descriptions based on each page's intro, canonical URLs and a sitemap of actual public pages. Do not index unpublished drafts or create empty routes. Preserve existing product URLs. Keep internal plans out of published site output (planning docs live under _docs/, excluded by default by GitHub Pages' Jekyll processing; verify publishing configuration before merge).

## Implementation handoff

Stage 2: establish layout, typography, color, navigation and company-specific CSS without altering legacy product styles.
Stage 3: implement homepage using approved content and only verified work.
Stage 4: implement supporting pages.
Stage 5: check mobile layouts, accessibility, links, metadata, product compatibility and publishing configuration.
Stage 6: review branch and merge only with explicit approval.

Open review items: confirm anonymous professional work descriptions, availability of actual demonstration outputs and links, founder bio details, and product support destinations. No need to block design work on these; omit unverified items from public pages.
