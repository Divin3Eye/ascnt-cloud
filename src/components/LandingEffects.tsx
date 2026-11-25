'use client';

import { useEffect } from 'react';
import { ALL_PHONES, DESIGNS, isPhone, productHref } from '@/lib/catalog';
import { cart, savedPhone } from '@/lib/cart';
import { navigate, openCart, openFinder, toast } from '@/lib/ui';

/**
 * Brings the server-rendered landing page to life: reveals, the hero light, phone search,
 * the studio (cover picker + swinging charm), how-it-works steps, the 3D drop ring and the
 * finder demo. Everything is torn down again when the page unmounts.
 */
export default function LandingEffects() {
  useEffect(() => init(), []);
  return null;
}

type El = HTMLElement;
const $ = <T extends Element = El>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = El>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function init() {
  const ac = new AbortController();
  const signal = ac.signal;
  const on = <K extends keyof HTMLElementEventMap>(el: EventTarget | null, type: K | string, fn: (e: any) => void, opts: AddEventListenerOptions = {}) =>
    el?.addEventListener(type, fn as EventListener, { ...opts, signal });
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (fn: () => void, ms: number) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  const observers: IntersectionObserver[] = [];
  const observe = (cb: IntersectionObserverCallback, opts: IntersectionObserverInit, ...els: (Element | null)[]) => {
    const io = new IntersectionObserver(cb, opts); observers.push(io);
    els.forEach((el) => el && io.observe(el)); return io;
  };
  let alive = true;
  const raf = (fn: FrameRequestCallback) => requestAnimationFrame((t) => { if (alive) fn(t); });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- small helpers wired to the app ---------- */
  $$('[data-open-finder]').forEach((b) => on(b, 'click', (e: Event) => { e.preventDefault(); openFinder(); }));
  $$('[data-toast]').forEach((b) => on(b, 'click', () => toast(b.dataset.toast || '')));

  /* ---------- Split headlines + reveal on view ---------- */
  $$('[data-split]').forEach((el) => {
    if (el.dataset.ready) return;
    const text = el.textContent?.trim() ?? '';
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
    el.dataset.ready = '1';
  });
  const revealIO = observe((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }, ...$$('[data-reveal], [data-split]'));
  raf(() => $$('.hero [data-reveal], .hero [data-split]').forEach((el) => el.classList.add('in')));

  /* ---------- Sunlight shafts ---------- */
  const shafts = $('#shafts');
  if (shafts && !shafts.childElementCount) {
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    let html = '';
    for (let i = 0; i < 16; i++) {
      const x = -18 + (i * 136) / 16 + rnd(-3, 3);
      html += `<span class="shaft" style="--x:${x.toFixed(1)}%;--w:${rnd(2.5, 9).toFixed(1)}vw;--o:${rnd(0.2, 0.46).toFixed(2)};--b:${rnd(4, 14).toFixed(0)}px;--sk:${(-17 + rnd(-2.5, 2.5)).toFixed(1)}deg;--t:${rnd(7, 14).toFixed(1)}s;--dl:${(-rnd(0, 14)).toFixed(1)}s;--dx:${rnd(1.2, 3.6).toFixed(1)}vw"></span>`;
    }
    shafts.innerHTML = html;
  }

  /* ---------- Hero: lights-on sweep + parallax ---------- */
  const hero = $('.hero');
  const silLit = $('#silLit');
  if (hero && silLit) {
    let tx = 0, ty = 0, cx = 0, cy = 0, heroVisible = true, tStart: number | null = null;
    if (finePointer && !reduce) {
      on(hero, 'pointermove', (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
      });
      on(hero, 'pointerleave', () => { tx = 0; ty = 0; });
    }
    observe(([e]) => { heroVisible = e.isIntersecting; }, { threshold: 0 }, hero);
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tick = (now: number) => {
      if (tStart === null) tStart = now;
      const k = clamp((now - tStart - 1100) / 2000, 0, 1);
      silLit.style.setProperty('--torch', (ease(k) * 2400).toFixed(1) + 'px');
      if (heroVisible) {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        hero.style.setProperty('--px', cx.toFixed(4)); hero.style.setProperty('--py', cy.toFixed(4));
      }
      raf(tick);
    };
    if (!reduce) raf(tick); else silLit.style.setProperty('--torch', '2400px');
  }

  /* ---------- Hero: case / set toggle ---------- */
  const seg = $('.seg');
  const chips = $('#heroChips');
  if (seg && chips) {
    const CHIPS: Record<string, [string, string][]> = {
      case: [['Glass case', '₹449'], ['On delivery', '₹499'], ['Shipping', 'Free']],
      set: [['Case + keychain', '₹599'], ['You save', '₹49'], ['Shipping', 'Free']],
    };
    $$<HTMLButtonElement>('button', seg).forEach((b) => on(b, 'click', () => {
      const mode = b.dataset.mode!;
      if ((seg.dataset.mode || 'case') === mode) return;
      seg.dataset.mode = mode;
      $$('button', seg).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      chips.classList.add('swap');
      later(() => {
        chips.innerHTML = CHIPS[mode].map(([k, v]) => `<span class="chip"><b>${k}</b> ${v}</span>`).join('');
        raf(() => chips.classList.remove('swap'));
      }, 260);
    }));
  }

  /* ---------- Hero: phone search ---------- */
  const input = $<HTMLInputElement>('#heroInput');
  const list = $('#heroList');
  const form = $<HTMLFormElement>('#heroSearch');
  if (input && list && form) {
    let active = -1;
    let matches: { brand: string; name: string }[] = [];
    let typingOn = !reduce;
    const stopTyping = () => { typingOn = false; };
    const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');
    const match = (q: string) => (norm(q) ? ALL_PHONES.filter((p) => norm(p.brand + p.name).includes(norm(q))).slice(0, 6) : []);
    const renderList = () => {
      if (!input.value.trim()) { list.classList.remove('open'); input.setAttribute('aria-expanded', 'false'); return; }
      list.innerHTML = matches.length
        ? matches.map((p, i) => `<li role="option" id="hl-${i}" aria-selected="${i === active}" data-i="${i}"><span>${p.name}</span><small>${p.brand.toUpperCase()}</small></li>`).join('')
        : '<li class="none">No match yet. We make cases for iPhone, Galaxy and OnePlus.</li>';
      list.classList.add('open');
      input.setAttribute('aria-expanded', 'true');
      if (active >= 0) input.setAttribute('aria-activedescendant', 'hl-' + active); else input.removeAttribute('aria-activedescendant');
    };
    const mode = () => (seg?.dataset.mode === 'set' ? 'set' : 'case');
    const choose = (p: { name: string }) => {
      input.value = p.name; list.classList.remove('open'); input.setAttribute('aria-expanded', 'false');
      savedPhone.set(p.name);
      navigate(`/shop?phone=${encodeURIComponent(p.name)}${mode() === 'set' ? '&type=set' : '&type=case'}`);
    };
    on(input, 'input', () => { stopTyping(); matches = match(input.value); active = matches.length ? 0 : -1; renderList(); });
    on(input, 'keydown', (e: KeyboardEvent) => {
      if (!list.classList.contains('open')) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(matches.length, 1); renderList(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + matches.length) % Math.max(matches.length, 1); renderList(); }
      if (e.key === 'Escape') list.classList.remove('open');
    });
    on(list, 'pointerdown', (e: PointerEvent) => {
      const li = (e.target as El).closest<El>('li[data-i]');
      if (li) { e.preventDefault(); choose(matches[+li.dataset.i!]); }
    });
    on(input, 'blur', () => later(() => list.classList.remove('open'), 120));
    on(input, 'focus', () => { stopTyping(); input.placeholder = 'Search your phone model…'; });
    on(form, 'submit', (e: Event) => {
      e.preventDefault();
      if (active >= 0 && matches[active]) return choose(matches[active]);
      const m = match(input.value);
      if (m.length) return choose(m[0]);
      openFinder(input.value);
    });
    const samples = ['iPhone 15 Pro', 'Galaxy S24 Ultra', 'OnePlus 12', 'iPhone 13', 'Nord CE 4'];
    const typeLoop = (si = 0, ci = 0, del = false) => {
      if (!typingOn) return;
      const word = samples[si];
      input.placeholder = 'Search ' + word.slice(0, ci);
      let next: [number, number, boolean], wait: number;
      if (!del && ci < word.length) { next = [si, ci + 1, false]; wait = 70 + Math.random() * 60; }
      else if (!del) { next = [si, ci, true]; wait = 1500; }
      else if (ci > 0) { next = [si, ci - 1, true]; wait = 32; }
      else { next = [(si + 1) % samples.length, 0, false]; wait = 300; }
      later(() => typeLoop(...next), wait);
    };
    typeLoop();
  }

  /* ---------- Studio: pick a cover, hang its charm, swing it ---------- */
  const stage = $('#studioStage');
  if (stage) {
    const caseImg = $<HTMLImageElement>('#ssCase')!, charm = $('#ssCharm')!, kcImg = $<HTMLImageElement>('#ssKc')!;
    const covers = $('#spCovers')!, nameRow = $('.sp-name')!, nameEl = $('#spName')!, seriesEl = $('#spSeries')!;
    const charmBtn = $<HTMLButtonElement>('#spCharm')!, charmNote = $('#spCharmNote')!;
    const priceEl = $('#spPrice')!, wasEl = $('#spWas')!, subEl = $('#spSub')!, addBtn = $('#spAdd')!, hint = $('#ssHint')!;
    let cur = 0, charmOn = true, shownPrice = 599;

    covers.innerHTML = DESIGNS.map((d, i) => `<button type="button" class="sp-cover" role="radio" aria-checked="${i === 0}" aria-label="${d.name}${d.kcImg ? ', has a matching keychain' : ''}" style="--c:${d.tint}" data-i="${i}"><img src="${d.caseImg}" alt="">${d.kcImg ? '<span class="has-kc" aria-hidden="true"></span>' : ''}</button>`).join('');

    const tweenPrice = (to: number) => {
      const from = shownPrice; shownPrice = to;
      if (reduce) { priceEl.textContent = '₹' + to; return; }
      const t0 = performance.now();
      const step = (now: number) => {
        const k = clamp((now - t0) / 520, 0, 1);
        priceEl.textContent = '₹' + Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf(step);
      };
      raf(step);
    };
    const isSet = () => charmOn && !!DESIGNS[cur].kcImg;
    const renderTotal = () => {
      const set = isSet();
      tweenPrice(set ? 599 : 449);
      wasEl.classList.toggle('hide', !set);
      subEl.textContent = set ? 'Case + keychain · you save ₹49 · ₹649 on delivery' : 'Glass case · ₹499 on delivery';
      addBtn.textContent = set ? 'Add set to bag' : 'Add case to bag';
    };
    const flip = (img: HTMLImageElement, src: string, alt: string) => {
      if (reduce || !img.animate) { img.src = src; img.alt = alt; return; }
      img.animate([{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(88deg)', opacity: 0.4 }], { duration: 200, easing: 'cubic-bezier(0.55, 0, 0.75, 0)' }).onfinish = () => {
        img.src = src; img.alt = alt;
        img.animate([{ transform: 'rotateY(-88deg)', opacity: 0.4 }, { transform: 'rotateY(6deg)', opacity: 1, offset: 0.7 }, { transform: 'rotateY(0deg)', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      };
    };

    let th = 0, om = 0, dragging = false, lastTh = 0, lastT = 0, visible = false;
    const setTh = () => charm.style.setProperty('--th', th.toFixed(4) + 'rad');
    const showCharm = (show: boolean) => {
      charm.classList.toggle('off', !show);
      stage.classList.toggle('no-charm', !show);
      if (show) { th = 0.55; om = -1.5; }
    };
    const applyDesign = (i: number) => {
      const d = DESIGNS[i];
      cur = i;
      $$('.sp-cover', covers).forEach((b, k) => b.setAttribute('aria-checked', String(k === i)));
      stage.style.setProperty('--tint', d.tint);
      flip(caseImg, d.caseImg, d.name + ' glass case, render');
      nameRow.classList.remove('swap'); void nameRow.offsetWidth; nameRow.classList.add('swap');
      nameEl.textContent = d.name; seriesEl.textContent = d.series;
      if (d.kcImg) {
        charmBtn.disabled = false;
        charmNote.textContent = 'Same art, clear acrylic · +₹150 in a set';
        if (charmOn) {
          if (charm.classList.contains('off')) { kcImg.src = d.kcImg; showCharm(true); }
          else { flip(kcImg, d.kcImg, d.name + ' keychain, render'); om += 2.2; }
        }
        kcImg.alt = d.name + ' keychain, render';
      } else {
        charmBtn.disabled = true;
        charmNote.textContent = 'No matching charm for this design yet';
        showCharm(false);
      }
      charmBtn.setAttribute('aria-checked', String(isSet()));
      renderTotal();
    };
    on(covers, 'click', (e: MouseEvent) => {
      const b = (e.target as El).closest<El>('.sp-cover');
      if (b && +b.dataset.i! !== cur) applyDesign(+b.dataset.i!);
    });
    on(covers, 'keydown', (e: KeyboardEvent) => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      const n = (cur + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + DESIGNS.length) % DESIGNS.length;
      applyDesign(n); $$('.sp-cover', covers)[n].focus();
    });
    on(charmBtn, 'click', () => {
      if (!DESIGNS[cur].kcImg) return;
      charmOn = !charmOn;
      charmBtn.setAttribute('aria-checked', String(charmOn));
      if (charmOn) kcImg.src = DESIGNS[cur].kcImg!;
      showCharm(charmOn);
      renderTotal();
    });
    on(addBtn, 'click', () => {
      const d = DESIGNS[cur];
      const option = isSet() ? 'set' : 'case';
      const phone = savedPhone.get();
      if (isPhone(phone)) {
        cart.add({ slug: d.slug, option, phone });
        toast(`Added ${d.name} ${option === 'set' ? 'set' : 'case'} for ${phone}`);
        openCart();
      } else {
        toast('Pick your phone model, then add it to your bag');
        navigate(productHref(d.slug, option));
      }
    });

    let lastX: number | null = null;
    on(stage, 'pointermove', (e: PointerEvent) => {
      if (!finePointer || reduce) return;
      const r = stage.getBoundingClientRect();
      stage.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(2) + 'deg');
      stage.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - 0.5) * 9).toFixed(2) + 'deg');
      if (lastX !== null && !dragging) om += -(e.clientX - lastX) * 0.006;
      lastX = e.clientX;
    });
    on(stage, 'pointerleave', () => { stage.style.setProperty('--ry', '0deg'); stage.style.setProperty('--rx', '0deg'); lastX = null; });

    const pivot = () => {
      const sr = stage.getBoundingClientRect();
      const cs = getComputedStyle(charm);
      return { x: sr.left + parseFloat(cs.left), y: sr.top + parseFloat(cs.top) };
    };
    on(charm, 'pointerdown', (e: PointerEvent) => {
      dragging = true; charm.classList.add('dragging'); charm.setPointerCapture(e.pointerId);
      lastTh = th; lastT = performance.now(); hint.classList.add('gone');
    });
    on(charm, 'pointermove', (e: PointerEvent) => {
      if (!dragging) return;
      const pv = pivot();
      const now = performance.now();
      th = clamp(-Math.atan2(e.clientX - pv.x, Math.max(e.clientY - pv.y, 12)), -1.35, 1.35);
      om = (th - lastTh) / Math.max((now - lastT) / 1000, 0.008);
      lastTh = th; lastT = now;
      setTh();
    });
    const drop = () => { if (!dragging) return; dragging = false; charm.classList.remove('dragging'); om = clamp(om, -14, 14); };
    on(charm, 'pointerup', drop);
    on(charm, 'pointercancel', drop);

    observe(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 }, stage);
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.033); prev = now;
      if (visible && !dragging && !reduce) {
        const breeze = Math.sin(now / 1300) * 0.35 + Math.sin(now / 2100) * 0.2; // never quite still
        om += (-9 * Math.sin(th) - 1.15 * om + breeze) * dt;
        th += om * dt;
        setTh();
      }
      raf(tick);
    };
    raf(tick);
    renderTotal();
  }

  /* ---------- Card tilt ---------- */
  if (finePointer && !reduce) {
    $$('[data-tilt]').forEach((card) => {
      const imgs = $$('.pcard-art img', card);
      on(card, 'pointermove', (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        imgs.forEach((im) => im.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 18).toFixed(1) + 'deg'));
      });
      on(card, 'pointerleave', () => imgs.forEach((im) => im.style.setProperty('--ry', '0deg')));
    });
  }

  /* ---------- How it works: auto-advancing steps ---------- */
  const stepBtns = $$('.step');
  const views = $$('.view');
  const howBody = $('#how .how-body');
  if (stepBtns.length && howBody) {
    $$('.model-grid span').forEach((s, i) => s.style.setProperty('--i', String(i)));
    const STEP_MS = 5200;
    let stepI = 0, howVisible = false, stepTimer: ReturnType<typeof setTimeout> | undefined;
    const setStep = (i: number, user = false) => {
      stepI = i;
      stepBtns.forEach((b, j) => { b.classList.toggle('is-on', j === i); b.classList.remove('run'); b.style.setProperty('--dur', STEP_MS + 'ms'); });
      views.forEach((v, j) => v.classList.toggle('is-on', j === i));
      if (stepTimer) clearTimeout(stepTimer);
      if (reduce || !howVisible) return;
      void stepBtns[i].offsetWidth;
      stepBtns[i].classList.add('run');
      if (user) stepBtns[i].style.setProperty('--dur', STEP_MS + 2500 + 'ms');
      stepTimer = later(() => setStep((i + 1) % stepBtns.length), user ? STEP_MS + 2500 : STEP_MS);
    };
    stepBtns.forEach((b, i) => on(b, 'click', () => setStep(i, true)));
    observe(([e]) => {
      const was = howVisible;
      howVisible = e.isIntersecting;
      if (howVisible && !was) setStep(stepI);
      if (!howVisible) { if (stepTimer) clearTimeout(stepTimer); stepBtns.forEach((b) => b.classList.remove('run')); }
    }, { threshold: 0.35 }, howBody);
  }

  /* ---------- Spin the drop: 3D ring ---------- */
  const ring = $('#ring');
  const wrap = $('#ringWrap');
  if (ring && wrap) {
    const STEP = 360 / DESIGNS.length;
    ring.innerHTML = DESIGNS.map((d, i) => `<div class="ring-item" style="--ia:${i * STEP}deg"><img src="${d.caseImg}" alt="${d.name} case, render" draggable="false"></div>`).join('');
    const items = $$('.ring-item', ring);
    const nameBox = $('.spin-name');
    const viewLink = $<HTMLAnchorElement>('#spinAdd');
    let angle = 0, idx = 0, dragging = false, startX = 0, startA = 0, lastX = 0, vel = 0, lastT = 0;
    let spinVisible = false, pausedUntil = 0;
    const cur = () => DESIGNS[((idx % DESIGNS.length) + DESIGNS.length) % DESIGNS.length];
    const shade = (a: number) => items.forEach((it, i) => {
      const k = Math.abs(((i * STEP + a) % 360 + 540) % 360 - 180) / 180;
      const img = it.querySelector('img')!;
      img.style.filter = `saturate(${(1 - k * 0.5).toFixed(3)}) drop-shadow(0 26px 26px rgba(40,45,10,0.28))`;
      img.style.opacity = (1 - k * 0.72).toFixed(3);
    });
    const setInfo = () => {
      const d = cur();
      if (viewLink) viewLink.href = productHref(d.slug);
      nameBox?.classList.add('swap');
      later(() => { $('#spinTitle')!.textContent = d.name; $('#spinSeries')!.textContent = d.series; nameBox?.classList.remove('swap'); }, 220);
    };
    const goTo = (i: number, snap = true) => {
      idx = i; angle = -i * STEP;
      ring.classList.toggle('snap', snap);
      ring.style.setProperty('--a', angle + 'deg');
      shade(angle); setInfo();
    };
    const pauseAuto = () => { pausedUntil = performance.now() + 7000; };
    on($('#spinNext'), 'click', () => { goTo(idx + 1); pauseAuto(); });
    on($('#spinPrev'), 'click', () => { goTo(idx - 1); pauseAuto(); });
    on(wrap, 'pointerdown', (e: PointerEvent) => {
      dragging = true; startX = lastX = e.clientX; startA = angle; vel = 0; lastT = performance.now();
      wrap.classList.add('dragging'); ring.classList.remove('snap'); wrap.setPointerCapture(e.pointerId); pauseAuto();
    });
    on(wrap, 'pointermove', (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      vel = (e.clientX - lastX) / Math.max(now - lastT, 1); lastX = e.clientX; lastT = now;
      angle = startA + (e.clientX - startX) * 0.32;
      ring.style.setProperty('--a', angle + 'deg'); shade(angle);
    });
    const endDrag = () => { if (!dragging) return; dragging = false; wrap.classList.remove('dragging'); goTo(Math.round(-(angle + vel * 140) / STEP)); };
    on(wrap, 'pointerup', endDrag);
    on(wrap, 'pointercancel', endDrag);
    on(wrap, 'keydown', (e: KeyboardEvent) => { if (e.key === 'ArrowRight') goTo(idx + 1); if (e.key === 'ArrowLeft') goTo(idx - 1); });
    on(wrap, 'pointerenter', pauseAuto);
    wrap.tabIndex = 0;
    observe(([e]) => { spinVisible = e.isIntersecting; }, { threshold: 0.4 }, wrap);
    const autoLoop = () => later(() => {
      if (spinVisible && !dragging && performance.now() > pausedUntil && !reduce) goTo(idx + 1);
      autoLoop();
    }, 3200);
    goTo(0, false);
    autoLoop();
  }

  /* ---------- Finder demo (typing palette) ---------- */
  const pdType = $('#pdType');
  const pdList = $('#pdList');
  const demo = $('#paletteDemo');
  if (pdType && pdList && demo) {
    const A = '/assets/';
    const script = [
      { q: 'galaxy s24', res: [['Galaxy S24', 'Samsung', 'case-chrome-star-v3.svg'], ['Galaxy S24 Ultra', 'Samsung', 'case-katana-v3.svg']] },
      { q: 'iphone 15 pro', res: [['iPhone 15 Pro', 'Apple', 'case-moon-cat-v3.svg'], ['iPhone 15 Pro Max', 'Apple', 'case-sakura-v3.svg']] },
      { q: 'nord ce', res: [['OnePlus Nord CE 3', 'OnePlus', 'case-logged-off-v3.svg'], ['OnePlus Nord CE 4', 'OnePlus', 'case-pixel-heart-v3.svg']] },
    ];
    let demoOn = false, run = 0;
    const wait = (ms: number) => new Promise<void>((r) => later(r, ms));
    const runDemo = async (myRun: number) => {
      let k = 0;
      while (alive && demoOn && myRun === run) {
        const s = script[k % script.length];
        pdList.innerHTML = ''; pdType.textContent = '';
        for (let i = 1; i <= s.q.length; i++) {
          if (!alive || !demoOn || myRun !== run) return;
          pdType.textContent = s.q.slice(0, i);
          await wait(75 + Math.random() * 70);
        }
        await wait(220);
        pdList.innerHTML = s.res.map(([n, b, img]) => `<li><span class="thumb"><img src="${A + img}" alt=""></span><span><b>${n}</b><small>${b} · ${DESIGNS.length} designs · from ₹449</small></span><span class="go">Open</span></li>`).join('')
          + `<li><span class="thumb"><img src="${A}kc-moon-cat-v3.svg" alt=""></span><span><b>Keychains</b><small>Fit every phone · ₹199</small></span><span class="go">Open</span></li>`;
        const lis = $$('li', pdList);
        for (const li of lis) { await wait(70); li.classList.add('in'); }
        await wait(600); lis[0].classList.add('hl');
        await wait(900); lis[0].classList.remove('hl'); lis[1].classList.add('hl');
        await wait(1400);
        k++;
      }
    };
    if (reduce) pdType.textContent = 'galaxy s24';
    else observe(([e]) => {
      if (e.isIntersecting && !demoOn) { demoOn = true; run++; runDemo(run); }
      if (!e.isIntersecting) demoOn = false;
    }, { threshold: 0.3 }, demo);
  }

  /* ---------- FAQ ---------- */
  $$('.qa > button').forEach((b) => on(b, 'click', () => {
    const qa = b.parentElement!;
    const open = !qa.classList.contains('open');
    qa.classList.toggle('open', open);
    b.setAttribute('aria-expanded', String(open));
  }));

  /* ---------- Drop list (no email service connected yet) ---------- */
  on($('#joinForm'), 'submit', (e: Event) => {
    e.preventDefault();
    toast('The drop list isn’t connected yet, so nothing was saved.');
    (e.target as HTMLFormElement).reset();
  });

  /* ---------- Magnetic primary buttons ---------- */
  if (finePointer && !reduce) {
    $$('.btn-lime, .search-go').forEach((b) => {
      on(b, 'pointermove', (e: PointerEvent) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1)}px)`;
      });
      on(b, 'pointerleave', () => { b.style.transform = ''; });
    });
  }

  return () => {
    alive = false;
    ac.abort();
    timers.forEach(clearTimeout);
    observers.forEach((o) => o.disconnect());
  };
}
