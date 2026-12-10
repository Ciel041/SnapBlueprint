const AGENCY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#F8FAFC"/>
  <rect width="800" height="56" fill="#FFFFFF"/><line x1="0" y1="56" x2="800" y2="56" stroke="#E2E8F0"/>
  <rect x="40" y="18" width="110" height="20" rx="6" fill="#0F172A"/>
  <rect x="650" y="14" width="110" height="28" rx="8" fill="#2563EB"/>
  <rect x="40" y="96" width="380" height="28" rx="6" fill="#0F172A"/>
  <rect x="40" y="136" width="320" height="16" rx="4" fill="#64748B"/>
  <rect x="40" y="176" width="140" height="38" rx="10" fill="#2563EB"/>
  <rect x="460" y="88" width="300" height="170" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="484" y="116" width="120" height="14" rx="4" fill="#94A3B8"/>
  <rect x="484" y="146" width="160" height="34" rx="6" fill="#2563EB" opacity="0.16"/>
  <rect x="40" y="295" width="224" height="145" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="288" y="295" width="224" height="145" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="536" y="295" width="224" height="145" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
</svg>`;

const STORE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#F8FAFC"/>
  <rect width="800" height="56" fill="#FFFFFF"/><line x1="0" y1="56" x2="800" y2="56" stroke="#E2E8F0"/>
  <rect x="40" y="18" width="130" height="20" rx="6" fill="#0F172A"/>
  <rect x="670" y="14" width="90" height="28" rx="14" fill="#EFF6FF" stroke="#BFDBFE"/>
  <rect x="40" y="86" width="280" height="26" rx="6" fill="#0F172A"/>
  <rect x="40" y="128" width="90" height="28" rx="14" fill="#2563EB"/>
  <rect x="140" y="128" width="90" height="28" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="240" y="128" width="90" height="28" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="40" y="180" width="224" height="260" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="288" y="180" width="224" height="260" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="536" y="180" width="224" height="260" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="58" y="200" width="188" height="120" rx="10" fill="#EFF6FF"/>
  <rect x="306" y="200" width="188" height="120" rx="10" fill="#ECFDF5"/>
  <rect x="554" y="200" width="188" height="120" rx="10" fill="#FEF3C7"/>
</svg>`;

const svgToDataUrl = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const SAMPLE_SCREENSHOTS = [
  {
    id: 'sample-saas-agency',
    title: 'Minimal SaaS Agency Hero',
    subtitle: 'Split hero, metric card, 3-column services & call booking toast',
    dataUrl: svgToDataUrl(AGENCY_SVG),
  },
  {
    id: 'sample-creator-store',
    title: 'Creator Digital Storefront',
    subtitle: 'Category tabs, 3-card product grid & live cart counter',
    dataUrl: svgToDataUrl(STORE_SVG),
  },
];

const AGENCY_HTML = `<header class="nav"><strong>StudioNorth</strong><button id="bookBtn" class="btn" type="button">Book Discovery Call</button></header>
<main class="wrap">
  <section class="hero">
    <div><h1>Design systems built for high-growth SaaS.</h1><p>From wireframes to clean production UI in two-week sprints.</p><button id="heroBtn" class="btn" type="button">Explore Work</button></div>
    <div class="stat-card"><span class="label">Avg. Conversion Lift</span><div class="metric">+38.4%</div><span class="pill">Verified Client Audits</span></div>
  </section>
  <section class="grid">
    <article class="card"><h3>Design Audits</h3><p>Pinpoint UX friction across key funnels.</p></article>
    <article class="card"><h3>UI Kits</h3><p>Reusable React + CSS token systems.</p></article>
    <article class="card"><h3>Launch Sprints</h3><p>Ship marketing pages in days, not quarters.</p></article>
  </section>
</main>
<div id="toast" class="toast" role="status">Discovery call request noted!</div>`;

const AGENCY_CSS = `* { box-sizing: border-box; }
body { margin: 0; background: #F8FAFC; color: #0F172A; font-family: Inter, system-ui, sans-serif; }
.nav { background: #FFFFFF; border-bottom: 1px solid #E2E8F0; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; }
.btn { border: none; border-radius: 10px; background: #2563EB; color: #FFFFFF; padding: 9px 15px; font-weight: 600; cursor: pointer; }
.wrap { max-width: 920px; margin: 0 auto; padding: 28px 20px; display: flex; flex-direction: column; gap: 24px; }
.hero { display: grid; grid-template-columns: 1.3fr 1fr; gap: 18px; align-items: center; }
.hero h1 { margin: 0 0 10px; font-size: clamp(1.4rem, 3vw, 2rem); } .hero p { margin: 0 0 16px; color: #475569; }
.stat-card, .card { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; padding: 20px; }
.label { font-size: 0.78rem; color: #64748B; font-weight: 600; }
.metric { font-size: 2rem; font-weight: 700; color: #2563EB; margin: 8px 0; }
.pill { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #ECFDF5; color: #047857; font-size: 0.75rem; font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.card h3 { margin: 0 0 6px; font-size: 1rem; } .card p { margin: 0; color: #475569; font-size: 0.85rem; }
.toast { position: fixed; bottom: 18px; left: 50%; transform: translate(-50%, 16px); opacity: 0; pointer-events: none; background: #0F172A; color: #FFFFFF; padding: 10px 16px; border-radius: 999px; font-size: 0.85rem; transition: 0.2s; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (max-width: 720px) { .hero, .grid { grid-template-columns: 1fr; } }`;

const AGENCY_JS = `const toast = document.getElementById('toast');
let t;
['bookBtn', 'heroBtn'].forEach((id) => {
  document.getElementById(id)?.addEventListener('click', () => {
    toast.classList.add('show');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('show'), 2200);
  });
});`;

const STORE_HTML = `<header class="nav"><strong>CraftGoods</strong><span class="cart-pill">Cart: <strong id="cartCount">0</strong></span></header>
<main class="wrap">
  <h1>Digital Templates for Builders</h1>
  <div class="filters"><button class="tab active" data-cat="All">All</button><button class="tab" data-cat="UI">UI Kits</button><button class="tab" data-cat="Docs">Notion</button></div>
  <section class="grid">
    <article class="card" data-cat="UI"><div class="thumb b1"></div><h3>Clean SaaS UI Kit</h3><p>$24</p><button class="add" type="button">Add to Cart</button></article>
    <article class="card" data-cat="Docs"><div class="thumb b2"></div><h3>Creator Launch OS</h3><p>$18</p><button class="add" type="button">Add to Cart</button></article>
    <article class="card" data-cat="UI"><div class="thumb b3"></div><h3>Minimal Icon Pack</h3><p>$15</p><button class="add" type="button">Add to Cart</button></article>
  </section>
</main>`;

const STORE_CSS = `* { box-sizing: border-box; }
body { margin: 0; background: #F8FAFC; color: #0F172A; font-family: Inter, system-ui, sans-serif; }
.nav { background: #FFFFFF; border-bottom: 1px solid #E2E8F0; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; }
.cart-pill { padding: 5px 12px; border-radius: 999px; background: #EFF6FF; color: #2563EB; font-size: 0.85rem; font-weight: 600; }
.wrap { max-width: 900px; margin: 0 auto; padding: 24px 18px; }
h1 { margin: 0 0 14px; font-size: 1.5rem; }
.filters { display: flex; gap: 8px; margin-bottom: 18px; }
.tab { padding: 6px 14px; border-radius: 999px; border: 1px solid #E2E8F0; background: #FFFFFF; font-weight: 600; cursor: pointer; }
.tab.active { background: #2563EB; border-color: #2563EB; color: #FFFFFF; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.card { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
.thumb { height: 100px; border-radius: 10px; } .b1 { background: #EFF6FF; } .b2 { background: #ECFDF5; } .b3 { background: #FEF3C7; }
.card h3 { margin: 0; font-size: 0.95rem; } .card p { margin: 0; color: #475569; font-weight: 700; }
.add { border: none; border-radius: 10px; background: #0F172A; color: #FFFFFF; padding: 8px; font-weight: 600; cursor: pointer; }
@media (max-width: 720px) { .grid { grid-template-columns: 1fr; } }`;

const STORE_JS = `let count = 0;
const badge = document.getElementById('cartCount');
document.querySelectorAll('.add').forEach((btn) => {
  btn.addEventListener('click', () => { count += 1; badge.textContent = String(count); });
});
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.card');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.cat;
    cards.forEach((c) => { c.style.display = cat === 'All' || c.dataset.cat === cat ? 'flex' : 'none'; });
  });
});`;

function buildPlanSteps({ html, css, js }, label) {
  return [
    { id: 'step-1', title: `Scaffold ${label} Markup`, category: 'HTML', goal: `Structure semantic containers extracted from the ${label} screenshot.`, checklist: ['Create top navigation header', 'Add main layout section and cards', 'Include interactive action buttons'], starterCode: { html, css: 'body { font-family: Inter, system-ui, sans-serif; margin: 20px; }', js: '' }, hint: 'Start with clean landmark tags (<header>, <main>, <section>) before adding visual styles.' },
    { id: 'step-2', title: 'Apply Extracted Tokens & Grid', category: 'CSS', goal: 'Match clean white card surfaces, subtle borders, and spacing.', checklist: ['Set #F8FAFC canvas and #FFFFFF card surfaces', 'Apply #2563EB primary accent tokens', 'Configure 3-column desktop grid'], starterCode: { html, css, js: '' }, hint: 'Click any color swatch in the Tokens bar above to copy exact hex values.' },
    { id: 'step-3', title: 'Wire Interactive UI Controls', category: 'JS', goal: 'Attach event listeners to interactive buttons and filters.', checklist: ['Connect click handlers cleanly', 'Update DOM state without page reload'], starterCode: { html, css, js }, hint: 'Wrap DOM queries with optional chaining so partial edits never crash the preview.' },
    { id: 'step-4', title: 'Verify Tablet & Mobile Breakpoints', category: 'Responsive', goal: 'Ensure grids collapse smoothly to 1 column on narrow screens.', checklist: ['Test 768px Tablet and 375px Mobile toggles', 'Compare layout against reference overlay'], starterCode: { html, css, js }, hint: 'Use the Compare with Screenshot slider at 40% opacity to verify spacing alignment.' },
    { id: 'step-5', title: 'Export Standalone HTML Bundle', category: 'Deploy', goal: 'Review final build and export a standalone .html deliverable.', checklist: ['Test all buttons in Live Preview', 'Download snapblueprint HTML file'], starterCode: { html, css, js }, hint: 'Click Export HTML in the editor toolbar and mark this step Done.' },
  ];
}

export const MOCK_SCREENSHOT_PLANS = {
  'sample-saas-agency': {
    id: 'ai-saas-agency',
    slug: 'saas-agency-hero',
    source: 'screenshot-ai',
    projectTitle: 'Minimal SaaS Agency Hero',
    difficulty: 'Intermediate',
    description: 'AI-extracted split hero, metric card, 3-column service cards, and discovery call toast.',
    detectedType: 'Agency Landing',
    designTokens: {
      colors: ['#F8FAFC', '#FFFFFF', '#2563EB', '#0F172A'],
      layoutSummary: 'Sticky header + 2-column hero & KPI card + 3-column service cards.',
    },
    steps: buildPlanSteps({ html: AGENCY_HTML, css: AGENCY_CSS, js: AGENCY_JS }, 'SaaS Agency'),
  },
  'sample-creator-store': {
    id: 'ai-creator-store',
    slug: 'creator-digital-storefront',
    source: 'screenshot-ai',
    projectTitle: 'Creator Digital Storefront',
    difficulty: 'Beginner–Intermediate',
    description: 'AI-extracted digital product storefront with category filter pills and live cart counter.',
    detectedType: 'Digital Storefront',
    designTokens: {
      colors: ['#F8FAFC', '#FFFFFF', '#2563EB', '#0F172A'],
      layoutSummary: 'Header with cart counter pill + filter tabs + 3-column product showcase.',
    },
    steps: buildPlanSteps({ html: STORE_HTML, css: STORE_CSS, js: STORE_JS }, 'Creator Store'),
  },
};
