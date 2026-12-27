/* Sufias Wholesale theme – vanilla JS, no dependencies. */
(() => {
  const S = window.Sufias || {};
  const W = S.wholesale || { tiers: [] };

  const money = (cents) => {
    const fmt = S.moneyFormat || 'Rs {{amount}}';
    const n = (cents / 100);
    const withDelim = (num, dec) => num.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return fmt.replace(/\{\{\s*(\w+)\s*\}\}/, (_, k) => {
      if (k === 'amount_no_decimals') return withDelim(Math.round(n), 0);
      if (k === 'amount_with_comma_separator') return n.toFixed(2).replace('.', ',');
      return withDelim(n, 2);
    }).replace(/<[^>]*>/g, '');
  };
  const t = (s, map) => (s || "").replace(/\[(\w+)\]/g, (_, k) => (map[k] ?? ""));

  const tiers = (W.tiers || []).filter((x) => x.label && x.qty > 0).sort((a, b) => a.qty - b.qty);
  const tierFor = (n) => { let cur = null; tiers.forEach((x) => { if (n >= x.qty) cur = x; }); return cur; };
  const nextTier = (n) => tiers.find((x) => x.qty > n) || null;

  /* Mobile nav */
  document.querySelectorAll('[data-nav-toggle]').forEach((btn) => btn.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    document.querySelectorAll('.header__toggle').forEach((b) => b.setAttribute('aria-expanded', String(open)));
  }));
  /* Close other dropdowns when one opens */
  document.querySelectorAll('.nav__dropdown').forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.nav__dropdown').forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* Gallery thumbs */
  const mainImg = document.querySelector('[data-gallery-main]') || document.querySelector('.gallery__main img');
  /* Phones get a photo that fits the screen instead of the full 1600px file */
  const fitPhoto = (src) => {
    const need = (mainImg ? mainImg.clientWidth : window.innerWidth) * Math.min(window.devicePixelRatio || 1, 2);
    return src.replace(/([?&]width=)1600\b/, '$1' + (need <= 750 ? 750 : need <= 1000 ? 1000 : 1600));
  };
  document.querySelectorAll('[data-thumb]').forEach((b) => b.addEventListener('click', () => {
    if (!mainImg) return;
    /* Keep the first photo's shape so the page below never jumps */
    if (!mainImg.style.aspectRatio && mainImg.clientHeight) { mainImg.style.aspectRatio = mainImg.clientWidth + ' / ' + mainImg.clientHeight; mainImg.style.objectFit = 'contain'; }
    mainImg.removeAttribute('srcset');
    mainImg.src = fitPhoto(b.dataset.thumb);
    document.querySelectorAll('[data-thumb]').forEach((x) => x.removeAttribute('aria-current'));
    b.setAttribute('aria-current', 'true');
    const cnt = document.querySelector('[data-gallery-count]');
    const all = [...document.querySelectorAll('[data-thumb]')];
    if (cnt) cnt.textContent = (all.indexOf(b) + 1) + ' / ' + all.length;
  }));

  /* Gallery slider: arrows, swipe, keyboard */
  const galleryMain = document.querySelector('.gallery__main');
  if (galleryMain && mainImg) {
    const thumbs = () => [...document.querySelectorAll('[data-thumb]')];
    const go = (step) => {
      const t = thumbs(); if (t.length < 2) return;
      let i = t.findIndex((x) => x.hasAttribute('aria-current'));
      if (i < 0) i = 0;
      const n = t[(i + step + t.length) % t.length];
      n.click();
      /* Scroll only the thumbnail row, never the page */
      const row = n.closest('.gallery__thumbs');
      if (row) row.scrollLeft += n.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - n.offsetWidth) / 2;
    };
    const prev = galleryMain.querySelector('[data-gallery-prev]');
    const next = galleryMain.querySelector('[data-gallery-next]');
    if (prev) prev.addEventListener('click', () => go(-1));
    if (next) next.addEventListener('click', () => go(1));
    let sx = null, sy = 0;
    galleryMain.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    galleryMain.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      if (e.target.closest('input, textarea, select, [role="tab"]')) return;
      go(e.key === 'ArrowRight' ? 1 : -1);
    });

    /* Auto-slide: waits 10 s after the buyer touches the photos or picks a colour */
    const secs = parseFloat(galleryMain.dataset.autoplay) || 0;
    const count = galleryMain.querySelector('[data-gallery-count]');
    if (secs > 0 && thumbs().length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let timer = null, seen = !('IntersectionObserver' in window), hover = false, auto = false, turn = 0;
      const wait = (ms) => { clearTimeout(timer); turn++; timer = setTimeout(tick, ms); };
      const tick = () => {
        if (hover || !seen || document.hidden || galleryMain.querySelector(':focus-visible')) return wait(1000);
        const t = thumbs(), mine = ++turn;
        const n = t[(Math.max(0, t.findIndex((x) => x.hasAttribute('aria-current'))) + 1) % t.length];
        const pre = new Image();
        const done = (ok) => {
          if (mine !== turn) return;
          if (ok && !hover && seen) {
            auto = true; if (count) count.setAttribute('aria-live', 'off');
            go(1);
            auto = false;
            if (mainImg.animate) mainImg.animate([{ transform: 'translateX(6%)', opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: 450, easing: 'ease-out' });
          }
          wait(secs * 1000);
        };
        pre.onload = () => done(true); pre.onerror = () => done(false);
        pre.src = fitPhoto(n.dataset.thumb);
      };
      const hold = () => { if (auto) return; if (count) count.setAttribute('aria-live', 'polite'); wait(10000); };
      const box = galleryMain.closest('.product__gallery') || galleryMain;
      thumbs().forEach((b) => b.addEventListener('click', hold));
      box.addEventListener('touchstart', hold, { passive: true });
      box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
      box.addEventListener('pointerleave', () => { hover = false; });
      if (!seen) new IntersectionObserver((en) => { seen = en[0].isIntersecting; }, { threshold: .3 }).observe(galleryMain);
      if (document.readyState === 'complete') wait(secs * 1000); else window.addEventListener('load', () => wait(secs * 1000));
    }
  }

  const updateCartCount = (count) => document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = count; });

  /* Added to cart: the suit photo flies to the cart icon, then a small box shows pieces, total and delivery charge */
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const deliveryCharge = (grams) => {
    const slab = (S.postexSlabs || '').split(',').map((x) => x.split(':').map(Number)).find(([limit]) => limit === 0 || grams < limit);
    return slab ? slab[1] * 100 : null;
  };
  let toastTimer;
  /* A package is one cart line; its SKU (PKG-12) says how many suits are in it */
  const packOf = (item) => Number((/^PKG-(\d+)$/.exec(item.sku || '') || [])[1]) || 0;
  const piecesIn = (cart) => cart.items.reduce((a, x) => a + x.quantity * (packOf(x) || 1), 0);
  const looseIn = (cart) => cart.items.reduce((a, x) => a + (packOf(x) ? 0 : x.quantity), 0);
  const showToast = (cart, added, src) => {
    document.querySelector('.cart-toast')?.remove();
    const box = document.createElement('div');
    box.className = 'cart-toast'; box.setAttribute('role', 'status');
    const line = (cls, text) => { const p = document.createElement('p'); p.className = cls; p.textContent = text; return p; };
    const body = document.createElement('div');
    body.append(line('cart-toast__title', t(S.strings.toastAdded, { n: added })), line('', t(S.strings.toastPieces, { n: piecesIn(cart), total: money(cart.total_price) })));
    const charge = deliveryCharge(cart.total_weight);
    if (charge !== null) body.append(line('', t(S.strings.toastDelivery, { charge: money(charge) })));
    if (W.enabled && looseIn(cart) > 0 && looseIn(cart) < W.moqOrder) body.append(line('cart-toast__moq', t(S.strings.moqLeft, { n: W.moqOrder - looseIn(cart) })));
    const link = document.createElement('a'); link.className = 'btn btn--small'; link.href = S.routes.cart; link.textContent = S.strings.toastView;
    body.append(link);
    const close = document.createElement('button'); close.type = 'button'; close.className = 'cart-toast__close'; close.setAttribute('aria-label', S.strings.close); close.textContent = '×';
    const hide = () => { box.classList.remove('is-open'); setTimeout(() => box.remove(), 300); };
    close.addEventListener('click', hide);
    if (src) { const img = document.createElement('img'); img.src = src; img.alt = ''; box.append(img); }
    box.append(body, close);
    document.body.append(box);
    box.getBoundingClientRect(); box.classList.add('is-open');
    const start = () => { clearTimeout(toastTimer); toastTimer = setTimeout(hide, 7000); };
    box.addEventListener('pointerenter', () => clearTimeout(toastTimer));
    box.addEventListener('pointerleave', start);
    start();
  };
  const flyToCart = (from, added) => new Promise((done) => {
    const icon = document.querySelector('.header__cart');
    const a = from && from.getBoundingClientRect();
    if (!icon || !a || !a.width || calm.matches || !from.animate) { done(); return; }
    const b = icon.getBoundingClientRect();
    const w = Math.min(a.width, 130); const h = w * 1.3;
    const x = Math.min(Math.max(a.left + (a.width - w) / 2, 8), window.innerWidth - w - 8);
    const y = Math.min(Math.max(a.top + (a.height - h) / 2, 70), window.innerHeight - h - 20);
    const el = document.createElement('div'); el.className = 'cart-fly'; el.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img'); img.src = from.currentSrc || from.src; img.alt = '';
    const n = document.createElement('span'); n.textContent = '+' + added;
    el.append(img, n); el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    document.body.append(el);
    const dx = b.left + b.width / 2 - (x + w / 2); const dy = b.top + b.height / 2 - (y + h / 2);
    let ended = false;
    const end = () => {
      if (ended) return; ended = true; el.remove();
      icon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 450 });
      done();
    };
    el.animate([
      { transform: 'scale(.6)', opacity: 0 },
      { transform: 'scale(1)', opacity: 1, offset: .22 },
      { transform: `translate(${dx * .45}px,${dy * .75 - 30}px) scale(.6)`, opacity: 1, offset: .65 },
      { transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: .5 }
    ], { duration: 900, easing: 'ease-in-out' }).onfinish = end;
    setTimeout(end, 1200);
  });
  const cartAdded = (cart, added, from) => {
    const src = from ? from.currentSrc || from.src : '';
    flyToCart(from, added).then(() => { updateCartCount(cart.item_count); showToast(cart, added, src); });
  };

  /* Order grid + quick order (shared logic) */
  const initGrid = (form) => {
    const inputs = [...form.querySelectorAll('input[data-variant-id]')];
    const piecesEl = form.querySelector('[data-grid-pieces]');
    const totalEl = form.querySelector('[data-grid-total]');
    const msgEl = form.querySelector('[data-grid-msg]');
    const submit = form.querySelector('[data-grid-submit]');
    const wa = form.querySelector('[data-grid-wa]');

    const read = () => inputs.map((i) => ({ id: Number(i.dataset.variantId), qty: Math.max(0, parseInt(i.value, 10) || 0), price: Number(i.dataset.price), title: i.dataset.title })).filter((x) => x.qty > 0);

    const refresh = () => {
      const items = read();
      const pieces = items.reduce((a, x) => a + x.qty, 0);
      const total = items.reduce((a, x) => a + x.qty * x.price, 0);
      if (piecesEl) piecesEl.textContent = pieces;
      if (totalEl) totalEl.textContent = money(total);
      if (submit) submit.disabled = pieces === 0;
      if (wa) wa.disabled = pieces === 0;
      if (form.pkg) { form.pkg.refresh(pieces); return; }
      if (msgEl && W.enabled) {
        const nt = nextTier(pieces);
        msgEl.textContent = pieces === 0 ? '' : (nt ? t(S.strings.nextTier, { n: nt.qty - pieces, tier: nt.label, pct: nt.pct }) : t(S.strings.topTier, {}));
      }
    };

    form.addEventListener('click', (e) => {
      const step = e.target.closest('[data-step]');
      if (step) {
        const input = step.parentElement.querySelector('input');
        const max = input.max ? Number(input.max) : Infinity;
        input.value = Math.min(max, Math.max(0, (parseInt(input.value, 10) || 0) + Number(step.dataset.step)));
        refresh();
      }
      if (e.target.closest('[data-fill-set]')) {
        inputs.forEach((i) => { if (!i.disabled) i.value = (parseInt(i.value, 10) || 0) + 1; });
        refresh();
      }
    });
    form.addEventListener('input', refresh);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const items = read();
      if (!items.length) return;
      const tooFew = W.moqDesign > 1 && items.reduce((a, x) => a + x.qty, 0) < W.moqDesign && form.hasAttribute('data-order-grid');
      if (tooFew) { msgEl.textContent = t(S.strings.moqLeft, { n: W.moqDesign }); return; }
      submit.disabled = true;
      try {
        const res = await fetch(S.routes.cartAdd + '.js', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ items: form.pkg ? form.pkg.items(items) : items.map((x) => ({ id: x.id, quantity: x.qty })) })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.description || data.message || S.strings.error);
        const cart = await (await fetch(S.routes.cart + '.js')).json();
        const first = inputs.find((i) => Number(i.dataset.variantId) === items[0].id);
        const photo = first && (first.closest('tr').querySelector('img') || first.closest('tbody').querySelector('img'));
        cartAdded(cart, items.reduce((a, x) => a + x.qty, 0), photo || mainImg);
        if (!form.pkg) inputs.forEach((i) => { i.value = 0; });
        refresh();
        if (msgEl) {
          msgEl.innerHTML = '';
          const a = document.createElement('a');
          a.href = S.routes.cart; a.textContent = t(S.strings.added, { n: piecesIn(cart) });
          msgEl.appendChild(a);
        }
      } catch (err) {
        if (msgEl) msgEl.textContent = err.message || S.strings.error;
      } finally { if (form.pkg) submit.disabled = false; else submit.disabled = read().length === 0; }
    });

    if (wa) wa.addEventListener('click', () => {
      const items = read();
      const root = form.closest('[data-product]');
      const head = root ? root.dataset.productTitle + '\n' + root.dataset.productUrl + '\n' : '';
      const lines = items.map((x) => `- ${x.title} x ${x.qty}`).join('\n');
      const pieces = items.reduce((a, x) => a + x.qty, 0);
      const text = `Assalam o Alaikum, I want to order:\n${head}${lines}\nTotal: ${pieces} ${S.strings.pieces}${form.pkg ? '\n' + form.pkg.text(pieces) : ''}`;
      window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
    refresh();
  };
  document.querySelectorAll('[data-order-grid], [data-quick-order]').forEach(initGrid);


  /* Product: package buttons. "package" adds the package itself to the cart with the design and colours written on it,
     "cart" fills the order grid at the suit's own price, "wa" opens WhatsApp. */
  const packs = document.querySelector('[data-packs]');
  const packGrid = document.querySelector('[data-order-grid]');
  const startPacks = () => {
    const P = S.packs || {};
    const root = packs.closest('[data-product]');
    const $ = (sel) => packs.querySelector(sel);
    const btns = [...packs.querySelectorAll('[data-pack]')];
    const pick = $('[data-pack-pick]'); const sum = $('[data-pack-sum]'); const note = $('[data-pack-note]');
    const add = $('[data-pack-add]'); const wa = $('[data-pack-wa]'); const any = $('[data-pack-any]'); const anyQty = $('[data-any-qty]');
    const cells = [...packGrid.querySelectorAll('input[data-variant-id]')].filter((i) => !i.disabled);
    const submit = packGrid.querySelector('[data-grid-submit]');
    const gridMsg = packGrid.querySelector('[data-grid-msg]');
    const gridTotal = packGrid.querySelector('[data-grid-total]');
    const short = (cents) => money(cents).replace(/\.00$/, '');
    const count = () => cells.reduce((a, i) => a + (parseInt(i.value, 10) || 0), 0);
    const online = btns.some((b) => b.dataset.mode === 'package');
    const chipBox = $('[data-pack-colours]');
    let filling = false; let now = null; let picked = null;

    const line = (n, each, total) => t(n === 1 ? P.sumOne : P.sum, { n, each: short(each), total: short(total) });
    const changed = () => { filling = true; packGrid.dispatchEvent(new Event('input')); filling = false; };
    const setGrid = (want) => {
      let left = want; let moved = true;
      cells.forEach((i) => { i.value = 0; });
      while (left > 0 && moved) {
        moved = false;
        cells.forEach((i) => {
          const max = i.max ? Number(i.max) : Infinity;
          if (left > 0 && Number(i.value) < max) { i.value = Number(i.value) + 1; left -= 1; moved = true; }
        });
      }
      changed();
    };
    /* Single suits: all pieces in the colour the buyer tapped. The list below still takes a mix. */
    const setOne = (want) => {
      const cell = picked || cells[0];
      cells.forEach((i) => { i.value = 0; });
      if (cell) cell.value = Math.min(want, cell.max ? Number(cell.max) : Infinity);
      changed();
    };
    const chips = online && chipBox && cells.length > 1 ? cells.map((cell) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'packs__chip';
      b.textContent = cell.dataset.title.replace(/ \/ Free Size|Free Size \/ /, '');
      b.addEventListener('click', () => {
        picked = cell; choose(now);
        showMedia(cell.closest('tr').querySelector('[data-show-media]')?.dataset.showMedia);
      });
      chipBox.append(b);
      return b;
    }) : [];
    const mark = (btn) => { now = btn; btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn))); };
    const sampleQty = () => Math.max(1, parseInt(anyQty.value, 10) || 1);

    if (online) {
      packGrid.classList.add('is-package');
      submit.textContent = P.add; add.textContent = P.add;
      packGrid.pkg = {
        refresh: (pieces) => {
          const free = now.hasAttribute('data-any');
          if (free && pieces > 0) anyQty.value = pieces;
          chips.forEach((b, i) => b.setAttribute('aria-pressed', String(Number(cells[i].value) > 0)));
          const want = free ? Math.max(1, pieces) : Number(now.dataset.pack); const each = Number(now.dataset.each); const label = now.dataset.label;
          const ok = pieces === want;
          submit.disabled = !ok; add.disabled = !ok;
          gridTotal.textContent = money(each * want);
          sum.textContent = line(want, each, each * want);
          gridMsg.textContent = ok ? t(P.ready, { label }) : t(pieces < want ? P.needMore : P.needLess, { label, n: Math.abs(want - pieces) });
          if (!ok && !filling) note.textContent = gridMsg.textContent;
          else if (ok) note.textContent = free ? P.noteOne : P.noteCart;
        },
        items: (rows) => {
          const free = now.hasAttribute('data-any');
          return [{
            id: Number(now.dataset.id), quantity: free ? rows.reduce((a, x) => a + x.qty, 0) : 1,
            properties: {
              Design: root.dataset.productTitle,
              Colours: rows.map((x) => `${x.title.replace(/ \/ Free Size|Free Size \/ /, '')} x ${x.qty}`).join(', '),
              _url: new URL(root.dataset.productUrl).pathname,
              _photo: mainImg ? (mainImg.currentSrc || mainImg.src).replace(/([?&]width=)\d+/, '$1160') : ''
            }
          }];
        },
        text: (pieces) => `${t(P.waPack, { label: now.dataset.label, n: pieces })}\n${t(P.waPrice, { each: short(Number(now.dataset.each)), total: short(Number(now.dataset.each) * pieces) })}`
      };
      packGrid.querySelectorAll('input[data-variant-id]').forEach((i) => { i.closest('tr').children[1].dataset.packPrice = ''; });
    }

    const choose = (b) => {
      const mode = b.dataset.mode; const free = b.hasAttribute('data-any');
      const want = free ? sampleQty() : Number(b.dataset.pack); const each = Number(b.dataset.each); const label = b.dataset.label;
      mark(b); pick.hidden = false; any.hidden = !free; wa.hidden = mode !== 'wa'; add.hidden = mode === 'wa';
      if (mode === 'wa') {
        sum.textContent = t(P.sumAsk, { label }); note.textContent = P.noteWa;
        const lines = [P.waText, root.dataset.productTitle, root.dataset.productUrl, t(P.waPack, { label, n: want })];
        wa.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
        return;
      }
      document.getElementById('tab-shown')?.click();
      if (chipBox) chipBox.hidden = !free || !chips.length;
      if (free) setOne(want); else setGrid(want);
      const have = count();
      if (mode === 'package') {
        packGrid.querySelectorAll('[data-pack-price]').forEach((td) => { td.textContent = short(each); });
        if (have < want) note.textContent = t(P.noteStock, { n: have });
        return;
      }
      let total = cells.reduce((a, i) => a + (Number(i.value) || 0) * Number(i.dataset.price), 0);
      if (b.dataset.pct && have >= want) total = Math.round(total * (100 - Number(b.dataset.pct)) / 100);
      sum.textContent = line(have, have >= want ? each : total / (have || 1), total);
      note.textContent = have < want ? t(P.noteShort, { n: have, want })
        : (b.dataset.pct ? t(P.notePlus, { n: b.dataset.from }) + ' ' : '') + P.noteCart;
    };
    btns.forEach((b) => b.addEventListener('click', () => choose(b)));
    any.addEventListener('click', (e) => {
      const step = e.target.closest('[data-any-step]');
      if (!step) return;
      anyQty.value = Math.max(1, sampleQty() + Number(step.dataset.anyStep));
      choose(now);
    });
    anyQty.addEventListener('input', () => choose(now));
    anyQty.addEventListener('blur', () => { anyQty.value = sampleQty(); });
    add.addEventListener('click', () => packGrid.requestSubmit());
    if (online) { choose(btns.find((b) => b.hasAttribute('data-any')) || btns[0]); return; }
    /* Suit's own price: quantities changed by hand, so the picked package no longer describes the order */
    const release = () => { if (!filling && !pick.hidden) { mark(null); pick.hidden = true; } };
    packGrid.addEventListener('input', release);
    packGrid.addEventListener('click', (e) => { if (e.target.closest('[data-step], [data-fill-set]')) release(); });
    packGrid.addEventListener('submit', release);
  };
  if (packs && packGrid) {
    /* Packages are for Pakistan. Visitors abroad keep the plain order grid (assets/sf-international.js). */
    if (!window.sfRegion || window.sfRegion.code === 'PK') startPacks();
    else document.addEventListener('sf:home', startPacks, { once: true });
  }

  /* Product: order-mode tabs */
  document.querySelectorAll('[data-tabs]').forEach((wrap) => {
    const tabs = [...wrap.querySelectorAll('[data-tab]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(n); n.focus();
      });
    });
    if (location.hash === '#customise') { const c = wrap.querySelector('#tab-custom'); if (c) select(c); }
  });

  /* Product: show colour photo */
  const showMedia = (src) => {
    if (!src || !mainImg) return;
    const t = [...document.querySelectorAll('[data-thumb]')].find((x) => x.dataset.thumb === src);
    if (t) { t.click(); return; }
    mainImg.removeAttribute('srcset'); mainImg.src = fitPhoto(src);
  };
  document.querySelectorAll('[data-show-media]').forEach((el) => el.addEventListener('click', () => showMedia(el.dataset.showMedia)));

  /* Product: customise form */
  document.querySelectorAll('[data-custom-form]').forEach((form) => {
    const q = (sel) => form.querySelector(sel);
    const qty = q('[data-custom-qty]');
    const moqFabric = Number(form.dataset.moqFabric) || 1;
    const moqStitch = Number(form.dataset.moqStitch) || 1;
    const msg = q('[data-custom-msg]');
    const state = () => {
      const base = form.querySelector('input[name="id"]:checked');
      const fabric = form.querySelector('input[name="properties[Fabric]"]:checked');
      const thread = form.querySelector('input[name="properties[Embroidery colour]"]:checked');
      const stitch = form.querySelector('input[name="properties[Stitching]"]:checked');
      const changes = [...form.querySelectorAll('[data-change]:checked')].map((c) => c.value);
      const machine = !!(fabric && fabric.dataset.machine) || !!(thread && thread.dataset.machine);
      return { base, fabric, thread, stitch, changes, machine, n: Math.max(1, parseInt(qty.value, 10) || 1) };
    };
    const refresh = () => {
      const s = state();
      const min = s.machine ? moqFabric : moqStitch;
      if (s.n < min) qty.value = s.n = min;
      qty.min = min;
      q('[data-custom-rule]').textContent = t(s.machine ? S.strings.ruleMachine : S.strings.ruleStitch, { n: min });
      const basePrice = Number(s.base.dataset.price);
      const fabFee = Number(s.fabric.dataset.fee) || 0;
      const stFee = Number(s.stitch.dataset.fee) || 0;
      q('[data-c-base]').textContent = money(basePrice);
      q('[data-c-fabric-row]').hidden = !fabFee; q('[data-c-fabric]').textContent = '+' + money(fabFee);
      q('[data-c-stitch-row]').hidden = !stFee; q('[data-c-stitch]').textContent = '+' + money(stFee);
      q('[data-c-qty]').textContent = s.n;
      q('[data-c-total]').textContent = money((basePrice + fabFee + stFee) * s.n);
      q('[data-changes-field]').value = s.changes.length ? s.changes.join(', ') : 'None';
      const mode = s.stitch.dataset.stitch || '';
      [['size', '[data-stitch-size]'], ['measure', '[data-stitch-measure]']].forEach(([m, sel]) => {
        const box = q(sel); const on = mode === m; box.hidden = !on;
        box.querySelectorAll('input,select').forEach((i) => { i.disabled = !on; });
      });
      if (s.base.dataset.media) showMedia(s.base.dataset.media);
    };
    form.addEventListener('change', refresh);
    form.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cstep]');
      if (b) { qty.value = Math.max(1, (parseInt(qty.value, 10) || 1) + Number(b.dataset.cstep)); refresh(); }
    });
    qty.addEventListener('input', () => {});
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      refresh();
      const s = state();
      const btn = q('[data-custom-submit]'); btn.disabled = true;
      try {
        const fd = new FormData(form);
        let res = await fetch(S.routes.cartAdd + '.js', { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
        let data = await res.json();
        if (!res.ok) throw new Error(data.description || data.message || S.strings.error);
        const fees = [];
        [s.fabric, s.stitch].forEach((r) => { if (r && r.dataset.feeId) fees.push({ id: Number(r.dataset.feeId), quantity: s.n, properties: { For: `${s.base.dataset.title} (${r.value})` } }); });
        if (fees.length) {
          res = await fetch(S.routes.cartAdd + '.js', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ items: fees }) });
          if (!res.ok) { data = await res.json(); throw new Error(data.description || S.strings.error); }
        }
        const cart = await (await fetch(S.routes.cart + '.js')).json();
        cartAdded(cart, s.n, mainImg);
        msg.innerHTML = ''; const a = document.createElement('a'); a.href = S.routes.cart; a.textContent = S.strings.customAdded; msg.appendChild(a);
      } catch (err) { msg.textContent = err.message || S.strings.error; } finally { btn.disabled = false; }
    });
    const wa = q('[data-custom-wa]');
    if (wa) wa.addEventListener('click', () => {
      refresh();
      const s = state();
      const root = form.closest('[data-product]');
      const lines = [
        `Assalam o Alaikum, I want this design customised:`,
        `${root.dataset.productTitle}`, root.dataset.productUrl,
        `Colour: ${s.base.dataset.title}`, `Fabric: ${s.fabric.value}`, `Embroidery: ${s.thread.value}`,
        `Changes: ${s.changes.join(', ') || 'None'}`
      ];
      const det = form.querySelector('[name="properties[Change details]"]').value.trim(); if (det) lines.push(`Details: ${det}`);
      lines.push(`Stitching: ${s.stitch.value}`);
      form.querySelectorAll('.stitch-extra:not([hidden]) input, .stitch-extra:not([hidden]) select').forEach((i) => { if (i.value) lines.push(`${i.name.slice(11, -1)}: ${i.value}`); });
      lines.push(`Quantity: ${s.n}`);
      window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    });
    refresh();
  });

  /* Product: sticky buy bar on mobile once the order box scrolls away */
  const sticky = document.querySelector('[data-sticky-buy]');
  const modes = document.querySelector('[data-tabs]');
  if (sticky && modes && 'IntersectionObserver' in window) {
    const so = new IntersectionObserver(([en]) => { sticky.hidden = en.isIntersecting || en.boundingClientRect.top > 0; });
    so.observe(modes);
  }

  /* Phones: hide the AI chat bubble (Microsoft Clarity) from the order box downwards.
     The large top margin keeps the box "in view" after it scrolls past, so the sticky buy bar stays clear too. */
  const orderAreas = [...document.querySelectorAll('.packs, [data-tabs], .quick-order')];
  if (orderAreas.length && 'IntersectionObserver' in window) {
    const inView = new Set();
    const ao = new IntersectionObserver((entries) => {
      entries.forEach((en) => inView[en.isIntersecting ? 'add' : 'delete'](en.target));
      document.body.classList.toggle('ordering', inView.size > 0);
    }, { rootMargin: '100000px 0px 0px 0px' });
    orderAreas.forEach((el) => ao.observe(el));
  }

  /* Collection: grid / quick-order view toggle, filters autosubmit */
  const facets = document.querySelector('[data-facets]');
  if (facets) {
    facets.addEventListener('change', (e) => { if (e.target.matches('input[type=checkbox], select[data-autosubmit]')) facets.submit(); });
    const gridView = document.querySelector('[data-view-grid]');
    const listView = document.querySelector('[data-view-list]');
    const setView = (v) => {
      if (!gridView || !listView) return;
      gridView.hidden = v === 'list'; listView.hidden = v !== 'list';
      facets.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
      try { localStorage.setItem('sufias-view', v); } catch (_) {}
    };
    facets.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
    try { if (localStorage.getItem('sufias-view') === 'list') setView('list'); } catch (_) {}
  }

  /* Cart: tier progress, MOQ lock, auto-update quantities */
  const tp = document.querySelector('[data-tier-progress]');
  if (tp && W.enabled) {
    const n = Number(tp.dataset.count);
    const cur = tierFor(n); const nt = nextTier(n);
    const label = tp.querySelector('[data-tier-label]'); const fill = tp.querySelector('[data-tier-fill]');
    const top = tiers.length ? tiers[tiers.length - 1].qty : 1;
    fill.style.width = Math.min(100, (n / top) * 100) + '%';
    label.textContent = (cur ? cur.label + ' tier. ' : '') + (nt ? t(S.strings.nextTier, { n: nt.qty - n, tier: nt.label, pct: nt.pct }) : t(S.strings.topTier, {}));
    const moqEl = document.querySelector('[data-cart-moq]');
    if (moqEl && n > 0 && n < W.moqOrder) moqEl.textContent = t(S.strings.moqLeft, { n: W.moqOrder - n });
  }
  const cartForm = document.getElementById('CartForm');
  if (cartForm) {
    let timer;
    /* A quantity typed just before Checkout is pressed must not slip under the minimum. */
    cartForm.addEventListener('submit', (e) => {
      const counted = [...cartForm.querySelectorAll('[data-counts]')].reduce((sum, i) => sum + Math.max(0, parseInt(i.value, 10) || 0), 0);
      if (e.submitter?.name === 'checkout' && W.enabled && W.blockCheckout && counted > 0 && counted < W.moqOrder) {
        e.preventDefault();
        const moqEl = document.querySelector('[data-cart-moq]');
        if (moqEl) moqEl.textContent = t(S.strings.moqLeft, { n: W.moqOrder - counted });
      }
    });
    cartForm.addEventListener('change', (e) => {
      if (!e.target.matches('[data-line-qty]')) {
        if (e.target.name && (e.target.name.startsWith('attributes') || e.target.name === 'note')) {
          const body = e.target.name === 'note' ? { note: e.target.value } : { attributes: { [e.target.name.slice(11, -1)]: e.target.value } };
          fetch(S.routes.cartUpdate + '.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        }
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(async () => {
        await fetch(S.routes.cartChange + '.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ line: Number(e.target.dataset.lineQty), quantity: Math.max(0, parseInt(e.target.value, 10) || 0) }) });
        window.location.reload();
      }, 500);
    });
  }

  /* Lazy product recommendations */
  const rec = document.querySelector('[data-recommendations]');
  if (rec && !rec.children.length) {
    const load = () => fetch(rec.dataset.url).then((r) => r.text()).then((html) => {
      const tmp = document.createElement('div'); tmp.innerHTML = html;
      const inner = tmp.querySelector('[data-recommendations]');
      if (inner && inner.innerHTML.trim()) { rec.innerHTML = inner.innerHTML; document.dispatchEvent(new Event('sufias:cards')); }
    }).catch(() => {});
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '400px' });
      io.observe(rec);
    } else load();
  }
})();

/* Product slider: snippets/product-slider.liquid */
(() => {
  const init = (root) => {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    const track = root.querySelector('[data-pslider-track]');
    const prev = root.querySelector('[data-pslider-prev]');
    const next = root.querySelector('[data-pslider-next]');
    const bar = root.querySelector('[data-pslider-bar]');
    const secs = parseFloat(root.dataset.autoplay) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => { const s = track.children[0]; if (!s) return track.clientWidth; const gap = parseFloat(getComputedStyle(track).columnGap) || 0; return s.getBoundingClientRect().width + gap; };
    const max = () => track.scrollWidth - track.clientWidth;
    const update = () => {
      const m = max();
      const fits = m <= 2;
      prev.hidden = next.hidden = fits; bar.parentNode.hidden = fits;
      const vis = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
      bar.style.width = (vis * 100) + '%';
      const pos = m > 0 ? track.scrollLeft / m : 0;
      bar.style.transform = 'translateX(' + (pos * (1 / vis - 1) * 100) + '%)';
    };
    const go = (dir) => {
      const m = max();
      if (dir > 0 && track.scrollLeft >= m - 4) track.scrollTo({ left: 0 });
      else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: m });
      else track.scrollBy({ left: dir * step() });
    };
    let timer = null, paused = false, seen = !('IntersectionObserver' in window);
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { stop(); if (secs > 0 && !reduce && !paused && seen) timer = setInterval(() => { if (!document.hidden) go(1); }, secs * 1000); };
    prev.addEventListener('click', () => { go(-1); start(); });
    next.addEventListener('click', () => { go(1); start(); });
    root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { paused = true; stop(); } });
    root.addEventListener('pointerleave', () => { paused = false; start(); });
    root.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { paused = true; stop(); } });
    root.addEventListener('focusout', () => { paused = false; start(); });
    track.addEventListener('touchstart', () => { paused = true; stop(); }, { passive: true });
    /* A swipe ends in touchcancel, not touchend, once the browser takes over the scroll */
    let resume = null;
    const release = () => { paused = false; clearTimeout(resume); resume = setTimeout(start, 3000); };
    track.addEventListener('touchend', release, { passive: true });
    track.addEventListener('touchcancel', release, { passive: true });
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    if (!seen) new IntersectionObserver((en) => { seen = en[0].isIntersecting; start(); }, { threshold: .2 }).observe(root);
    update(); start();
  };
  const all = () => document.querySelectorAll('[data-pslider]').forEach(init);
  all();
  document.addEventListener('sufias:cards', all);
  document.addEventListener('shopify:section:load', all);
})();

/* Product cards: photos slide by themselves while the card is on screen */
(() => {
  const saveData = navigator.connection && navigator.connection.saveData;
  if (saveData || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const onScreen = new Set();
  const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) onScreen.add(x.target); else onScreen.delete(x.target); }), { threshold: .5 });
  let total = 0;
  const init = () => document.querySelectorAll('.card__media[data-photos]').forEach((el) => {
    const base = el.querySelector('img');
    if (el.dataset.ready || !base) return;
    el.dataset.ready = '1';
    el._show = { urls: el.dataset.photos.split('|'), layers: [base], at: 0, turn: total++ % 4 };
    io.observe(el);
  });
  const slide = { duration: 600, easing: 'ease' };
  const next = (el) => {
    const s = el._show, to = (s.at + 1) % (s.urls.length + 1), out = s.layers[s.at];
    let photo = s.layers[to];
    if (!photo) {
      photo = s.layers[to] = new Image();
      photo.alt = ''; photo.className = 'card__photo'; photo.src = s.urls[to - 1];
      s.layers[to - 1].after(photo);
    }
    if (!photo.complete || !photo.naturalWidth) { /* still loading: slide as soon as it is ready */
      photo.onload = () => { if (s.at === to - 1 && onScreen.has(el)) next(el); };
      return;
    }
    s.at = to;
    photo.style.opacity = 1;
    if (!photo.animate) { out.style.opacity = 0; return; }
    photo.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], slide);
    out.animate([{ transform: 'none' }, { transform: 'translateX(-100%)' }], slide).onfinish = () => { if (s.layers[s.at] !== out) out.style.opacity = 0; };
  };
  const run = () => {
    let beat = 0;
    init();
    document.addEventListener('sufias:cards', init);
    setInterval(() => { beat++; if (!document.hidden) onScreen.forEach((el) => { if (el._show.turn === beat % 4) next(el); }); }, 900);
  };
  if (document.readyState === 'complete') run(); else window.addEventListener('load', run);
})();
