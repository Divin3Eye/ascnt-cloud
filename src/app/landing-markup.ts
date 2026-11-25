// Landing page markup (server-rendered). Interactions live in components/LandingEffects.tsx.
// The product grid (components/HomeDrop.tsx) is rendered by React between these two halves.
export const HERO_HTML = `<div class="head-fade" aria-hidden="true"></div>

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
    <p class="hero-eyebrow">Drop 01 · Single Sakura</p>
    <h1 id="hero-title">The finishing touch.</h1>
    <p class="hero-sub">Glass cases, keychains and matched sets. <span class="nowrap">Original art, printed to order in India.</span></p>
    <div class="hero-cta">
      <a class="btn btn-lime" href="#drop">Shop the drop</a>
      <button class="btn btn-dark hero-phone" type="button" data-pick-phone>
        <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5.5" y="2.5" width="9" height="15" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8.2" cy="5.6" r="1" fill="currentColor"/></svg>
        <span data-phone-label>Pick your phone</span>
      </button>
    </div>
    <div class="chips">
      <span class="chip"><b>Case</b> ₹449</span>
      <span class="chip"><b>Set</b> ₹599</span>
      <span class="chip"><b>Shipping</b> Free</span>
      <span class="chip"><b>COD</b> available</span>
    </div>
  </div>
</section>
<div class="hero-seam" aria-hidden="true"></div>
`;

export const REST_HTML = `<!-- ============ STUDIO: dress the phone ============ -->
<section class="studio" id="studio" aria-labelledby="studio-title">
  <div class="sec-head">
    <div>
      <p class="kicker">The ASCNT studio</p>
      <h2 id="studio-title">Put the finishing touch on</h2>
    </div>
    <p>Pick a cover, hang its charm, then grab it and give it a swing. This is the set that lands at your door.</p>
  </div>

  <div class="studio-body">
    <div class="studio-stage" id="studioStage">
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

    <div class="studio-panel">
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

<!-- ============ SPIN THE DROP ============ -->
<section class="spin" id="spin" aria-labelledby="spin-title">
  <div class="spin-card">
    <div class="spin-light" aria-hidden="true"></div>
    <div class="grain" aria-hidden="true"></div>
    <div class="spin-head">
      <div>
        <p class="eyebrow">Drop 01 · 10 covers</p>
        <h2 id="spin-title">Spin the drop</h2>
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

<!-- ============ TRUST STRIP (replaces "made properly", "small print" and the review card) ============ -->
<section class="trust" aria-labelledby="trust-title">
  <h2 id="trust-title" class="sr-only">Before you buy</h2>
  <ul class="trust-list">
    <li><b>Free shipping</b><span>Anywhere in India, no minimum</span></li>
    <li><b>Cash on delivery</b><span>₹50 more per piece</span></li>
    <li><b>7-day replacement</b><span>If it arrives damaged or misprinted</span></li>
    <li><b>Printed to order</b><span>In India, for your exact model</span></li>
    <li><b>Toughened glass back</b><span>Glossy print, soft TPU edges</span></li>
    <li><b>Original art</b><span>Drawn in-house, no official characters</span></li>
  </ul>
  <p class="trust-reviews">No reviews yet, and we won’t make any up. Got your case? Send a photo to <a href="mailto:hello@ascnt.in">hello@ascnt.in</a>.</p>
</section>

<!-- ============ FAQ (short) ============ -->
<section class="faq" id="faq" aria-labelledby="faq-title">
  <h2 id="faq-title">Questions</h2>
  <div class="faq-list" id="faqList">
    <div class="qa"><button type="button" aria-expanded="false"><span>What is a matched set?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>A glass case and an acrylic keychain cut from the same art, shipped in one parcel. It’s ₹599 paid online or ₹649 on delivery. Bought separately they’d be ₹648.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Which phones do you make cases for?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>iPhone 11 through 16 Pro Max; Samsung Galaxy S23, S23 FE, S24, S24 Ultra, A35, A55 and M34; and OnePlus 11R, 12, 12R, Nord CE 3 and Nord CE 4. Pick yours once from the phone button at the top of the page.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Can I pay cash on delivery?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>Yes. COD costs ₹50 more per piece, so a case is ₹449 online or ₹499 on delivery. Paying online with UPI, a card or netbanking keeps the lower price.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>How long does delivery take?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>Every piece is printed to order. Orders usually leave the printer within 2–3 working days and arrive 2–5 days after that. Shipping is free across India.</p></div></div></div>
    <div class="qa"><button type="button" aria-expanded="false"><span>Are these official anime characters?</span><i aria-hidden="true"></i></button>
      <div class="qa-a"><div><p>No. Every design is original and drawn in-house: wind, ramen, neon alleys, moons. We never use named characters or studio logos.</p></div></div></div>
  </div>
  <p class="faq-more"><a href="/faq">All questions</a> · <a href="/shipping-returns">Shipping and returns</a></p>
</section>

<!-- ============ DROP LIST ============ -->
<section class="join" id="join" aria-labelledby="join-title">
  <div class="join-card">
    <div class="join-light" aria-hidden="true"></div>
    <div class="join-copy">
      <h2 id="join-title">Join the drop list</h2>
      <p>One email when a new drop lands. No spam, nothing else.</p>
    </div>
    <form class="join-form" id="joinForm">
      <label class="sr-only" for="joinEmail">Email address</label>
      <input id="joinEmail" type="email" placeholder="you@email.com" required>
      <button class="btn btn-lime" type="submit">Join</button>
    </form>
  </div>
</section>
`;
