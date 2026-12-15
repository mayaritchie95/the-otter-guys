/* ============================================================
   The Otter Guys — page content.
   Draft copy from the intake form + Cody's founder/service notes.
   For Cody's review before publication.
   ============================================================ */

/* ---- small shared SVG icons ---- */
const I = {
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>',
  drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7z"/></svg>',
  flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 .5-2S6 10 6 14a6 6 0 0 0 12 0c0-5-6-12-6-12z"/></svg>',
  tank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="4"/><path d="M6 9h12M10 14h4"/></svg>',
  wrench:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0 5 5l-7.8 7.8a2.1 2.1 0 1 1-3-3L16.7 8.3"/></svg>',
  radiator:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7v12M8 7v12M12 7v12M16 7v12M20 7v12M3 7h18M5 4h14"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18l-7 8v7l-4 2v-9L3 4z"/></svg>',
  shop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V9l9-6 9 6v12M9 21v-6h6v6"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5l-8-3z"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M9 12l2 2 4-4"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8M5 9v12h14V9"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
  badge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12l-8 8-9-9V3h8l9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>',
  chev:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
};

/* FAQ accordion builder + FAQPage schema */
function faqBlock(title, items){
  const rows = items.map((it,i)=>`
    <div class="faq-item">
      <button class="faq-q" type="button" onclick="toggleFaq(this)">${it.q} ${I.chev}</button>
      <div class="faq-a"><div>${it.a}</div></div>
    </div>`).join('');
  const schema = {
    "@context":"https://schema.org","@type":"FAQPage",
    "mainEntity": items.map(it=>({"@type":"Question","name":it.q,
      "acceptedAnswer":{"@type":"Answer","text":it.a.replace(/<[^>]+>/g,'')}}))
  };
  return `<section class="section-tint"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Common Questions</p><h2>${title}</h2></div>
    <div class="faq">${rows}</div>
  </div>
  <script type="application/ld+json">${JSON.stringify(schema)}<\/script>
  </section>`;
}

const stars = '★★★★★';

/* reusable CTA band */
function ctaBand(){
  return `<section class="cta-band"><div class="wrap">
    <h2>Have us take a look</h2>
    <p>Call or send a request and our office will follow up to confirm the type of visit, any applicable fee, and timing — so you know what to expect before we arrive.</p>
    <div class="hero-ctas" style="justify-content:center">
      <a href="tel:4038726378" class="btn btn-white btn-lg">${I.phone} 403-872-6378</a>
      <a href="#/contact" class="btn btn-ghost btn-lg" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.6)">Request Service ${I.arrow}</a>
    </div>
  </div></section>`;
}

/* service aside (sticky contact card) */
function aside(active){
  return `<aside><div class="aside-card">
    <h4>Book This Service</h4>
    <span class="phone">403-872-6378</span>
    <a href="#/contact" class="btn btn-primary">Request Service ${I.arrow}</a>
    <a href="tel:4038726378" class="btn btn-ghost">${I.phone} Call Now</a>
    <ul>
      <li>${I.check}<span>Clear options &amp; pricing before work begins</span></li>
      <li>${I.check}<span>We walk you through your equipment</span></li>
      <li>${I.check}<span>Serving Red Deer &amp; nearby communities</span></li>
    </ul>
  </div></aside>`;
}

/* ============================================================
   HOME
   ============================================================ */
const PAGES = {};

PAGES['/'] = () => `
<section class="hero-dark">
  <span class="hfacet h1"></span><span class="hfacet h2"></span><span class="hfacet h3"></span>
  <span class="hdots"></span>
  <span class="hring" style="width:110px;height:110px;top:80px;right:36%"></span>
  <span class="hring" style="width:48px;height:48px;top:150px;left:300px"></span>
  <img class="hero-otter-dark" src="assets/mascot.webp" alt="">
  <div class="wrap">
  <div class="hero-dark-grid">
    <div class="hero-copy">
      <p class="eyebrow">Red Deer Plumbing, Heating &amp; Water Treatment</p>
      <div class="hero-dark-rating">
        <span class="stars">${stars}</span>
        <a href="https://share.google/RCz1v8NP74k80eDqU" target="_blank" rel="noopener"><b style="color:#fff">5.0</b> from 48 Google reviews</a>
      </div>
      <h1>Thorough work, done <em>properly</em> — right in your home.</h1>
      <p class="lead">Water heaters, boilers, in-floor heating and water treatment — we listen first, explain what we find, and make sure you feel comfortable having us in your home.</p>
      <div class="hero-dark-ctas">
        <a href="tel:4038726378" class="btn btn-primary btn-lg">${I.phone} Call 403-872-6378</a>
        <a href="#/contact" class="btn btn-outline-light btn-lg">Request Service ${I.arrow}</a>
      </div>
      <div class="hero-stats">
        <div class="st"><b>5.0★</b><span>48 Google reviews</span></div>
        <div class="st"><b>Local</b><span>Red Deer apprenticed</span></div>
        <div class="st"><b>Upfront</b><span>pricing, every time</span></div>
      </div>
    </div>
    <div class="hero-form">
      <form class="lead-card" onsubmit="return otterSubmit(event)">
        <span class="pill-top">✦ Free to ask · no obligation</span>
        <h3>Need service or a quote?</h3>
        <p class="sub">Tell us a bit about your home and our office will follow up with honest options — no pressure.</p>
        <div class="field"><input required type="text" placeholder="Your name"></div>
        <div class="field"><input required type="tel" placeholder="Phone number"></div>
        <div class="field">
          <select required><option value="">Town or neighbourhood</option>
            <option>Red Deer</option><option>Sylvan Lake</option><option>Penhold</option>
            <option>Blackfalds</option><option>Lacombe</option><option>Nearby — please confirm</option></select>
        </div>
        <div class="field">
          <select required><option value="">What do you need?</option>
            <option>Water heater (tank or tankless)</option><option>Boiler / in-floor heating</option>
            <option>Water treatment</option><option>General plumbing</option>
            <option>Garage unit heater</option><option>Furnace maintenance</option><option>Something else</option></select>
        </div>
        <button class="btn btn-primary btn-lg" type="submit">Request Service ${I.arrow}</button>
        <div class="foot"><span class="dot"></span> Goes to our office — we'll confirm visit type, fee &amp; timing.</div>
      </form>
    </div>
  </div>
</div></section>

<!-- Brands We Service strip -->
<div class="brands-strip"><div class="wrap">
  <div class="label">All makes &amp; models — Bradford White &amp; Navien first choice for installs</div>
  <div class="names">
    <span class="key">Bradford White</span><span class="key">Navien</span><span>Rheem</span>
    <span>A.&nbsp;O. Smith</span><span>Rinnai</span><span>Viessmann</span><span>Lochinvar</span>
    <span>Weil-McLain</span><span>Novo</span><span>Giant</span><span>John Wood</span>
  </div>
</div></div>

<!-- Testimonial directly below the opening, per the brief -->
<section style="padding-top:8px">
  <div class="wrap">
    <div class="testi-feature">
      <img src="assets/otter_thumbsup.webp" alt="">
      <div>
        <div class="stars">${stars}</div>
        <blockquote>“I’ve used a lot of different plumbing companies in the Red Deer area, and Cody is the best plumber I’ve ever come across. The quality of work, the cleanliness, the neatness, the precision — it’s unbelievable.”</blockquote>
        <cite>Dennis Bowness <small>Red Deer · Google review</small></cite>
      </div>
    </div>
  </div>
</section>

<!-- Priority services as bold colour-block cards -->
<section>
  <div class="wrap">
    <div class="head-2col">
      <div>
        <p class="eyebrow">What We Do</p>
        <h2>Equipment work, done <em>properly</em>.</h2>
      </div>
      <p class="support">Water heaters, boilers and in-floor heating, and water treatment are where we spend most of our time — handled by someone who explains the options and gets it right the first time.</p>
    </div>
    <div class="svc-blocks">
      <a class="svc-block fill-deep" href="#/water-heaters">
        <div class="bi">${I.tank}</div>
        <h3>Water Heaters</h3>
        <p>Tank &amp; tankless — repair, maintenance and replacement.</p>
        <ul><li>No-hot-water diagnostics</li><li>Tank &amp; tankless replacement</li><li>Older &amp; off-brand tanks</li><li>Maintenance &amp; descaling</li></ul>
        <span class="more">Tank &amp; tankless ${I.arrow}</span>
      </a>
      <a class="svc-block fill-bright" href="#/boilers">
        <div class="bi">${I.radiator}</div>
        <h3>Boilers &amp; In-Floor</h3>
        <p>Hydronic and radiant heat that keeps the whole house warm.</p>
        <ul><li>Boiler repair &amp; no-heat calls</li><li>In-floor cold-zone diagnostics</li><li>Maintenance &amp; tune-ups</li><li>New installs &amp; replacement</li></ul>
        <span class="more">Boilers &amp; hydronic ${I.arrow}</span>
      </a>
      <a class="svc-block fill-white" href="#/water-treatment">
        <div class="bi">${I.filter}</div>
        <h3>Water Treatment</h3>
        <p>Better water for drinking, bathing and your equipment.</p>
        <ul><li>Water softeners</li><li>Reverse osmosis</li><li>Whole-home filtration</li><li>Service on existing systems</li></ul>
        <span class="more">Softeners, RO &amp; filtration ${I.arrow}</span>
      </a>
    </div>
    <div class="svc-blocks" style="margin-top:22px">
      <a class="svc-block fill-white" href="#/plumbing">
        <div class="bi">${I.wrench}</div>
        <h3>General Plumbing</h3>
        <p>Repairs and fixtures, handled with the same care as the big jobs.</p>
        <span class="more">Plumbing repairs ${I.arrow}</span>
      </a>
      <a class="svc-block fill-white" href="#/garage-heaters">
        <div class="bi">${I.shop}</div>
        <h3>Garage Unit Heaters</h3>
        <p>Install and service for garage and shop heaters, year-round.</p>
        <span class="more">Garage &amp; shop heat ${I.arrow}</span>
      </a>
      <a class="svc-block fill-white" href="#/furnace">
        <div class="bi">${I.flame}</div>
        <h3>Furnace Maintenance</h3>
        <p>Annual maintenance, troubleshooting and general repairs.</p>
        <span class="more">Service &amp; troubleshooting ${I.arrow}</span>
      </a>
    </div>
  </div>
</section>

<!-- Layered geometric shapes feature band (the wrap motif, used sparingly) -->
<section class="shapes-band">
  <span class="facet f1"></span><span class="facet f2"></span>
  <span class="facet f3"></span><span class="facet f4"></span>
  <span class="b-dots"></span><span class="b-ring"></span>
  <img class="band-otter" src="assets/mascot.webp" alt="">
  <div class="wrap">
    <div style="max-width:620px">
      <p class="eyebrow" style="color:#E7D6EE">Why Homeowners Call Us Back</p>
      <h2>We treat your home the way we'd want ours treated</h2>
      <p class="lead">We take our shoes off at the door, keep the workspace clean, and make sure you understand what we did and why. If something comes up on a job, we take ownership and handle the next steps — you're not left chasing us.</p>
      <div class="pills">
        <span class="pill">Shoe covers &amp; clean work</span>
        <span class="pill">Straight answers</span>
        <span class="pill">We own our work</span>
        <span class="pill">Time to ask questions</span>
      </div>
    </div>
  </div>
</section>

<!-- Reasons / how we're different -->
<section>
  <div class="wrap">
    <div class="reasons">
      <div>
        <p class="eyebrow">The Otter Guys Difference</p>
        <h2>You'll feel at ease having us in your home</h2>
        <p class="lead">We're a residential home-service team that genuinely likes explaining the "why." Here's what that looks like on a visit.</p>
        <a href="#/about" class="btn btn-ghost" style="margin-top:.4rem">Meet the Team ${I.arrow}</a>
      </div>
      <ul class="reason-list">
        <li><span class="n">1</span><div><h4>We listen first</h4><p>Before we reach for a wrench, we want to understand what you're noticing and what matters to you.</p></div></li>
        <li><span class="n">2</span><div><h4>Options &amp; pricing before work starts</h4><p>You see what we found and what each option costs, so there are no surprises when the invoice comes.</p></div></li>
        <li><span class="n">3</span><div><h4>We walk you through your equipment</h4><p>You'll know how to use and care for what we installed or serviced — not just that it works today.</p></div></li>
        <li><span class="n">4</span><div><h4>We take ownership</h4><p>If a problem comes up on a job, we handle the next steps. That's the whole point of calling a team you trust.</p></div></li>
      </ul>
    </div>
  </div>
</section>

<!-- assurance / what you can count on -->
<section class="section-tint">
  <span class="bg-blob" style="width:220px;height:220px;top:30px;left:-40px"></span>
  <span class="bg-dots" style="bottom:30px;right:30px"></span>
  <div class="wrap">
    <div class="sec-otter" style="justify-content:flex-start;max-width:720px;margin-left:auto;margin-right:auto"><img src="assets/otter_presenter.webp" alt=""><div class="sec-head" style="margin-bottom:0;text-align:left"><p class="eyebrow">What You Can Count On</p><h2 style="margin-bottom:0">Comfortable, clear, and done right</h2></div></div>
    <div class="assure-row" style="margin-top:34px">
      <div class="assure"><div class="ic">${I.tag}</div><h3>Upfront Pricing</h3><p>You see the options and the cost before any work begins — no surprises on the invoice.</p></div>
      <div class="assure"><div class="ic">${I.badge}</div><h3>Workmanship We Stand Behind</h3><p>If something comes up on a job, we take ownership and handle the next steps.</p></div>
      <div class="assure"><div class="ic">${I.clock}</div><h3>Prompt, Respectful Service</h3><p>We confirm your visit type and timing, show up when we say, and keep your home clean.</p></div>
    </div>
    <p class="center muted" style="margin-top:18px;font-size:.88rem">Placeholder — happy to add a specific written guarantee (e.g. satisfaction or workmanship warranty) once Cody confirms the wording.</p>
  </div>
</section>

<!-- more reviews -->
<section class="section-wash">
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">Reviews</p><h2>5.0 Stars from 48 Red Deer Homeowners</h2>
    <p class="lead mx-auto center">A few of the reviews our customers have left on Google.</p></div>
    <div class="testi-grid">
      <div class="quote"><div class="stars">${stars}</div><p>“Cody is a great communicator. He hooked up our slab heating in the basement and our bathroom — meticulous, and checked everything three times. More than reasonable, and he doesn’t ask to get paid until he’s sure the job is done.”</p><cite>Jackie Breukel<small>In-Floor Heating · Google review</small></cite></div>
      <div class="quote"><div class="stars">${stars}</div><p>“100% hands down the best service. I had a tankless water heater serviced and a garage heater installed. If you want quality and reliability, call The Otter Guys. Support local, call Cody!”</p><cite>N. Malone<small>Tankless &amp; garage heater · Google review</small></cite></div>
      <div class="quote"><div class="stars">${stars}</div><p>“Cody fixed a toilet and gave us several options to replace another — emailed quotes and specs, ordered it, and installed it. Very meticulous and left a tidy work space. Very satisfied with his knowledge and professionalism.”</p><cite>Jean Wilkening<small>Plumbing &amp; fixtures · Google review</small></cite></div>
    </div>
    <div class="center" style="margin-top:28px">
      <a href="https://share.google/RCz1v8NP74k80eDqU" target="_blank" rel="noopener" class="btn btn-ghost">${I.badge} Read All 48 Reviews on Google</a>
    </div>
  </div>
</section>

${ctaBand()}
`;

/* ============================================================
   SERVICES OVERVIEW
   ============================================================ */
PAGES['/services'] = () => `
<section class="page-hero">
  <span class="facet f3" style="opacity:.14"></span>
  <div class="wrap">
    <div class="page-hero-grid">
      <div>
        <p class="crumb"><a href="#/">Home</a> / Services</p>
        <h1>Residential Plumbing, Heating &amp; Water Treatment</h1>
        <p class="lead">We focus on the equipment that keeps your home comfortable — and keep general plumbing available for everything else. Here's what we handle.</p>
      </div>
      <div><img class="otter-sm flip" src="assets/otter_presenter.webp" alt=""></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="cards">
      <a class="card feature" href="#/water-heaters"><div class="ic">${I.tank}</div><h3>Water Heaters</h3><p>Tank &amp; Tankless troubleshooting, maintenance and replacement.</p><span class="more">Learn More ${I.arrow}</span></a>
      <a class="card feature" href="#/boilers"><div class="ic">${I.radiator}</div><h3>Boilers &amp; In-Floor Heating</h3><p>Boiler and hydronic in-floor diagnostics, maintenance &amp; installation.</p><span class="more">Learn More ${I.arrow}</span></a>
      <a class="card feature" href="#/water-treatment"><div class="ic">${I.filter}</div><h3>Water Treatment</h3><p>Water softeners, reverse osmosis &amp; whole-home filtration.</p><span class="more">Learn More ${I.arrow}</span></a>
      <a class="card" href="#/plumbing"><div class="ic">${I.wrench}</div><h3>General Plumbing</h3><p>Repairs and fixture replacements, big and small.</p><span class="more">Learn More ${I.arrow}</span></a>
      <a class="card" href="#/garage-heaters"><div class="ic">${I.shop}</div><h3>Garage Unit Heaters</h3><p>Install and service for garage and shop heaters.</p><span class="more">Learn More ${I.arrow}</span></a>
      <a class="card" href="#/furnace"><div class="ic">${I.flame}</div><h3>Furnace Maintenance</h3><p>Annual maintenance, troubleshooting &amp; general repairs.</p><span class="more">Learn More ${I.arrow}</span></a>
    </div>
    <div class="callout" style="margin-top:34px">
      <strong>Also available:</strong> residential gasfitting in support of the heating and equipment work above.
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ============================================================
   WATER HEATERS (Tank & Tankless)
   ============================================================ */
PAGES['/water-heaters'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / <a href="#/services">Services</a> / Water Heaters</p>
      <h1>Water Heater Repair, Maintenance &amp; Replacement</h1>
      <p class="lead">Tank and tankless — from a no-hot-water emergency to a planned replacement, done right and explained clearly. Red Deer, Sylvan Lake, Penhold, Blackfalds &amp; Lacombe.</p>
      <div class="svc-chips">
        <a href="#tank">Tank Water Heaters</a><a href="#tankless">Tankless</a><a href="#brands">Brands We Service</a>
      </div>
    </div>
    <div><img class="otter-sm flip" src="assets/otter_thumbsup.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap"><div class="content-grid">
  <div class="prose">
    <p class="lead" style="color:var(--ink)">No hot water, not enough of it, rusty water, or a tank that's simply getting old? We troubleshoot the problem, lay out your options and pricing, and make sure you understand what you're choosing between before any work starts.</p>

    <h2 id="tank">Tank Water Heaters</h2>
    <p>Conventional tank heaters are still the workhorse in most Red Deer homes. We diagnose and repair the usual culprits — pilot and ignition problems, thermocouples and gas valves, elements and thermostats, leaking tanks and failing anode rods — and when it's time to replace, we help you right-size the new tank for your household.</p>
    <p><strong>Bradford White is our first choice for new tank installs</strong>, and we also install Rheem. We service a wide range of tanks, including older units many shops would rather not deal with.</p>
    <p class="muted" style="font-size:.95rem">Brands we install &amp; service:</p>
    <ul class="brandlist">
      <li class="first">Bradford White</li><li>Rheem</li><li>John Wood</li><li>A.&nbsp;O. Smith</li>
      <li>Giant</li><li>GSW</li><li>State Select</li><li>Polaris</li>
    </ul>
    <div class="callout">
      <strong>Older or off-brand tank?</strong> We regularly work on aging Giant, John Wood and A.&nbsp;O. Smith tanks, and we can replace older <strong>Sears / Kenmore</strong> units too. If you're not sure anyone still services your tank — give us a call, there's a good chance we do.
    </div>

    <h2 id="tankless">Tankless Water Heaters</h2>
    <p>Tankless units give you endless hot water and save space, but they need the right installation and regular descaling to live a long life. We troubleshoot error codes, flush and maintain existing units, and install new ones sized to your home's demand.</p>
    <p><strong>Navien is our first choice for new tankless installs.</strong> We also service Rinnai and A.&nbsp;O. Smith tankless units.</p>
    <ul class="brandlist" id="brands">
      <li class="first">Navien</li><li>Rinnai</li><li>A.&nbsp;O. Smith</li>
    </ul>

    <div class="case">
      <span class="tag">A typical job</span>
      <h3 style="margin-top:0">“Can you even get parts for this old tank?”</h3>
      <p>A homeowner in the Anders area had a 14-year-old tank limping along and assumed replacement was the only option. We found a failed gas valve, walked through the repair-vs-replace math with them, and they chose a new <strong>Bradford White</strong> tank right-sized for their family of five — installed the next morning, old unit hauled away, and a quick walk-through on how to check the anode down the road.</p>
    </div>
  </div>
  ${aside()}
</div></div></section>
${faqBlock('Water Heater Questions, Answered', [
  {q:'How long does a hot water tank last in Red Deer?', a:'Most tank water heaters last about 8–12 years. Central Alberta\'s hard water can shorten that, so if your tank is over 10 years old, it\'s worth keeping an eye on it. Flushing it yearly and replacing the anode rod helps it last longer.'},
  {q:'Should I repair or replace my water heater?', a:'If your tank is under 8 years old and the problem is a part like a thermocouple or element, a repair usually makes sense. Once a tank is leaking from the body or past about 10–12 years, replacement is often the better value. We\'ll walk you through the repair-vs-replace math before you decide.'},
  {q:'Do you work on older or off-brand tanks?', a:'Yes. We service older Giant, John Wood, A.&nbsp;O. Smith, GSW, State Select and Polaris tanks, and we can replace older Sears/Kenmore units too. If you\'re not sure anyone still works on your tank, there\'s a good chance we do — just give us a call.'},
  {q:'Is tankless worth it?', a:'Tankless gives you endless hot water and frees up space, and it tends to last longer when maintained. It costs more up front and needs regular descaling. For a busy household that never wants to run out of hot water, it\'s often worth it — we\'ll help you weigh it for your home.'},
  {q:'Which brands do you recommend for a new install?', a:'For tanks, Bradford White is our first choice (we also install Rheem). For tankless, Navien is our first choice (we also service Rinnai and A.&nbsp;O. Smith).'},
])}
${ctaBand()}
`;

/* ============================================================
   BOILERS & IN-FLOOR HEATING
   ============================================================ */
PAGES['/boilers'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / <a href="#/services">Services</a> / Boilers &amp; In-Floor Heating</p>
      <h1>Boiler &amp; Hydronic In-Floor Heating Service</h1>
      <p class="lead">Diagnostics, maintenance, and installation or replacement for boilers and radiant in-floor heating — so your home stays evenly, quietly warm all winter.</p>
      <div class="svc-chips">
        <a href="#boilers">Boilers</a><a href="#infloor">In-Floor Heating</a><a href="#bbrands">Brands We Service</a>
      </div>
    </div>
    <div><img class="otter-sm flip" src="assets/otter_explainer.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap"><div class="content-grid">
  <div class="prose">
    <p class="lead" style="color:var(--ink)">Boilers and in-floor heating are some of the most comfortable ways to heat a home — and some of the most particular to service. It's work we genuinely enjoy, and it's a big part of what we do.</p>

    <h2 id="boilers">Boiler Repair, Maintenance &amp; Replacement</h2>
    <p>Whether you've got a combi boiler handling heat and hot water or a dedicated heating boiler, we diagnose no-heat calls, error codes, circulator and expansion-tank issues, low-pressure faults and noisy systems — and we service them so small problems don't become January emergencies.</p>
    <p><strong>Navien is our first choice for new boiler installs.</strong> We also work on a broad range of existing boilers, including models you may have inherited with the house.</p>
    <p class="muted" style="font-size:.95rem">Boiler brands we service:</p>
    <ul class="brandlist" id="bbrands">
      <li class="first">Navien</li><li>NTI</li><li>IBC</li><li>Lochinvar</li>
      <li>Viessmann</li><li>HTP Munchkin</li><li>Weil-McLain</li><li>Super Hot</li>
    </ul>
    <div class="callout">
      <strong>Have an existing Buderus boiler?</strong> We can help with service and troubleshooting on Buderus systems too — a good option for owners looking to keep a quality boiler running well.
    </div>

    <h2 id="infloor">Hydronic &amp; Radiant In-Floor Heating</h2>
    <p>In-Floor Heating is wonderfully comfortable when it's set up and maintained properly. We diagnose cold zones and uneven heat, service manifolds, pumps, mixing valves and zone controls, and install or replace hydronic in-floor systems. If a loop or zone isn't performing, we'll find out why rather than just turning up the thermostat.</p>
    <ul>
      <li>Cold-zone and uneven-heat diagnostics</li>
      <li>Manifold, circulator and mixing-valve service</li>
      <li>Zone-control and thermostat setup you actually understand</li>
      <li>New system installation and replacement</li>
    </ul>

    <div class="case">
      <span class="tag">A typical job</span>
      <h3 style="margin-top:0">One cold room in a warm house</h3>
      <p>A customer's basement in-floor zone never quite kept up. Instead of replacing the boiler, we traced it to an air-bound loop and a tired circulator, purged the system, swapped the pump, and balanced the manifold. Warm floors in every room — and we showed the homeowner where the bleed valves are for next time.</p>
    </div>
  </div>
  ${aside()}
</div></div></section>
${faqBlock('Boiler &amp; In-Floor Heating Questions', [
  {q:'Why is one room always colder than the rest?', a:'With in-floor heating, a cold zone is often an air-bound loop, a tired circulator pump, or a balancing issue at the manifold — not a reason to replace the boiler. We trace the actual cause and fix it so every room keeps up.'},
  {q:'How often should a boiler be serviced?', a:'Once a year is ideal, ideally before the heating season. Annual maintenance keeps it running efficiently and catches small issues before they become a no-heat call in January.'},
  {q:'My boiler is showing an error code — can you help?', a:'Yes. We diagnose error codes, no-heat calls, low-pressure faults, circulator and expansion-tank problems, and noisy systems on a wide range of boilers, including Navien, NTI, IBC, Lochinvar, Viessmann, HTP Munchkin, Weil-McLain, Super Hot and Buderus.'},
  {q:'Do you install new boilers and in-floor systems?', a:'We do — both boiler replacements and new hydronic in-floor heating. Navien is our first choice for new boiler installs. We\'ll size the system to your home and show you how the controls work.'},
])}
${ctaBand()}
`;

/* ============================================================
   WATER TREATMENT
   ============================================================ */
PAGES['/water-treatment'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / <a href="#/services">Services</a> / Water Treatment</p>
      <h1>Water Softeners, Reverse Osmosis &amp; Filtration</h1>
      <p class="lead">Hard water, spotting, scale on your fixtures and equipment, or water you'd just rather not drink? We test first, then recommend only what your home actually needs.</p>
      <div class="svc-chips">
        <a href="#softeners">Softeners</a><a href="#ro">Reverse Osmosis</a><a href="#filtration">Filtration</a><a href="#wbrands">Brands</a>
      </div>
    </div>
    <div><img class="otter-sm flip" src="assets/otter_water.webp" alt="The Otter Guys mascot testing water"></div>
  </div></div>
</section>

<section><div class="wrap"><div class="content-grid">
  <div class="prose">
    <p class="lead" style="color:var(--ink)">Central Alberta water is hard on fixtures, water heaters and skin. Treating it well protects the equipment in your home and makes everyday water nicer to use. We start by understanding your water and your goals — not by selling you the biggest system.</p>

    <h2 id="softeners">Water Softeners</h2>
    <p>A properly sized softener cuts scale, protects your water heater and plumbing, and takes the fight out of cleaning. We install and service softeners and help you dial in settings so you're not wasting salt or water.</p>
    <p><strong>We install and service Novo</strong>, and we also work on WaterGroup equipment and systems built around <strong>Clack valves</strong> — so if you already have a softener, there's a good chance we can keep it running.</p>
    <ul class="brandlist" id="wbrands">
      <li class="first">Novo</li><li>WaterGroup</li><li>Systems with Clack valves</li>
    </ul>

    <h2 id="ro">Reverse Osmosis</h2>
    <p>For great-tasting drinking water, a reverse-osmosis system is hard to beat. The most important thing is keeping it maintained — so let's talk about what you actually need. We handle filter and membrane changes and service existing RO systems, <strong>even if you don't know the brand</strong>. Not sure when yours was last serviced? That's exactly the kind of thing we can sort out.</p>
    <div class="callout">
      <strong>Don't know your RO brand?</strong> That's completely fine. Bring us the symptom — slow flow, funny taste, a system that's been ignored for a while — and we'll figure out the filters and membrane it needs.
    </div>

    <h2 id="filtration">Whole-Home Filtration</h2>
    <p>From sediment and iron to taste and odour, we can recommend and install filtration matched to what's actually in your water, and service what you already have.</p>

    <div class="case">
      <span class="tag">A typical job</span>
      <h3 style="margin-top:0">“Is a softener even going to help?”</h3>
      <p>A lake-area homeowner was frustrated with spotting and crusty faucets. We tested the water, explained what a softener would fix and what it wouldn't, and set them up with a right-sized <strong>Novo</strong> unit plus an RO tap for drinking water. No overselling — just the two pieces that solved the actual problem.</p>
    </div>
  </div>
  ${aside()}
</div></div></section>
${faqBlock('Water Treatment Questions', [
  {q:'Is Red Deer water hard?', a:'Central Alberta water is on the hard side, which is what causes spotting on dishes, scale on faucets and inside your water heater, and that filmy feeling. A properly sized softener addresses it and helps protect your equipment.'},
  {q:'Will a water softener fix my water?', a:'A softener handles hardness — scale, spotting and scaly fixtures. It won\'t fix taste or remove every contaminant, which is where reverse osmosis or filtration comes in. We test first and recommend only what your water actually needs.'},
  {q:'I don\'t know the brand of my RO system — can you still service it?', a:'Absolutely. Bring us the symptom — slow flow, odd taste, or a system that\'s been ignored — and we\'ll sort out the filter and membrane changes it needs, even without the brand.'},
  {q:'What water treatment brands do you work on?', a:'We install and service Novo, and we also work on WaterGroup equipment and systems built around Clack valves, plus reverse-osmosis and filtration systems of most makes.'},
])}
${ctaBand()}
`;

/* ============================================================
   GENERAL PLUMBING
   ============================================================ */
PAGES['/plumbing'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / <a href="#/services">Services</a> / General Plumbing</p>
      <h1>Residential Plumbing Repairs &amp; Fixture Replacement</h1>
      <p class="lead">The everyday plumbing that keeps a home running — handled with the same care and clear pricing as our bigger equipment work.</p>
    </div>
    <div><img class="otter-sm" src="assets/otter_lean.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap"><div class="content-grid">
  <div class="prose">
    <p class="lead" style="color:var(--ink)">We keep general plumbing visible because it's often how homeowners first meet us — and because the same approach applies: listen, explain, price it up front, and leave things clean.</p>
    <h2>What We Help With</h2>
    <ul>
      <li>Leaky or dripping faucets, valves and supply lines</li>
      <li>Toilet repairs and replacements</li>
      <li>Faucet, sink and fixture replacements</li>
      <li>Water line repairs and shut-off valve replacement</li>
      <li>Hose bibs, laundry connections and general repairs</li>
      <li>Diagnosing that one mysterious drip you keep hearing</li>
    </ul>
    <div class="callout">
      <strong>A quick note on scope.</strong> We focus on residential repairs and fixtures. For drain cleaning and sewer services, we're happy to point you toward the right help — it's simply not something we take on.
    </div>
    <div class="case">
      <span class="tag">A typical job</span>
      <h3 style="margin-top:0">A small leak, caught early</h3>
      <p>What a homeowner thought was condensation turned out to be a weeping shut-off valve under the sink. A quick fix, a dry cabinet, and a walk-through of where their main shut-off is — the kind of visit that saves a much bigger headache later.</p>
    </div>
  </div>
  ${aside()}
</div></div></section>
${ctaBand()}
`;

/* ============================================================
   GARAGE UNIT HEATERS
   ============================================================ */
PAGES['/garage-heaters'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / <a href="#/services">Services</a> / Garage Unit Heaters</p>
      <h1>Garage &amp; Shop Unit Heater Service</h1>
      <p class="lead">Keep the garage or shop comfortable through an Alberta winter. We install and service gas-fired unit heaters and can work on most common brands.</p>
    </div>
    <div><img class="otter-sm flip" src="assets/otter_thinker2.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap"><div class="content-grid">
  <div class="prose">
    <p class="lead" style="color:var(--ink)">A heated garage turns a cold slab into usable space all year. Whether you're adding a unit heater or keeping an existing one running, we can help.</p>
    <h2>Install &amp; Service</h2>
    <p><strong>We install and service Reznor unit heaters</strong>, and we also work on a range of other common garage and shop heaters.</p>
    <ul class="brandlist">
      <li class="first">Reznor</li><li>Modine Hot Dawg</li><li>Mr. Heater Big Maxx</li><li>HeatStar Big Boxx</li>
    </ul>
    <div class="callout">
      <strong>Bought your own unit?</strong> We've installed customer-supplied HeatStar units before. If you've already picked up a heater, give us a call and we can talk through installing it safely and correctly.
    </div>
    <p class="muted" style="font-size:.95rem">Looking for garage or shop heat specifically? That's us — just mention it when you reach out so we bring the right parts.</p>
  </div>
  ${aside()}
</div></div></section>
${ctaBand()}
`;

/* ============================================================
   FURNACE (kept simple, no brands, per Cody)
   ============================================================ */
PAGES['/furnace'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / <a href="#/services">Services</a> / Furnace Maintenance</p>
      <h1>Furnace Maintenance &amp; Troubleshooting</h1>
      <p class="lead">Annual maintenance, troubleshooting and general repairs to keep your furnace running safely and reliably through the heating season.</p>
    </div>
    <div><img class="otter-sm" src="assets/otter_thinker.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap"><div class="content-grid">
  <div class="prose">
    <p class="lead" style="color:var(--ink)">Your furnace works hardest on the coldest days — which is the worst time for it to quit. A little regular attention goes a long way.</p>
    <h2>How We Help</h2>
    <ul>
      <li><strong>Annual maintenance</strong> — a seasonal check to keep things running smoothly and catch small issues early.</li>
      <li><strong>Troubleshooting</strong> — not heating, short-cycling, odd noises or a furnace that won't stay lit.</li>
      <li><strong>General repairs</strong> — straightforward fixes to get you warm again.</li>
    </ul>
    <p>We keep our furnace work simple and focused on service: maintenance, troubleshooting and repairs. For anything beyond that, we'll give you a straight answer about the best next step.</p>
  </div>
  ${aside()}
</div></div></section>
${ctaBand()}
`;

/* ============================================================
   ABOUT / MEET THE TEAM
   ============================================================ */
PAGES['/about'] = () => `
<section class="page-hero">
  <span class="facet f3" style="opacity:.13"></span>
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / About</p>
      <h1>The people you'll actually meet</h1>
      <p class="lead">We started The Otter Guys to do home-service work the way we always wished it was done — unhurried, honest, and easy to have in your home.</p>
    </div>
    <div><img class="otter-sm flip" src="assets/otter_presenter.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap">
  <div class="reasons" style="align-items:start">
    <div>
      <p class="eyebrow">Our Story</p>
      <h2>Why we do the work</h2>
      <p>The Otter Guys is locally owned by Cody Grinder, who completed his entire apprenticeship right here in the Red Deer area and has built a decades-long understanding of what Central Alberta homes actually need. After years in the trade, he kept running into the same thing: homeowners who'd been rushed, talked down to, or left guessing about what they were paying for.</p>
      <p>Good work isn't just a tidy solder joint — it's the part where someone takes the time to explain what they found, lays out the options, and makes sure you know how to look after your own home. That's the whole idea behind The Otter Guys. We're a residential plumbing, heating and water-treatment team that treats a service call as a chance to leave you better informed, not just back up and running.</p>
      <p>Attention to detail, quality workmanship, and leaving a clean, tidy job are what we want to be known for — and it's what our customers tell us they notice. And yes, otters happen to be meticulous, curious, and completely at home in and around water. It fit.</p>
      <p class="footer-tagline" style="color:var(--purple);font-size:1.15rem">“No one knows water quite like an otter.”</p>
    </div>
    <div><img src="assets/otter_thinker.webp" alt="" style="max-height:360px;margin:0 auto"></div>
  </div>
</div></section>

<section class="section-tint"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Meet the Team</p><h2>Familiar faces at your door</h2>
  <p class="lead mx-auto center">Real team photos will go here as they're ready. For now, here's who you can expect to meet.</p></div>
  <div class="team-grid">
    <div class="member">
      <div class="photo"><div>${I.user}<div class="ph">Team photo to come</div></div></div>
      <h3>Cody Grinder</h3>
      <div class="role">Owner &amp; Lead Technician</div>
      <p>Completed his full apprenticeship in the Red Deer area and started The Otter Guys to do things properly. Happiest mid-explanation, making a boiler make sense.</p>
      <div class="likes"><b>Off the clock:</b> hockey, tinkering in the shop, and anything by the water.</div>
    </div>
    <div class="member">
      <div class="photo"><div>${I.user}<div class="ph">Team photo to come</div></div></div>
      <h3>Chantel</h3>
      <div class="role">Office &amp; Scheduling</div>
      <p>The voice you'll hear when you call, and the one who makes sure your visit is booked for the right time and the right kind of work.</p>
      <div class="likes"><b>Off the clock:</b> baking, and keeping the whole crew organized.</div>
    </div>
    <div class="member">
      <div class="photo"><div>${I.user}<div class="ph">Team photo to come</div></div></div>
      <h3>Your Technician</h3>
      <div class="role">Service Technician</div>
      <p>Whoever shows up will take their shoes off at the door, explain what they're doing, and give you time to ask questions.</p>
      <div class="likes"><b>Off the clock:</b> we'll fill these in as the team grows.</div>
    </div>
  </div>
  <p class="center muted" style="margin-top:22px;font-size:.9rem">Placeholder profiles — final names, photos and personal details to be confirmed with Cody.</p>
</div></section>
${ctaBand()}
`;

/* ============================================================
   SERVICE AREAS
   ============================================================ */
PAGES['/service-areas'] = () => `
<section class="page-hero">
  <div class="wrap"><div class="page-hero-grid">
    <div>
      <p class="crumb"><a href="#/">Home</a> / Service Areas</p>
      <h1>Serving Red Deer &amp; nearby communities</h1>
      <p class="lead">Red Deer is home base. We also serve the surrounding communities below — and if you're near the edge of our area, just reach out and we'll confirm your address.</p>
    </div>
    <div><img class="otter-sm flip" src="assets/otter_thinker2.webp" alt=""></div>
  </div></div>
</section>

<section><div class="wrap">
  <div class="area-grid">
    <div class="area primary"><h3>${I.pin} Red Deer</h3><p>Our primary market — and most of what we do.</p></div>
    <div class="area"><h3>Sylvan Lake</h3><p>Softeners, RO, water heaters &amp; heating.</p></div>
    <div class="area"><h3>Penhold</h3><p>Plumbing, water heaters &amp; heating service.</p></div>
    <div class="area"><h3>Blackfalds</h3><p>Boilers, in-floor heating &amp; plumbing.</p></div>
    <div class="area"><h3>Lacombe</h3><p>Water treatment, water heaters &amp; repairs.</p></div>
  </div>
  <div class="callout" style="margin-top:34px">
    <strong>Near the edge of our area?</strong> Service areas aren't always a neat circle on a map. If you're close to one of the communities above, <a href="#/contact">send us your address</a> and we'll confirm whether we can help before you book.
  </div>
</div></section>
${ctaBand()}
`;

/* ============================================================
   BLOG (teaser — existing blog to migrate)
   ============================================================ */
PAGES['/blog'] = () => `
<section class="page-hero">
  <div class="wrap">
    <p class="crumb"><a href="#/">Home</a> / Blog</p>
    <h1>Tips, How-Tos &amp; Straight Answers</h1>
    <p class="lead">Practical advice on looking after the equipment in your home. Existing posts will be brought over and tidied up here.</p>
  </div>
</section>
<section><div class="wrap">
  <div class="blog-grid">
    <article class="post"><div class="ph">${I.tank}</div><div class="body"><span class="tag">Water Heaters</span><h3>Tank vs. tankless: which is right for your home?</h3><p>The honest trade-offs on cost, space and hot-water habits — without the sales pitch.</p></div></article>
    <article class="post"><div class="ph">${I.drop}</div><div class="body"><span class="tag">Water Treatment</span><h3>Signs your Red Deer home could use a water softener</h3><p>Spotting, scale and crusty faucets — what hard water is actually doing.</p></div></article>
    <article class="post"><div class="ph">${I.radiator}</div><div class="body"><span class="tag">Heating</span><h3>Why one room never gets warm (and what we check)</h3><p>A quick tour of what causes cold zones in boiler and in-floor systems.</p></div></article>
  </div>
  <p class="center muted" style="margin-top:24px;font-size:.9rem">Placeholder articles — existing blog content to be migrated and reviewed, with useful URLs retained or redirected.</p>
</div></section>
${ctaBand()}
`;

/* ============================================================
   CONTACT / REQUEST SERVICE
   ============================================================ */
PAGES['/contact'] = () => `
<section class="page-hero">
  <span class="facet f3" style="opacity:.13"></span>
  <div class="wrap">
    <p class="crumb"><a href="#/">Home</a> / Request Service</p>
    <h1>Request Service</h1>
    <p class="lead">Tell us a bit about what you need and our office will follow up to confirm the type of visit, any applicable fee, and timing.</p>
  </div>
</section>

<section><div class="wrap"><div class="form-grid">
  <div class="form-card">
    <form onsubmit="return otterSubmit(event)">
      <div class="two-col">
        <div class="field"><label>Name <span class="req">*</span></label><input required type="text" placeholder="Your name"></div>
        <div class="field"><label>Phone <span class="req">*</span></label><input required type="tel" placeholder="403-000-0000"></div>
      </div>
      <div class="field"><label>Town or neighbourhood <span class="req">*</span></label>
        <select required>
          <option value="">Select…</option>
          <option>Red Deer</option><option>Sylvan Lake</option><option>Penhold</option>
          <option>Blackfalds</option><option>Lacombe</option><option>Nearby — please confirm</option>
        </select>
      </div>
      <div class="field"><label>What do you need help with? <span class="req">*</span></label>
        <textarea required placeholder="e.g. No hot water from our tank, or we'd like a quote on a water softener…"></textarea>
      </div>
      <div class="two-col">
        <div class="field"><label>Email <span class="muted" style="font-weight:600">(optional)</span></label><input type="email" placeholder="you@email.com"></div>
        <div class="field"><label>Photo of the issue <span class="muted" style="font-weight:600">(optional)</span></label>
          <input type="file" accept="image/*">
          <div class="hint">A photo of the equipment or its rating plate helps us prepare.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-lg" type="submit" style="width:100%;justify-content:center">Send Request ${I.arrow}</button>
      <p class="form-note">We'll confirm your full address when scheduling. Prefer to talk? Call <a href="tel:4038726378">403-872-6378</a>.</p>
      <!-- DEV NOTE: route this form into Housecall Pro for scheduling; use info@otterguys.ca for notifications / as fallback. Evaluate + mobile-test delivery before launch. -->
    </form>
  </div>

  <aside>
    <div class="aside-card" style="position:static">
      <div class="form-otter"><img src="assets/otter_thumbsup.webp" alt=""></div>
      <h4>Prefer to Call?</h4>
      <span class="phone">403-872-6378</span>
      <a href="tel:4038726378" class="btn btn-primary">${I.phone} Call Now</a>
      <a href="mailto:info@otterguys.ca" class="btn btn-ghost">Email the Office</a>
      <ul>
        <li>${I.check}<span>We confirm visit type, fee &amp; timing before we come</span></li>
        <li>${I.pin}<span>Red Deer, Sylvan Lake, Penhold, Blackfalds &amp; Lacombe</span></li>
        <li>${I.chat}<span>Not sure if it's something we do? Just ask.</span></li>
      </ul>
    </div>
  </aside>
</div></div></section>
`;

/* 404 fallback */
PAGES['404'] = () => `
<section class="page-hero"><div class="wrap">
  <h1>Page not found</h1>
  <p class="lead">Let's get you back on track.</p>
  <a href="#/" class="btn btn-primary">${I.home} Back home</a>
</div></section>`;
