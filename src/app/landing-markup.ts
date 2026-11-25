// Landing page markup (server-rendered). Interactions live in components/LandingEffects.tsx.
export const LANDING_HTML = `<div class="head-fade" aria-hidden="true"></div>

<!-- ============ HERO ============ -->
<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero-light" aria-hidden="true">
    <div class="beam beam-a"></div>
    <div class="beam beam-b"></div>
    <div class="hot"></div>
  </div>

  <!-- Backlit product silhouettes (dark layer) -->
  <div class="sil sil-dark" aria-hidden="true">
    <div class="sil-case"><img src="/assets/case-sakura-v3.svg" alt=""></div>
    <div class="sil-kc"><img src="/assets/kc-sakura-v3.svg" alt=""></div>
  </div>
  <!-- Same shapes, lit: revealed by the cursor torch -->
  <div class="sil sil-lit" id="silLit" aria-hidden="true">
    <div class="sil-case"><img src="/assets/case-sakura-v3.svg" alt=""></div>
    <div class="sil-kc"><img src="/assets/kc-sakura-v3.svg" alt=""></div>
  </div>
  <!-- Underwater light: shafts are generated in app.js -->
  <div class="water" aria-hidden="true">
    <div class="shafts" id="shafts"></div>
  </div>
  <div class="grain" aria-hidden="true"></div>
  <div class="hero-floor" aria-hidden="true"></div>

  <div class="hero-content">
    <p class="hero-eyebrow" data-reveal>Drop 01 · Single Sakura</p>
    <h1 id="hero-title" class="split" data-split>The finishing touch.</h1>
    <p class="hero-sub" data-reveal style="--d: 0.35s">Glass cases, keychains and matched sets. <span class="nowrap">Original art, printed to order in India.</span></p>

    <div class="seg" role="tablist" aria-label="What are you shopping for" data-reveal style="--d: 0.45s">
      <span class="seg-thumb" aria-hidden="true"></span>
      <button role="tab" aria-selected="true" data-mode="case" type="button">Case</button>
      <button role="tab" aria-selected="false" data-mode="set" type="button">Matched set</button>
    </div>

    <form class="search" id="heroSearch" role="search" autocomplete="off" data-reveal style="--d: 0.52s">
      <svg class="search-ico" viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="5.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m13.4 13.4 3.6 3.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      <label class="sr-only" for="heroInput">Search your phone model</label>
      <input id="heroInput" type="text" placeholder="Search your phone model…" role="combobox" aria-expanded="false" aria-controls="heroList" aria-autocomplete="list">
      <button class="search-brands" type="button" data-open-finder>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12M6.5 10h7M9 14h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        All models
      </button>
      <button class="search-go" type="submit">Find</button>
      <ul class="search-list" id="heroList" role="listbox" aria-label="Matching phones"></ul>
    </form>

    <div class="chips" id="heroChips" data-reveal style="--d: 0.6s">
      <span class="chip"><b>Glass case</b> ₹449</span>
      <span class="chip"><b>On delivery</b> ₹499</span>
      <span class="chip"><b>Shipping</b> Free</span>
    </div>
  </div>

  <aside class="promo" data-reveal style="--d: 0.75s" aria-label="Coming soon">
    <div class="promo-art"><img src="/assets/earbud-cloud.svg" alt="Cloud earbud case, render"></div>
    <div class="promo-text">
      <p class="promo-kicker">Coming soon</p>
      <p class="promo-title">Earbud cases, cut to match</p>
      <p class="promo-desc">Pod-style cases with art and a charm. ₹349 online.</p>
    </div>
    <a class="btn btn-dark promo-btn" href="/shop/cloud-earbud-case">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Take a look
    </a>
  </aside>

</section>
<div class="hero-seam" aria-hidden="true"></div>



<!-- ============ BUILD AROUND YOUR PHONE ============ -->
<section class="build" id="build" aria-labelledby="build-title">
  <div class="panel build-panel">
    <div class="sec-head">
      <h2 id="build-title" class="split" data-split>Build around your phone</h2>
      <p data-reveal>Start with a glass case, add the keychain cut from the same art, and the whole look ships in one parcel.</p>
    </div>

    <article class="pcard pcard-wide" data-reveal data-tilt style="--c1: #C6D936; --c2: #2A300C">
      <div class="pcard-text">
        <p class="pcard-label"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="8" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="14.5" cy="12.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M14.5 9.9V7" stroke="currentColor" stroke-width="1.5"/></svg>Matched sets</p>
        <h3>Case and charm, as one</h3>
        <p>A glass case plus the acrylic keychain from the same art. The set is the whole point of ASCNT.</p>
        <p class="pcard-price"><span class="now">₹599</span><span class="was">₹648</span><span class="note">online · ₹649 on delivery</span></p>
        <a class="btn btn-lime" href="/shop?type=set">Shop sets</a>
      </div>
      <div class="pcard-art set-art">
        <img class="art-case" src="/assets/case-chrome-star-v3.svg" alt="Chrome Star case, render">
        <img class="art-kc" src="/assets/kc-chrome-star-v3.svg" alt="Chrome Star keychain, render">
      </div>
    </article>

    <div class="pcard-row">
      <article class="pcard" data-reveal data-tilt style="--c1: #3546FF; --c2: #0B0F3D; --d: 0s">
        <div class="pcard-text">
          <p class="pcard-label"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5.5" y="2.5" width="9" height="15" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>Glass cases</p>
          <h3>Art on toughened glass</h3>
          <p>Glossy print, soft TPU edges, made for your exact model.</p>
          <p class="pcard-price"><span class="now">₹449</span><span class="note">₹499 on delivery</span></p>
          <a class="btn btn-ghost" href="/shop?type=case">See cases</a>
        </div>
        <div class="pcard-art"><img src="/assets/case-ramen-v3.svg" alt="Ramen Steam case, render"></div>
      </article>
      <article class="pcard" data-reveal data-tilt style="--c1: #E0457B; --c2: #2E0A18; --d: 0.08s">
        <div class="pcard-text">
          <p class="pcard-label"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="5" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="5" y="8" width="10" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>Keychains</p>
          <h3>Clear acrylic, both sides</h3>
          <p>Double-sided print on a steel ring. Bag, keys or phone.</p>
          <p class="pcard-price"><span class="now">₹199</span><span class="note">₹249 on delivery</span></p>
          <a class="btn btn-ghost" href="/shop?type=keychain">See keychains</a>
        </div>
        <div class="pcard-art"><img class="kc" src="/assets/kc-sakura-v3.svg" alt="Sakura keychain, render"></div>
      </article>
      <article class="pcard" data-reveal data-tilt style="--c1: #8A5CFF; --c2: #160B33; --d: 0.16s">
        <div class="pcard-text">
          <p class="pcard-label"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="5" width="12" height="11" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 10h11" stroke="currentColor" stroke-width="1.5"/></svg>Earbud cases <span class="soon">Soon</span></p>
          <h3>The next piece of the set</h3>
          <p>Pod-style cases with a print and a charm. Not on sale yet.</p>
          <p class="pcard-price"><span class="now">₹349</span><span class="note">₹399 on delivery</span></p>
          <a class="btn btn-ghost" href="/shop/cloud-earbud-case">Take a look</a>
        </div>
        <div class="pcard-art"><img class="ear" src="/assets/earbud-cloud.svg" alt="Cloud earbud case, render"></div>
      </article>
    </div>
  </div>
</section>

<!-- ============ STUDIO: dress the phone ============ -->
<section class="studio" id="studio" aria-labelledby="studio-title">
  <div class="sec-head">
    <div>
      <p class="kicker" data-reveal>The ASCNT studio</p>
      <h2 id="studio-title" class="split" data-split>Put the finishing touch on</h2>
    </div>
    <p data-reveal>Pick a cover, hang its charm, then grab it and give it a swing. This is the set that lands at your door.</p>
  </div>

  <div class="studio-body">
    <div class="studio-stage" id="studioStage" data-reveal>
      <div class="ss-light" aria-hidden="true"></div>
      <div class="ss-rail" aria-hidden="true"><i></i><i></i></div>
      <div class="ss-case-wrap" id="ssCaseWrap">
        <img class="ss-case" id="ssCase" src="/assets/case-moon-cat-v3.svg" alt="Cat Under Moon glass case, render">
      </div>
      <div class="ss-plinth" aria-hidden="true"></div>
      <div class="ss-charm" id="ssCharm">
        <img id="ssKc" src="/assets/kc-moon-cat-v3.svg" alt="Cat Under Moon keychain, render" draggable="false">
      </div>
      <p class="ss-hint" id="ssHint"><span class="ss-dot"></span>Grab the charm and swing it</p>
      <p class="ss-note">Renders · real photos at launch</p>
    </div>

    <div class="studio-panel" data-reveal style="--d: 0.1s">
      <div class="sp-step">
        <p class="sp-label"><b>1</b>Pick your cover</p>
        <div class="sp-covers" id="spCovers" role="radiogroup" aria-label="Cover design"></div>
        <p class="sp-name"><span id="spName">Cat Under Moon</span><small id="spSeries">Quiet Anime</small></p>
      </div>
      <div class="sp-step">
        <p class="sp-label"><b>2</b>Add its charm</p>
        <button class="sp-toggle" id="spCharm" type="button" role="switch" aria-checked="true">
          <span class="track" aria-hidden="true"><span class="knob"></span></span>
          <span class="txt"><span>Matching keychain</span><small id="spCharmNote">Same art, clear acrylic · +₹150 in a set</small></span>
        </button>
      </div>
      <div class="sp-step sp-total">
        <p class="sp-label"><b>3</b>Your total</p>
        <p class="sp-price"><span id="spPrice">₹599</span><s id="spWas">₹648</s></p>
        <p class="sp-sub" id="spSub">Case + keychain · you save ₹49 · ₹649 on delivery</p>
        <button class="btn btn-lime" id="spAdd" type="button">Add set to bag</button>
      </div>
    </div>
  </div>
</section>

<!-- ============ HOW IT WORKS ============ -->
<section class="how" id="how" aria-labelledby="how-title">
  <div class="sec-head">
    <div>
      <p class="kicker" data-reveal><img src="/ascnt-logo-ink.png" alt="" class="kicker-logo" width="417" height="193"> How it works</p>
      <h2 id="how-title" class="split" data-split>Four taps to a finished look</h2>
    </div>
    <p data-reveal>No account needed. Pick your phone, match the art, pay how you like, and it’s printed for you.</p>
  </div>

  <div class="how-body">
    <ol class="steps" id="steps">
      <li><button type="button" class="step is-on" data-step="0">
        <span class="step-n">01</span><span class="step-t">Choose</span>
        <span class="step-d">Pick your phone model. iPhone, Samsung Galaxy and OnePlus.</span>
        <span class="step-bar"><i></i></span></button></li>
      <li><button type="button" class="step" data-step="1">
        <span class="step-n">02</span><span class="step-t">Match</span>
        <span class="step-d">Add the keychain cut from the same art and save ₹49.</span>
        <span class="step-bar"><i></i></span></button></li>
      <li><button type="button" class="step" data-step="2">
        <span class="step-n">03</span><span class="step-t">Pay</span>
        <span class="step-d">UPI, card or netbanking saves ₹50 a piece. Cash on delivery works too.</span>
        <span class="step-bar"><i></i></span></button></li>
      <li><button type="button" class="step" data-step="3">
        <span class="step-n">04</span><span class="step-t">Unbox</span>
        <span class="step-d">Printed to order in India, shipped free. Damaged or misprinted? Replaced within 7 days.</span>
        <span class="step-bar"><i></i></span></button></li>
    </ol>

    <div class="stage" id="stage" aria-live="polite">
      <div class="stage-glow" aria-hidden="true"></div>

      <div class="view view-0 is-on">
        <p class="view-label">Your phone</p>
        <div class="model-grid">
          <span>iPhone 13</span><span>iPhone 14</span><span class="pick">iPhone 15</span><span>iPhone 15 Pro</span>
          <span>iPhone 16</span><span>Galaxy S24</span><span>Galaxy A55</span><span>Galaxy M34</span>
          <span>OnePlus 12</span><span>OnePlus 12R</span><span>Nord CE 4</span><span>+ 14 more</span>
        </div>
      </div>

      <div class="view view-1">
        <div class="match">
          <img class="m-case" src="/assets/case-logged-off-v3.svg" alt="logged off case, render">
          <span class="m-plus" aria-hidden="true">+</span>
          <img class="m-kc" src="/assets/kc-logged-off-v3.svg" alt="logged off keychain, render">
        </div>
        <p class="match-total"><span>₹449 + ₹199</span><b>₹599</b><em>save ₹49</em></p>
      </div>

      <div class="view view-2">
        <div class="pay">
          <div class="pay-row on"><span class="radio"></span><span><b>Pay online</b><small>UPI · cards · netbanking</small></span><b class="amt">₹599</b></div>
          <div class="pay-row"><span class="radio"></span><span><b>Cash on delivery</b><small>₹50 more per piece</small></span><b class="amt">₹649</b></div>
          <p class="pay-save">You save <b>₹50</b> paying online</p>
        </div>
      </div>

      <div class="view view-3">
        <svg class="box" viewBox="0 0 240 200" aria-hidden="true">
          <defs>
            <linearGradient id="bxa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a28"/><stop offset="1" stop-color="#111110"/></linearGradient>
            <linearGradient id="bxb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a37"/><stop offset="1" stop-color="#1c1c1a"/></linearGradient>
          </defs>
          <g class="box-items">
            <image href="/assets/case-moon-cat-v3.svg" x="72" y="12" width="56" height="110" transform="rotate(-8 100 70)"/>
            <image href="/assets/kc-moon-cat-v3.svg" x="128" y="38" width="44" height="64" transform="rotate(10 150 70)"/>
          </g>
          <path d="M40 96h160v84a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8Z" fill="url(#bxa)"/>
          <path d="M40 96h160" stroke="#C6D936" stroke-width="2"/>
          <g class="lid-l"><path d="M40 96 18 120h80l22-24Z" fill="url(#bxb)"/></g>
          <g class="lid-r"><path d="M200 96l22 24h-80l-22-24Z" fill="url(#bxb)"/></g>
          <text x="120" y="160" text-anchor="middle" fill="#C6D936" font-family="Geist Mono, monospace" font-size="11" letter-spacing="2">ASCNT · DROP 01</text>
        </svg>
        <div class="promise">
          <span>Free shipping</span><span>Printed in India</span><span>7-day replacement</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ SPIN THE DROP ============ -->
<section class="spin" id="spin" aria-labelledby="spin-title">
  <div class="spin-card">
    <div class="spin-light" aria-hidden="true"></div>
    <div class="grain" aria-hidden="true"></div>
    <div class="spin-head">
      <div>
        <p class="eyebrow">Drop 01 · 10 covers</p>
        <h2 id="spin-title" class="split" data-split>Spin the drop</h2>
      </div>
      <div class="spin-ctrl">
        <button class="round-btn" type="button" id="spinPrev" aria-label="Previous design"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4.5 6.5 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button class="round-btn" type="button" id="spinNext" aria-label="Next design"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4.5 13.5 10 8 15.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div>
    </div>

    <div class="ring-wrap" id="ringWrap" aria-roledescription="carousel" aria-label="Drop 01 designs. Drag to spin.">
      <div class="ring" id="ring"></div>
      <div class="ring-floor" aria-hidden="true"></div>
    </div>

    <div class="spin-info" aria-live="polite">
      <div class="spin-name">
        <p class="spin-series" id="spinSeries">Quiet Anime</p>
        <p class="spin-title" id="spinTitle">Cat Under Moon</p>
      </div>
      <p class="spin-price"><span id="spinPrice">₹449</span><small>glass case · ₹499 on delivery</small></p>
      <a class="btn btn-lime" id="spinAdd" href="/shop/cat-under-moon">View design</a>
    </div>
    <p class="spin-hint" aria-hidden="true">Drag to spin · renders, real photos at launch</p>
    <p class="spin-all"><a href="/shop">See all of Drop 01</a></p>
  </div>
</section>

<!-- ============ FINDER ============ -->
<section class="finder" aria-labelledby="finder-title">
  <div class="finder-text">
    <h2 id="finder-title" class="split" data-split>Find your phone, instantly</h2>
    <p data-reveal>Type your model anywhere on the site and every case that fits shows up. Open it with <kbd>Ctrl</kbd> <kbd>K</kbd>, or <kbd>⌘</kbd> <kbd>K</kbd> on a Mac.</p>
    <button class="btn btn-lime" type="button" data-open-finder data-reveal>Try it now</button>
  </div>
  <div class="palette-demo" aria-hidden="true" id="paletteDemo" data-reveal>
    <div class="pd-top">
      <svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m13.4 13.4 3.6 3.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      <span class="pd-type" id="pdType"></span><span class="pd-caret"></span>
      <span class="pd-esc">esc</span>
    </div>
    <ul class="pd-list" id="pdList"></ul>
    <div class="pd-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span></div>
  </div>
</section>

<!-- ============ MADE PROPERLY ============ -->
<section class="made" aria-labelledby="made-title">
  <div class="panel made-panel">
    <div class="made-copy">
      <h2 id="made-title" class="split" data-split>Built like the art matters</h2>
      <p data-reveal>A case is worn every day. So the print sits under glass, the edges stay soft and the colour holds.</p>
    </div>
    <div class="made-grid">
      <div class="made-item" data-reveal style="--d: 0s">
        <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="11" y="4" width="18" height="32" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 10l4-3M15 16l9-7M15 22l11-9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <h3>Toughened glass back</h3>
        <p>The art is printed under a glass back, so it stays glossy and doesn’t yellow.</p>
      </div>
      <div class="made-item" data-reveal style="--d: 0.08s">
        <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="11" y="4" width="18" height="32" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="7" y="2" width="26" height="36" rx="7" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/></svg>
        <h3>Soft TPU edges</h3>
        <p>Flexible sides that grip your phone and take the knocks.</p>
      </div>
      <div class="made-item" data-reveal style="--d: 0.16s">
        <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 6v28M20 6a14 14 0 0 1 0 28" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="2"/></svg>
        <h3>Fade-resistant print</h3>
        <p>Glossy colour that holds up to daily pockets and bags.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============ SMALL PRINT ============ -->
<section class="print" aria-labelledby="print-title">
  <div class="sec-head">
    <h2 id="print-title" class="split" data-split>The small print, in big type</h2>
    <p data-reveal>Everything you’d want to know before you buy, said plainly.</p>
  </div>
  <div class="print-grid">
    <div class="tile" data-reveal style="--d: 0s"><p class="tile-big">Free</p><h3>Shipping across India</h3><p>On every order, no minimum.</p></div>
    <div class="tile tile-lime" data-reveal style="--d: 0.05s"><p class="tile-big">₹50</p><h3>Saved per piece online</h3><p>UPI, cards and netbanking all count.</p></div>
    <div class="tile" data-reveal style="--d: 0.1s"><p class="tile-big">COD</p><h3>Cash on delivery</h3><p>Available everywhere we ship, ₹50 more per piece.</p></div>
    <div class="tile" data-reveal style="--d: 0.15s"><p class="tile-big">7 days</p><h3>Replacement window</h3><p>If it arrives damaged or misprinted, we replace it.</p></div>
    <div class="tile" data-reveal style="--d: 0.2s"><p class="tile-big">To order</p><h3>Printed in India</h3><p>Each piece is made for your order and your model.</p></div>
    <div class="tile" data-reveal style="--d: 0.25s"><p class="tile-big">₹49</p><h3>Off every matched set</h3><p>₹599 for a case and keychain, instead of ₹648.</p></div>
  </div>
</section>

<!-- ============ HONEST REVIEWS ============ -->
<section class="honest" aria-labelledby="honest-title">
  <div class="honest-card" data-reveal>
    <p class="eyebrow">Reviews</p>
    <h2 id="honest-title">No reviews yet. We won’t make any up.</h2>
    <p>ASCNT is brand new. When real people have real cases in hand, their words and photos go here, unedited. Got yours? Send a photo to <a href="mailto:hello@ascnt.in">hello@ascnt.in</a>.</p>
    <div class="empty-frames" aria-hidden="true">
      <span>Your photo</span><span>Your photo</span><span>Your photo</span>
    </div>
  </div>
</section>

<!-- ============ FAQ ============ -->
<section class="faq" id="faq" aria-labelledby="faq-title">
  <h2 id="faq-title" class="split" data-split>Frequently asked questions</h2>
  <div class="faq-list" id="faqList">
    <div class="qa"><button type="button" aria-expanded="false"><span>What is a matched set?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>A glass case and an acrylic keychain cut from the same art, shipped in one parcel. It’s ₹599 paid online or ₹649 on delivery. Bought separately they’d be ₹648.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Which phones do you make cases for?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>iPhone 11 through 16 Pro Max; Samsung Galaxy S23, S23 FE, S24, S24 Ultra, A35, A55 and M34; and OnePlus 11R, 12, 12R, Nord CE 3 and Nord CE 4. Press Ctrl K to search.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Can I pay cash on delivery?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>Yes. COD costs ₹50 more per piece, so a case is ₹449 online or ₹499 on delivery. Paying online with UPI, a card or netbanking keeps the lower price.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Are these official anime characters?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>No. Every design is original and drawn in-house: wind, ramen, neon alleys, moons. We never use named characters or studio logos.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>What if my case arrives damaged?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>If anything arrives damaged or misprinted, tell us within 7 days and we’ll send a replacement.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Do you ship outside India?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>Not yet. ASCNT ships across India only for now, and shipping is free on every order.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>When are earbud cases coming?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>They’re next. They’ll be ₹349 online. Join the drop list below and you’ll hear first.</p></div></div></div>
  </div>
</section>

<!-- ============ DROP LIST ============ -->
<section class="join" id="join" aria-labelledby="join-title">
  <div class="join-card">
    <div class="join-light" aria-hidden="true"></div>
    <div class="join-copy">
      <h2 id="join-title" class="split" data-split>Join the drop list</h2>
      <p data-reveal>One email when a new drop lands. No spam, nothing else.</p>
    </div>
    <form class="join-form" id="joinForm" data-reveal>
      <label class="sr-only" for="joinEmail">Email address</label>
      <input id="joinEmail" type="email" placeholder="you@email.com" required>
      <button class="btn btn-lime" type="submit">Join</button>
    </form>
  </div>
</section>
`;
