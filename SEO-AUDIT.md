# SEO audit: domain migration

Base: 2f230d8017eeed13766675d40dd7b20f64a0c716

Vercel publishes public/. The sitemap, robots, static metadata, structured data and runtime canonicals still used the previous Vercel hostname. This change replaces that hostname with https://abstudio.digital in both source and public mirrors, preserves HTML body content and existing external demos, and updates smoke assertions with a new consistency check. The existing structured-data types and visible content are retained. The 13 sitemap entries were retained; live status and indexing must be verified after deployment. Existing noindex metadata was retained. Full npm test, browser/visual review and live HTTP checks have not been run here. Follow-up: review CI, deploy preview, verify sitemap and robots, submit sitemap in Search Console; audit structured data, English search intent, bilingual crawlable URLs, analytics consent and Core Web Vitals separately.
