const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const home = read('index.html');
const js = read('public/assets/js/site.js');
const css = read('public/assets/css/site.css');

const projectsPage = read('proyectos/index.html');
const effectsJS = read('public/assets/js/effects.js');
assert.match(home, /data-project="la-patarata"/);
assert.match(home, /https:\/\/lapatarata\.vercel\.app\//);
assert.doesNotMatch(home, /data-copy="work\.cuervosWeb\.title"/);
assert.match(projectsPage, /data-project="la-patarata"/);
assert.match(projectsPage, /id="portfolio-filters"/);
assert.match(js, /work\.patarata\.title/);
assert.match(js, /case-image\[data-lightbox-src\]/);
assert.match(effectsJS, /case-image\[data-lightbox-src\]/);
assert.match(css, /\.case-live-website iframe/);

new Function(js); // Catch syntax errors before deployment.
assert.match(js, /setLanguage\(savedLang === "es" \? "es" : "en"\)/);
assert.match(js, /event\.submitter\?\.dataset\.inquiryChannel/);
assert.match(js, /mailto:sales\.abstudio@gmail\.com\?subject=/);
assert.match(css, /\.home-inquiry-actions/);
for (const document of [home, read('public/index.html'), projectsPage, read('public/proyectos/index.html')]) {
  assert.match(document, /data-inquiry-channel="email"/);
  assert.match(document, /data-inquiry-channel="whatsapp"/);
  assert.match(document, /data-preview-project="home-keetchen"/);
  assert.match(document, /data-preview-project="curiel-basic"/);
  assert.doesNotMatch(document, /quickpixie21\.chatgpt\.site/);
  assert.doesNotMatch(document, /<([a-z]+)[^>]*data-copy="work\.[^"]+"[^>]*>\s*<\/\1>/);
  assert.match(document, /data-copy="work\.patarata\.title">La Patarata · Website</);
}



const faqPage = read('public/faq/index.html');
const faqConfig = JSON.parse(read('vercel.json'));
assert.match(home, /href="\/faq\/" data-route="\/faq\/" data-target="faq-page"/);
assert.match(faqPage, /id="faq-page"/);
assert.match(faqPage, /data-page="faq"/);
assert.match(faqPage, /data-ab-locale="en"/);
assert.match(faqPage, /data-ab-locale="es"/);
assert.equal((faqPage.match(/class="ab-faq-questions"/g) || []).length, 6);
assert.equal((faqPage.match(/class="ab-faq-plus"/g) || []).length, 24);
assert.match(js, /"\/faq\/": "faq-page"/);
assert.match(js, /"nav.faq":"FAQ"/);
assert.match(css, /AB Studio dedicated FAQ page and navigation/);
assert.ok(faqConfig.rewrites.some(rule => rule.source === '/faq/' && rule.destination === '/faq/index.html'));
assert.match(read('public/sitemap.xml'), /https:\/\/abstudio\.digital\/faq\//);

const routes = ['servicios', 'business-management', 'crm', 'sitios-web', 'sistemas', 'seo', 'automatizacion', 'empresa', 'blog', 'proyectos'];

const effects = read('public/assets/js/effects.js');
const entrance = read('public/assets/js/entrance.js');
const entranceCss = read('public/assets/css/entrance.css');
const projects = read('public/proyectos/index.html');
new Function(effects);
new Function(entrance);
assert.match(home, /id="ab-entry"/);
assert.match(home, /ab-entry-engraved-rail/);
assert.match(home, /ab-entry-rays/);
assert.match(home, /ab-entry-mist/);
assert.match(home, /ab-entry-falling-leaves/);
assert.match(home, /src="\/assets\/js\/effects\.js" defer/);
assert.match(home, /src="\/assets\/js\/entrance\.js" defer/);
assert.match(projects, /id="portfolio-filters"/);
assert.match(projects, /data-portfolio-filter="websites"/);
assert.match(projects, /data-portfolio-filter="systems"/);
assert.match(projects, /data-portfolio-filter="concepts"/);
assert.match(effects, /IntersectionObserver/);
assert.match(effects, /ArrowRight/);
assert.match(css, /scroll-reveal\.is-revealed/);
assert.match(entranceCss, /ab-entry-engraved-text/);
assert.match(entranceCss, /ab-entry-leaf-fall/);
assert.match(entranceCss, /prefers-reduced-motion/);

assert.match(home, /href="\/assets\/css\/site\.css"/);
assert.match(home, /src="\/assets\/js\/site\.js" defer/);
assert.match(home, /id="homeInquiryForm"/);
assert.match(home, /id="faq"/);
assert.match(home, /class="home-mode" data-page="home"/);
assert.match(home, /href="\/proyectos\/" data-route=/);
assert.match(css, /body\.home-mode #plans/);
assert.match(css, /body\.route-mode main > \.subpage-intro/);
assert.match(js, /Normal links navigate to real, independent HTML pages/);
assert.match(home, /data-inquiry-service="seo"/);
assert.match(js, /function jumpToInquiry\(/);
assert.match(js, /inquiryType/);
assert.match(css, /\[hidden\]\s*\{\s*display:\s*none/);
for (const route of routes) {
  const doc = read(`${route}/index.html`);
  assert.match(doc, new RegExp(`https://abstudio\\.digital/${route}/`));
  assert.match(doc, /class="route-mode" data-page="/);
  assert.match(doc, /content="[^\"]+"/);
}

// Verify complementary bilingual content on every dedicated page.
for (const route of routes) {
  const detail = read(`public/${route}/index.html`);
  if (detail.includes(`AB-STUDIO-COMPLEMENTARY-CONTENT:${route}`)) {
    assert.ok(detail.includes('class="ab-detail-section'), `No detail section: ${route}`);
    assert.ok(detail.includes('data-ab-locale="en"'), `English detail missing: ${route}`);
    assert.ok(detail.includes('data-ab-locale="es"'), `Spanish detail missing: ${route}`);
    assert.ok(detail.includes('class="ab-detail-card"'), `Feature details missing: ${route}`);
    assert.ok(detail.includes('class="ab-detail-step"'), `Process details missing: ${route}`);
  } else {
    assert.match(detail, /data-subpage-field="title"/, `Missing route title: ${route}`);
    assert.match(detail, /id="route-page"/, `Missing route content container: ${route}`);
  }
}
assert.match(css, /main > \.ab-detail-section \{display:block !important;\}/);
assert.match(css, /data-ab-locale="es"/);
assert.match(read('public/sitios-web/index.html'), /floreria-muniz\.webp/);


// Ensure every detail page keeps a natural height and a visual hero.
const modernCss = read('public/assets/css/site.css');
assert.match(modernCss, /AB editorial redesign: eliminate empty full-page sections/);
assert.match(modernCss, /min-height:0 !important/);
assert.match(modernCss, /route-hero-showcase/);
assert.match(modernCss, /subpage-intro-inner/);
assert.match(modernCss, /ab-detail-section--alternate/);
const modernJs = read('public/assets/js/site.js');
assert.match(modernJs, /route-hero--visual/);
assert.match(read('public/sitios-web/index.html'), /route-hero-showcase/);
for (const page of ['servicios','business-management','crm','sistemas','seo','automatizacion','empresa','blog','proyectos']) {
  const content = read(`public/${page}/index.html`);
  assert.match(content, /class="subpage-intro-copy"/);
  assert.match(content, /class="intro-art intro-art--/);
}

assert.match(read('public/sitemap.xml'), /https:\/\/abstudio\.digital\/sitios-web\//);
assert.match(read('public/sitemap.xml'), /https:\/\/abstudio\.digital\/proyectos\//);
assert.match(read('vercel.json'), /proyectos\/index\.html/);
assert.match(read('public/robots.txt'), /Sitemap:/);
assert.ok(fs.existsSync(path.join(root,'public/assets/portfolio/floreria-muniz.webp')));

/* Business Management web add-on: checkout estimates remain honest, responsive and bilingual. */
const servicePage = read('public/servicios/index.html');
const websitePage = read('public/sitios-web/index.html');
assert.match(servicePage, /data-copy="nav\.serviceAdmin"/);
assert.match(websitePage, /data-copy="nav\.serviceAdmin"/);
assert.match(js, /quoteMarkup\(currentLang,"services"\)/);
assert.match(js, /quoteMarkup\(lang,"web"\)/);
assert.match(js, /quoteMarkup\(currentLang,"home"\)/);
assert.match(js, /servicesChooserMarkup\(currentLang\)/);

assert.match(js, /portfolioCtaMarkup\(currentLang\)/);
assert.match(js, /savedQuotes\.find/); // language switches preserve selections
assert.match(js, /data-workflow-status/);
assert.match(css, /\.portfolio-convert/);

assert.match(js, /data-quote-root/);
assert.match(js, /data-q-email/);
assert.match(js, /data-q-wa/);
assert.match(js, /data-bm-workflow/);
assert.match(js, /data-inquiry-module/);
assert.match(js, /inquiryAdmin\.addEventListener/);
assert.match(css, /\.quote-section/);

assert.match(css, /container-type:inline-size/); // cards respond to their actual column width
assert.match(css, /@container \(max-width:720px\)/);
assert.match(css, /\.quote-fieldset\{border:0!important/);
assert.match(css, /\.quote-plan-card/);
assert.match(css, /\.quote-step-heading/);
assert.match(js, /quote-visually-hidden/);
assert.match(js, /quote-plan-description/);

assert.match(css, /\.service-chooser-card/);
assert.match(css, /\.bm-workflow-board/);
assert.match(css, /\.inquiry-extra-block/);
assert.match(read('public/index.html'), /href="\/business-management\/"/);
for (const name of ['index.html','public/index.html','public/sitios-web/index.html','public/servicios/index.html']) {
  const page = read(name);
  for (const price of ['$1,100','$1,500','$2,500']) {
    assert.ok(page.includes(price), `Website price ${price} missing from ${name}`);
  }
}
const pricingCore=js.slice(0,js.indexOf('const copy = '));
const quoteStart=js.indexOf('const quoteData = '),quoteEnd=js.indexOf('const businessAddonData = ',quoteStart);
assert.ok(quoteStart>-1 && quoteEnd>quoteStart,'Quote builder source not found');
const quoteTools=new Function(pricingCore+js.slice(quoteStart,quoteEnd)+';return {quoteMarkup,quoteUpdate,bmModuleRates};')();
for (const lang of ['en','es']) {
  const sample=quoteTools.quoteMarkup(lang,'test');
  assert.equal((sample.match(/data-q-plan/g)||[]).length,3);
  assert.equal(sample.split('data-q-module ').length-1,6);
  assert.match(sample,/data-q-email/);
  assert.match(sample,/data-q-wa/);
  assert.match(sample,/data-q-crm/);
  assert.equal((sample.match(/class="quote-step-heading"/g)||[]).length,3);
  assert.equal((sample.match(/class="quote-plan-card"/g)||[]).length,3);
}
function sampleQuote(plan='professional',seo=false,crm='none',admin=false,modules=[],lang='en'){
  const fields={
    '[data-q-plan]:checked':{value:plan},'[data-q-admin]':{checked:admin},'[data-q-seo]':{checked:seo},
    '[data-q-crm]':{value:crm},'[data-q-initial]':{textContent:''},'[data-q-monthly]':{textContent:''},
    '[data-q-modules]':{hidden:true},'[data-q-custom]':{textContent:''},
    '[data-q-name]':{value:'Sample Shop'},'[data-q-notes]':{value:'I need a clear website'},
    '[data-q-email]':{href:''},'[data-q-wa]':{href:''}
  };
  return {dataset:{quoteLang:lang},querySelector:key=>fields[key],querySelectorAll:key=>key==='[data-q-module]:checked'?modules.map(value=>({value})):[],
    result:fields};
}
const basic=sampleQuote('basic');
quoteTools.quoteUpdate(basic);
assert.equal(basic.result['[data-q-initial]'].textContent,'$1,100');
assert.equal(basic.result['[data-q-monthly]'].textContent,'$0 / mo');
const growth=sampleQuote('professional',true,'growth',true);
quoteTools.quoteUpdate(growth);
assert.equal(growth.result['[data-q-initial]'].textContent,'$3,950 – $5,450');
assert.equal(growth.result['[data-q-monthly]'].textContent,'$168 / mo');
assert.equal(growth.result['[data-q-modules]'].hidden,false);
assert.match(growth.result['[data-q-email]'].href,/mailto:sales\.abstudio@gmail\.com/);
const enterprise=sampleQuote('basic',false,'enterprise');
quoteTools.quoteUpdate(enterprise);
assert.equal(enterprise.result['[data-q-initial]'].textContent,'$4,100+');
assert.equal(enterprise.result['[data-q-monthly]'].textContent,'$199+ / mo');

/* Public Business Management prices, calculated totals, and standalone CRM links. */
const publishedRates={base:[750,49],catalog:[250,10],inventory:[400,20],orders:[450,20],reports:[250,10],booking:[450,20],crm:[300,15]};
for(const [code,amounts] of Object.entries(publishedRates)){
  const rate=quoteTools.bmModuleRates[code];
  assert.deepEqual([rate.setup,rate.monthly],amounts,'Unexpected module rate '+code);
}
for(const lang of ['en','es']){
  const markup=quoteTools.quoteMarkup(lang,'services');
  const normal=quoteTools.quoteMarkup(lang,'home');
  assert.equal((markup.match(/data-bm-module="/g)||[]).length,6);
  assert.equal((markup.match(/class="quote-module-details"/g)||[]).length,6);
  assert.equal((normal.match(/data-bm-module="/g)||[]).length,6);
  assert.match(markup,/data-q-breakdown/);
  assert.match(markup,/quote-bm-base/);
  assert.ok(markup.includes(lang==='es'?'Desde $750':'From $750'));
  for(const [code,[setup,monthly]] of Object.entries(publishedRates)){
    if(code==='base')continue;
    const at=markup.indexOf('data-bm-module="'+code+'"');
    const card=markup.slice(at,markup.indexOf('</article>',at));
    assert.ok(at>=0,'Missing module card '+code+' in '+lang);
    assert.ok(card.includes('$'+setup)&&card.includes('$'+monthly),'Missing prices '+code);
  }
  assert.ok(markup.includes('/crm/'),'Management should link to separate CRM');
  assert.ok(!markup.includes('<option value="enterprise">'),'Management cannot bundle advanced CRM');
  assert.ok(normal.includes('<option value="enterprise">'),'Web estimator must retain optional CRM tiers');
}
const threeModules=sampleQuote('professional',false,'none',true,['catalog','inventory','orders'],'es');
quoteTools.quoteUpdate(threeModules);
assert.equal(threeModules.result['[data-q-initial]'].textContent,'$3,350');
assert.equal(threeModules.result['[data-q-monthly]'].textContent,'$99 / mes');
const emailDraft=decodeURIComponent(threeModules.result['[data-q-email]'].href);
assert.ok(emailDraft.includes('Catálogo de productos: $250 + $10/mes'));
assert.ok(emailDraft.includes('Base del panel: $750 + $49/mes'));
const allModules=sampleQuote('professional',false,'none',true,['catalog','inventory','orders','reports','booking','crm']);
quoteTools.quoteUpdate(allModules);
assert.equal(allModules.result['[data-q-initial]'].textContent,'$4,350');
assert.equal(allModules.result['[data-q-monthly]'].textContent,'$144 / mo');
const ignoredModules=sampleQuote('professional',false,'none',false,['catalog','inventory']);
quoteTools.quoteUpdate(ignoredModules);
assert.equal(ignoredModules.result['[data-q-initial]'].textContent,'$1,500');
assert.equal(ignoredModules.result['[data-q-monthly]'].textContent,'$0 / mo');
assert.match(js,/event\.target\.matches\("\[data-q-module\]"\)/);
assert.match(css,/\.quote-module-details/);
assert.match(css,/\.quote-module-price/);
assert.match(css,/\.quote-breakdown/);



/* CRM education, actual examples and prices must work in both languages. */
const crmStart=js.indexOf('const crmText = '),crmEnd=js.indexOf('function showRoute(',crmStart);
assert.ok(crmStart>=0 && crmEnd>crmStart,'CRM source missing');
const crmRuntime=new Function(pricingCore+js.slice(crmStart,crmEnd)+';return {crmText,crmPanelMarkup};')();
for(const lang of ['en','es']){
  const model=crmRuntime.crmText[lang];
  const markup=crmRuntime.crmPanelMarkup(lang);
  assert.equal(model.plans.length,3);
  assert.equal((markup.match(/class="crm-plan /g)||[]).length,3);
  assert.equal((markup.match(/class="crm-plan-example"/g)||[]).length,3);
  assert.equal((markup.match(/class="crm-journey-step"/g)||[]).length,5);
  assert.equal((markup.match(/class="crm-compare-card /g)||[]).length,3);
  assert.equal((markup.match(/class="crm-fee crm-fee--/g)||[]).length,6);
  assert.equal((markup.match(/<details>/g)||[]).length,6);
  assert.equal((markup.match(/mailto:sales\.abstudio@gmail\.com/g)||[]).length,3);
  for(const price of ['$900–$1,500','$1,500–$3,000','$3,000+','$39','$89','$199+']){
    assert.ok(markup.includes(price),`Missing CRM price ${price} in ${lang}`);
  }
  assert.ok(model.journeyNote.includes(lang==='en'?'Illustrative':'ilustrativo'));
  assert.ok(model.plans.every(plan=>plan.scenario && plan.steps.length===3 && plan.result));
}
assert.match(css,/CRM EDUCATION V2/);
assert.match(css,/\.crm-explanation/);
assert.match(css,/\.crm-plan-example/);
assert.match(css,/\.crm-payment-guide/);
assert.match(css,/max-width:1130px/);


/* Featured Business Management priority — homepage, navigation and Services. */
for(const pagePath of ['public/index.html','index.html']){
  const page=read(pagePath);
  assert.match(page,/id="business-management"/);
  assert.match(page,/id="bm-feature-title"/);
  assert.match(page,/href="\/business-management\/"/);
  assert.match(page,/href="\/sitios-web\/#quote-builder-web"/);
  assert.match(page,/data-copy-html="bmHome\.title"/);
  assert.match(page,/data-copy="bmHome\.note"/);
}
assert.match(js,/overview\.after\(feature\)/);
assert.match(js,/bmServiceSpotlightMarkup\(currentLang\)/);
assert.match(css,/\.bm-home-feature-grid/);
assert.match(css,/\.bm-service-lead-grid/);
assert.match(css,/\.nav-dropdown \[data-copy="nav\.serviceAdmin"\]/);
assert.match(css,/max-width:970px/);
const featuredStart=js.indexOf('const bmServiceHero = ');
const featuredEnd=js.indexOf('const quoteData = ',featuredStart);
assert.ok(featuredStart>=0&&featuredEnd>featuredStart,'Featured service code not found');
const featured=new Function(js.slice(featuredStart,featuredEnd)+';return {bmServiceHero,bmServiceSpotlightMarkup,servicesChooserCopy};')();
for(const lang of ['en','es']){
  const content=featured.bmServiceSpotlightMarkup(lang);
  assert.match(content,/id="bm-service-lead-title"/);
  assert.match(content,/href="#admin-panel"/);
  assert.match(content,/href="#quote-builder-services"/);
  assert.equal((content.match(/class="bm-route-module"/g)||[]).length,3);
  assert.equal(featured.servicesChooserCopy[lang].cards[0][3],'/business-management/');
  assert.equal(featured.servicesChooserCopy[lang].cards[2][3],'/crm/');
}
const servicesRender=js.match(/if \(path === '\/servicios\/'\) routePage\.innerHTML = ([^;]+);/);
assert.ok(servicesRender,'Services rendering was not found');
assert.equal(servicesRender[1].trim(),'servicesChooserMarkup(currentLang)','Services is just the overview');
const managementRender=js.match(/if \(path === '\/business-management\/'\) routePage\.innerHTML = ([^;]+);/);
const crmRender=js.match(/if \(path === '\/crm\/'\) routePage\.innerHTML = ([^;]+);/);
assert.ok(managementRender&&crmRender,'Dedicated routes must be present');
for(const component of ['bmServiceSpotlightMarkup','adminPanelMarkup','quoteMarkup','adminGuideMarkup']) assert.ok(managementRender[1].includes(component), 'Missing Business Management content: '+component);
assert.ok(!managementRender[1].includes('crmPanelMarkup'),'Business Management cannot render CRM');
assert.equal(crmRender[1].trim(),'crmPanelMarkup(currentLang)','CRM should render only its own content');


/* Separate Business Management and CRM options throughout the Services navigation. */
for (const prefix of ['','public/']) {
  for (const page of ['index.html','servicios/index.html','sitios-web/index.html','sistemas/index.html','seo/index.html','automatizacion/index.html','empresa/index.html','proyectos/index.html','blog/index.html','faq/index.html']) {
    const source=read(prefix+page);
    const management='<a href="/business-management/" data-copy="nav.serviceAdmin">Business Management</a>';
    const customerCRM='<a href="/crm/" data-copy="nav.serviceCrm">Customer CRM</a>';
    assert.ok(source.includes(management),`Missing Business Management nav link: ${prefix+page}`);
    assert.ok(source.includes(customerCRM),`Missing Customer CRM nav link: ${prefix+page}`);
    assert.equal(source.split('data-copy="nav.serviceAdmin"').length-1,1);
    assert.equal(source.split('data-copy="nav.serviceCrm"').length-1,1);
  }
}
assert.match(js,/"nav\.serviceCrm":"Customer CRM"/);
assert.match(js,/"nav\.serviceCrm":"CRM · Gestión de clientes"/);
assert.match(js,/feature\.after\(crm\)/);
assert.match(js,/oldManagementHashes/);
assert.match(js,/oldCrmHashes/);
assert.match(js,/crmPanelMarkup\(currentLang\)/);
assert.match(css,/\.nav-dropdown \[data-copy="nav\.serviceCrm"\]/);

/* Business Management and CRM must be two clearly distinct, linked cards on Home and Services. */
for (const file of ['index.html','public/index.html','servicios/index.html','public/servicios/index.html']) {
  const source=read(file);
  const grid=source.split('<div class="services-grid">')[1]?.split('        </div>\n        <div class="section-more">')[0];
  assert.ok(grid, 'Missing services grid: '+file);
  const management=grid.indexOf('id="admin-panel-service"');
  const crm=grid.indexOf('id="crm"');
  const web=grid.indexOf('data-copy="services.webTitle"');
  assert.ok(management>=0 && crm>management && web>crm, 'Distinct service card order: '+file);
  assert.equal((grid.match(/data-copy="admin.serviceTitle"/g)||[]).length,1);
  assert.equal((grid.match(/data-copy="crm.serviceTitle"/g)||[]).length,1);
  assert.ok(grid.includes('href="/business-management/"'));
  assert.ok(grid.includes('href="/crm/"'));
  assert.ok(!grid.includes('Customer & business management panel'));
}
assert.match(js, /"services.numManagement":"01 \/ MANAGEMENT"/);
assert.match(js, /"services.numCrm":"02 \/ CRM"/);
assert.match(css, /body\.home-mode #services \.service--admin/);

/* New separate pages have their own routes, SEO and active UI; the directory stays short. */
for (const slug of ['business-management','crm']) {
  const output = read('public/'+slug+'/index.html');
  const source = read(slug+'/index.html');
  assert.equal(source,output,'Source/public page mismatch: '+slug);
  assert.ok(output.includes('data-page="'+(slug==='crm'?'crm':'management')+'"'));
  assert.ok(output.includes('https://abstudio.digital/'+slug+'/'));
  assert.match(output,/id="route-page"/);
  assert.match(output,/id="homeInquiryForm"/);
  assert.doesNotMatch(output,/id="services"/);
  assert.ok(read('public/sitemap.xml').includes('https://abstudio.digital/'+slug+'/'));
  const entry=JSON.parse(read('vercel.json')).rewrites.find(x=>x.source==='/'+slug+'/');
  assert.equal(entry?.destination,'/'+slug+'/index.html');
  assert.ok(js.includes('"/'+slug+'/":'));
}
assert.match(js,/href="\/crm\/#crm-plans"/);
assert.ok(!js.includes('bmServiceSpotlightMarkup(currentLang) + servicesChooserMarkup(currentLang)'));

/* Regression coverage for the 2026-11 UX/SEO/accessibility review. */
for (const slug of ['business-management','crm']) {
  const source=read(slug+'/index.html'),output=read('public/'+slug+'/index.html');
  assert.equal(output,source);
  for (const channel of ['email','whatsapp']) assert.ok(source.includes('data-inquiry-channel="'+channel+'"'),slug+' must support '+channel);
  assert.match(source,/<noscript>/);
  assert.match(source,/id="homeInquiryForm"/);
}
assert.match(js,/function updateServiceInquiryContext\(\)/);
assert.match(js,/service-form-enabled/);
assert.match(js,/contact\.style\.display = 'none'/);
assert.match(js,/CRM inquiry/);
assert.match(js,/Business Management inquiry/);
assert.match(js,/twitterTitle/);
assert.match(js,/twitterDescription/);
assert.match(js,/aria-current/);
assert.match(css,/service-form-enabled\[data-page="crm"\]/);
assert.match(css,/service-form-enabled\[data-page="management"\]/);
for (const lang of ['en','es']) {
  const managementEstimate=quoteTools.quoteMarkup(lang,'services');
  const regularEstimate=quoteTools.quoteMarkup(lang,'test');
  assert.match(managementEstimate,/href="\/crm\/"/);
  assert.match(managementEstimate,/data-q-crm id="quote-crm-services" hidden/);
  assert.match(managementEstimate,/data-q-admin checked/);
  assert.match(regularEstimate,/<option value="enterprise">/);
}
for (const file of ['index.html','public/index.html','proyectos/index.html','public/proyectos/index.html']) {
  const page=read(file);
  assert.ok((page.match(/data-preview-project="screenshot"/g)||[]).length>=2,'Missing safe screenshot CTAs: '+file);
  assert.ok((page.match(/data-copy="work.demo.external"/g)||[]).length>=2,'External demos not labeled: '+file);
}
assert.match(js,/"work\.demo\.external":"Open external demo/);
assert.match(js,/"work\.demo\.external":"Abrir demo externa/);

/* Public and source pages should never send visitors to login-only ChatGPT previews. */
for (const prefix of ['', 'public/']) {
  for (const name of ['servicios','sitios-web','sistemas','seo','automatizacion','empresa','blog','faq']) {
    const page=read(prefix+name+'/index.html');
    assert.doesNotMatch(page,/quickpixie21\.chatgpt\.site/,'Private preview leaked into '+prefix+name);
    assert.ok(page.includes('href="/assets/portfolio/home-keetchen.jpg"'));
    assert.ok(page.includes('href="/assets/portfolio/refaccionaria-curiel.jpg"'));
  }
}


/* Central Pricing hub must load as a standalone route with bilingual comparisons. */
for(const route of ["pricing.html","public/pricing.html","pricing/index.html","public/pricing/index.html"]){
  const html=read(route);
  assert.match(html,/data-page="pricing"/);
  assert.match(html,/https:\/\/abstudio\.digital\/pricing\.html/);
  assert.match(html,/id="route-page"/);
  assert.match(html,/<noscript>/);
  assert.match(html,/data-copy="nav\.pricing"/);
}
assert.equal(read("pricing/index.html"),read("public/pricing/index.html"));
assert.equal(read("pricing.html"),read("public/pricing.html"));
assert.equal(read("public/pricing.html"),read("public/pricing/index.html"));

/* Pricing must have meaningful HTML even if site.js fails before route hydration. */
const preRenderedPricing=read("public/pricing.html");
assert.match(preRenderedPricing, /data-pricing-static="en"/);
assert.match(preRenderedPricing, /class="ab-pricing-content"/);
assert.equal((preRenderedPricing.match(/class="ab-pricing-service"/g)||[]).length,4);
assert.equal((preRenderedPricing.match(/class="ab-pricing-module"/g)||[]).length,6);
assert.equal((preRenderedPricing.match(/class="ab-pricing-web-plan/g)||[]).length,3);
assert.equal((preRenderedPricing.match(/class="ab-pricing-crm-plan/g)||[]).length,3);
assert.match(preRenderedPricing, /id="build-estimate"/);
assert.match(preRenderedPricing, /data-pricing-root/);
assert.match(preRenderedPricing, /data-p-initial/);
assert.match(preRenderedPricing, /data-p-monthly/);
assert.match(preRenderedPricing, /data-p-email/);
assert.match(preRenderedPricing, /data-p-wa/);
assert.ok(preRenderedPricing.slice(preRenderedPricing.indexOf('<noscript>')).includes('sales.abstudio@gmail.com'), 'Pricing noscript must provide an email fallback');
assert.match(js, /const hasStaticPricing = path === '\/pricing\/'/);
assert.match(js, /if \(!hasStaticPricing\) routePage\.innerHTML = ''/);
assert.match(js, /routePage\.dataset\.pricingStatic = currentLang/);
assert.match(js,/location\.pathname === '\/pricing\.html' \? '\/pricing\/'/);
assert.match(js,/path === '\/pricing\/' \? '\/pricing\.html'/);


const pricingRoutes=["index.html","public/index.html","servicios/index.html","public/servicios/index.html","crm/index.html","public/crm/index.html","business-management/index.html","public/business-management/index.html","sitios-web/index.html","public/sitios-web/index.html"];
for(const route of pricingRoutes){
  const html=read(route);
  assert.match(html,/href="\/pricing\.html" data-copy="nav\.pricing"/);
}
assert.match(home,/class="ab-pricing-home-link"/);
assert.match(js,/"nav\.pricing":"Pricing"/);
assert.match(js,/"nav\.pricing":"Precios"/);
assert.match(js,/"pricing\.compareCta"/);
assert.match(css,/AB STUDIO \/ PRICING CENTER/);
assert.match(css,/@media\(max-width:1100px\)/);
const pricingConfig=JSON.parse(read('vercel.json'));
assert.ok(pricingConfig.redirects.some(x=>x.source==='/pricing/'&&x.destination==='/pricing.html'));
assert.ok(pricingConfig.redirects.some(x=>x.source==='/precios/'&&x.destination==='/pricing.html'));
assert.match(read('public/sitemap.xml'),/https:\/\/abstudio\.digital\/pricing\.html/);
const priceEngine=new Function(pricingCore+js.slice(quoteStart,quoteEnd)+js.slice(crmStart,crmEnd)+';return {abPrices,pricingPageMarkup,pricingCalculate};')();
for(const lang of ["en","es"]){
  const markup=priceEngine.pricingPageMarkup(lang);
  assert.equal((markup.match(/class="ab-pricing-service"/g)||[]).length,4);
  assert.equal((markup.match(/class="ab-pricing-module"/g)||[]).length,6);
  assert.equal((markup.match(/class="ab-pricing-web-plan/g)||[]).length,3);
  assert.equal((markup.match(/class="ab-pricing-crm-plan/g)||[]).length,3);
  assert.match(markup,/data-pricing-root/);
  assert.match(markup,/data-p-website/);
  assert.match(markup,/data-p-email/);
  assert.match(markup,/data-p-wa/);
  assert.ok(markup.includes('$1,100'));
  assert.ok(markup.includes('$750'));
}
for(const [state,initial,max,monthly] of [
 [{website:'existing',plan:'basic',management:true,modules:[],crm:'none',seo:false},750,750,49],
 [{website:'new',plan:'professional',management:true,modules:['catalog','inventory','orders'],crm:'none',seo:false},3350,3350,99],
 [{website:'new',plan:'basic',management:true,modules:['crm','catalog'],crm:'starter',seo:true},3200,3800,128],
 [{website:'existing',plan:'professional',management:false,modules:['orders'],crm:'none',seo:false},0,0,0],
 [{website:'existing',plan:'premium',management:false,modules:[],crm:'enterprise',seo:false},3000,null,199]
]){
 const estimate=priceEngine.pricingCalculate(state);
 assert.equal(estimate.min,initial);
 assert.equal(estimate.max,max);
 assert.equal(estimate.monthly,monthly);
 if(state.crm==='starter')assert.ok(!estimate.items.some(x=>x.id==='crm'),'CRM should not be double-charged');
}
// Customer-friendly pricing: no hidden preselected extras, all routes match one source.
for (const lang of ['en','es']) {
  const html = priceEngine.pricingPageMarkup(lang);
  assert.match(html,/data-p-website value="new" checked/,'Website example must be clearly selected');
  assert.match(html,/data-p-management><span>/,'Management must be opt-in');
  assert.doesNotMatch(html,/data-p-management checked/,'Do not silently charge dashboard');
  assert.match(html,/data-p-initial>\$1,500/);
  assert.match(html,/data-p-monthly>\$0/);
  assert.match(html,/\$750/);
  assert.match(html,/\$49/);
  assert.match(html,/\$1,000/,'Include real module bundle example');
}
for (const p of ['public/pricing.html','pricing.html','public/pricing/index.html','pricing/index.html']) {
 const html=read(p);
 assert.equal(html,read('public/pricing.html'),'Pricing HTML mirror must be identical: '+p);
 assert.match(html,/data-p-website value="new" checked/);
 assert.doesNotMatch(html,/data-p-management checked/);
 assert.match(html,/data-p-management><span>Dashboard base<\/span><small>\$750 \+ \$49\/mo/);
 assert.match(html,/\$1,000 setup \+ \$59\/mo/);
 assert.doesNotMatch(html,/From \$450<\/b><small>\+ \$25\/mo/);
}
for(const p of ['public/index.html','index.html','public/servicios/index.html','servicios/index.html']) {
 assert.match(read(p),/Recommended for growing businesses/);
 assert.doesNotMatch(read(p),/Most requested starting point/);
}
assert.match(js,/pricingReadState/);
assert.match(js,/pricingRestore/);
assert.match(js,/pricingUpdate/);
assert.match(js,/savedPricing/);
assert.match(js,/syncPublishedPrices/);

/* Business Management inquiry: labels stay readable in a dark form,
   and the optional module heading never overlaps the card border. */
assert.match(js, /<div class="inquiry-module-fieldset" id="inquiryModules" role="group" aria-labelledby="inquiryModulesHeading"/);
assert.match(js, /class="inquiry-module-heading" id="inquiryModulesHeading"/);
assert.doesNotMatch(js, /<fieldset class="inquiry-module-fieldset"/);
assert.match(css, /#home-inquiry \.inquiry-module-fieldset\{/);
assert.match(css, /background:#383b35;color:#f4f1e9/);
assert.match(css, /#home-inquiry \.home-inquiry-form \.inquiry-module-fieldset label/);
assert.match(css, /#home-inquiry \.inquiry-module-fieldset label span/);
assert.match(css, /body\[data-page="management"\] #home-inquiry \.inquiry-addon-check\{display:none!important\}/);
assert.match(js, /inquiryAdmin\.checked = true/);
assert.match(js, /inquiryModules\.hidden = false/);
assert.match(js, /¿También necesitas una página web\? \(opcional\)/);
assert.match(js, /No necesito una web nueva/);
assert.match(js, /I don't need a new website/);


console.log('AB Studio smoke tests passed (routes, SEO, portfolio, bilingual quote builder, extras and CRM pricing).');

// Phase 1 regression checks: root mirror and key public assets.
assert.equal(read('index.html'), read('public/index.html'), 'Root and published homepage differ');
assert.match(read('public/index.html'), /instagram\.com\/abstudio\.builds\//);
for (const asset of ['public/assets/brand/favicon.png', 'public/assets/brand/08_Aplicacion_Laptop.png', 'public/assets/portfolio/floreria-muniz.webp']) {
  assert.ok(fs.existsSync(path.join(root, asset)), `Missing production asset: ${asset}`);
}

// CRM foundation static regression checks.
const crmIntake = read('api/inquiries.js');
const crmAdmin = read('public/admin/crm.js');
const crmPrivacy = read('public/privacidad/index.html');
const crmSql = read('supabase/migrations/20261120_crm.sql');
assert.match(crmIntake, /SUPABASE_SECRET_KEY/);
assert.match(crmIntake, /consent_required/);
assert.match(crmSql, /row level security/);
assert.match(crmSql, /crm_staff/);
assert.match(crmAdmin, /Not authorized/);
assert.match(crmPrivacy, /private CRM/);
assert.match(js, /fetch\('\/api\/inquiries'/);
assert.match(read('vercel.json'), /admin\/index.html/);

// New Supabase projects require explicit Data API grants for server inserts.
assert.match(read('supabase/migrations/20261120_crm_api_grants.sql'), /grant select, insert on table public\.crm_leads to service_role/i);


/* CRM launch safety invariants. Actual Supabase RLS must still be tested live. */
const crmSecuritySchema = read('supabase/migrations/20261120_crm.sql');
assert.match(crmSecuritySchema, /alter table public\.crm_leads enable row level security/i);
assert.match(crmSecuritySchema, /alter table public\.crm_staff enable row level security/i);
assert.match(crmSecuritySchema, /revoke all on public\.crm_leads from anon/i);
assert.match(crmSecuritySchema, /revoke all on public\.crm_staff from anon/i);
assert.match(crmSecuritySchema, /Staff can read leads/);
assert.match(crmSecuritySchema, /Staff can update leads/);
assert.match(crmIntake, /CRM_CAPTURE_ENABLED/);
assert.match(js, /setCrmCaptureMode\(false\)/);
assert.match(js, /if \(crmCaptureEnabled\)/);

/* Guardrails for production CRM intake. */
const crmRateLimitSql = read('supabase/migrations/20261120_crm_rate_limit.sql');
assert.match(crmRateLimitSql,/security definer/i);
assert.match(crmRateLimitSql,/revoke all on function public\.crm_rate_limit_check\(text\) from public, anon, authenticated/i);
assert.match(crmRateLimitSql,/grant execute on function public\.crm_rate_limit_check\(text\) to service_role/i);
assert.match(crmIntake,/CRM_RATE_LIMIT_ENABLED/);
assert.match(crmIntake,/crm_rate_limit_check/);
assert.match(js,/lastInquirySubmissionId/);

// Official SEO domain consistency regression.
{
 const base = 'https://abstudio.digital';
 const urls = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.equal(urls.length, new Set(urls).size);
 assert.equal(urls.length, 13);
 assert.ok(read('public/robots.txt').includes('Sitemap: '+base+'/sitemap.xml'));
 for(const url of urls){
  assert.ok(url.startsWith(base+'/'));
  const pathname = new URL(url).pathname;
  const file = 'public'+(pathname.endsWith('/') ? pathname+'index.html' : pathname);
  const html = read(file);
  assert.ok(html.includes('<link rel="canonical" href="'+url+'">'),file+' canonical');
  assert.ok(html.includes('<meta property="og:url" content="'+url+'">'),file+' og:url');
  assert.ok(!/name="robots" content="noindex/i.test(html),file+' noindex');
  for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
 }
 assert.ok(!read('public/assets/js/site.js').includes('https://ab-studio-portafolio.vercel.app'));
}

// Page-specific metadata and structured-data identity checks.
{
 const origin='https://abstudio.digital';
 const urls=[...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 const titles=new Set();
 for(const url of urls){
  const p=new URL(url).pathname;
  const path='public'+(p.endsWith('/')?p+'index.html':p);
  const html=read(path);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title),path+' unique title'); titles.add(title);
  assert.ok(desc,path+' description');
  assert.ok(html.includes('<meta property="og:title" content="'+title+'">'),path+' matching OG title');
  assert.ok(html.includes('<meta name="twitter:title" content="'+title+'">'),path+' matching Twitter title');
  const data=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const graph=data['@graph'];
  assert.ok(graph.some(x=>x['@type']==='Organization' && x['@id']===origin+'/#organization'));
  assert.ok(graph.some(x=>x['@type']==='WebSite' && x.url===origin+'/'));
  assert.ok(graph.some(x=>x['@type']==='WebPage' && x.url===url));
 }
}

// Footer remains legible on the dark surface in both theme modes.
{
 const footerCss=css.match(/(?:^|\n)\s*footer\s*\{([^}]+)\}/)[1];
 const palette=Object.fromEntries([...footerCss.matchAll(/--footer-(text|strong|focus):(#\w{6})/g)].map(m=>[m[1],m[2]]));
 const luminance=hex=>{const c=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];};
 for(const background of ['#252522','#11120f']) for(const foreground of Object.values(palette)){
  const a=luminance(background), b=luminance(foreground);
  assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,'footer contrast '+foreground+' / '+background);
 }
 assert.equal(Object.keys(palette).length,3);
 assert.match(css,/\.footer-brand\s*\{[^}]*color:var\(--footer-strong\)/);
 assert.match(css,/footer \.footer-links a\.social-footer-instagram\s*\{[^}]*color:var\(--footer-strong\)/);
 assert.match(css,/footer a:focus-visible, footer button:focus-visible\s*\{[^}]*outline:2px solid var\(--footer-focus\)/);
}
