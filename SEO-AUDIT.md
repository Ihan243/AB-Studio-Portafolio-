# AB Studio SEO implementation

## Scope and verified baseline
- Official domain https://abstudio.digital; Vercel publishes public/; source HTML mirrors are maintained.
- Google Search Console ownership verified and live inspection eligible according to owner screenshots.
- Domain migration corrected robots, sitemap (13 URLs), canonical, social image/URL metadata, JSON-LD URLs and client-side URL handling. GitHub checks and Vercel preview succeeded on f63d877052ea468ca80c58a7b553ece0ca67da3c.

## Second phase
- Unique English title and description for all 13 indexable URLs, with synchronized OG/Twitter and runtime metadata; Spanish title and existing translated descriptions retained/expanded.
- Structured data now uses a consistent Organization and WebSite, a unique WebPage per URL, and Service for the six dedicated service pages. Existing contact information and US service area retained; no invented address, reviews or business claims.
- Preserved all HTML body content, styling, pricing, portfolio and external demo links. No new dependencies.
- Added regression assertions for metadata uniqueness, matching OG/Twitter tags and structured-data IDs.
- No fake hreflang: current translations share the same routes. Dedicated crawlable /es/ URLs require a separate implementation and UX review.
- No GA4 script/ID or analytics collection introduced; owner must create real property and decide consent/privacy requirements.
- Existing noindex pages remain noindex. Do not block them in robots just to remove them from search.

## Search intent map (hypotheses, not measured search volumes)
| Route | Intent |
|---|---|
| / | Web design and digital solutions |
| /proyectos/ | Website design portfolio |
| /servicios/ | Digital services for small businesses |
| /pricing.html | Website, CRM and SEO pricing |
| /business-management/ | Business management dashboards |
| /crm/ | Custom CRM for small businesses |
| /sitios-web/ | Small business website design |
| /sistemas/ | Custom booking and admin systems |
| /seo/ | SEO services for small businesses |
| /automatizacion/ | Business workflow automation |
| /empresa/ | Brand and agency information |
| /blog/ | Practical digital business tips |
| /faq/ | Project questions |

## Deployment checklist
Review CI for latest commit, inspect the Vercel preview (mobile and desktop), confirm all 13 canonical URLs return HTTP 200 on production and no redirects, validate JSON-LD and inspect Google's rendered HTML. Submit https://abstudio.digital/sitemap.xml in Search Console after deployment. Review PageSpeed Insights and real field metrics once available. Check old domain redirects at the Vercel project level; do not redirect unrelated demos. Set up Bing Webmaster Tools and GA4 separately with account access. Review repeated headings from shared page templates, actual language indexing, industry-specific content and real search queries as follow-up. No visual or performance metric is claimed without measurement.
