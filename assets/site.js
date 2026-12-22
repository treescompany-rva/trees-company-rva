const PATHS = {"home": "/", "services": "/services/", "planting": "/services/tree-planting/", "pruning": "/services/tree-pruning/", "removal": "/services/tree-removal/", "wood-reuse": "/services/wood-reuse/", "storm": "/services/storm-cleanup/", "health": "/services/tree-health-care/", "risk": "/services/tree-risk-assessment/", "soil": "/services/soil-care/", "maintenance-plans": "/services/maintenance-plans/", "education": "/services/education/", "food-forest": "/food-forests/", "about": "/about/", "journal": "/journal/", "almanac": "/journal/richmond-almanac/sample-edition/", "project": "/projects/sample-project/", "quote": "/quote/", "thanks": "/thank-you/", "electric": "/why/electric-organic/", "giving-back": "/why/giving-back/", "regenerative-biomass": "/services/regeneration/", "payment-plans": "/why/payment-plans/", "neighbor-perks": "/why/our-neighbors/", "living-wages": "/why/living-wages/", "portfolio": "/portfolio/", "care-packages": "/services/seasonal-care-packages/", "invasives": "/services/invasive-species-removal/"};
(function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ph = (ratio, tag, text) => `<div class="ph ${ratio}"><span class="tag">${esc(tag)}</span>${esc(text)}</div>`;

  /* ---------- Content data (placeholders) ---------- */
  const diffs = [["i-bolt", "Electric &amp; organic", "Electric wherever possible, organic-first care.", "electric"], ["i-give", "Giving back", "2 trees for every 1, and 10% of profits to nonprofits.", "giving-back"], ["i-home", "Our neighbors", "Flexible budgets and a Church Hill neighbor discount.", "neighbor-perks"], ["i-hand", "Living wages", "A crew that’s paid and treated well.", "hiring"]];
  $$('[data-diff]').forEach(el => el.innerHTML = diffs.map(d =>
    `<a class="diff-item" href="${PATHS[d[3]]}"><span class="ico"><svg aria-hidden="true"><use href="#${d[0]}"/></svg></span><div><h3>${d[1]} <span class="arr" aria-hidden="true">→</span></h3><p class="muted">${d[2]}</p></div></a>`).join(''));

  const projects = [{"hood": "[Henrico]", "svc": "Pruning", "img": "hero-canopy-climber", "t": "[Project title, e.g. “Crown thinning a century-old oak”]", "pos": "50% 45%"}, {"hood": "[Church Hill]", "svc": "Food Forest", "img": "land-meadow", "t": "[Project title, e.g. “From lawn to food forest in one season”]", "pos": "50% 60%"}, {"hood": "[Chesterfield]", "svc": "Planting", "img": "project-sapling", "t": "[Project title, e.g. “Native trees for a new build”]", "pos": "50% 40%"}, {"hood": "[The Fan]", "svc": "Removal", "img": "project-stump", "t": "[Project title, e.g. “A tricky backyard removal, plus two new trees”]", "pos": "50% 60%"}, {"hood": "[Museum District]", "svc": "Tree Health", "img": "tree-care-crew", "t": "[Project title, e.g. “Nursing a stressed oak back to health”]", "pos": "45% 35%"}];
  const IMG = {"hero-canopy-climber": [1382, 1036], "tree-care-crew": [1400, 1050], "land-meadow": [1400, 1050], "project-stump": [1100, 825], "project-throwline": [1100, 825], "project-sapling": [1100, 825], "rooted-crew": [1400, 1050], "almanac-fall-canopy": [1100, 733], "plant-bidens": [1400, 933], "why-acorns": [1100, 733], "why-data": [1100, 733], "why-crew": [1100, 733], "hiring-rope": [1600, 610], "bark-texture": [1400, 933], "face-1": [400, 400], "face-2": [400, 400]};
  const pic = (n, ratio, alt) => `<img class="photo ${ratio}" src="/img/${n}.webp" alt="${esc(alt)}" width="${IMG[n][0]}" height="${IMG[n][1]}" loading="lazy">`;
  const projCard = (p, i) => `<a class="pf-tile pf-${i + 1}" href="${PATHS.project}"><img src="/img/${p.img}.webp" alt="" loading="lazy" style="object-position:${p.pos}"><span class="pf-num" aria-hidden="true">0${i + 1}</span><span class="pf-info"><span class="meta">${esc(p.hood)} · ${esc(p.svc)}</span><span class="pf-t">${esc(p.t)}</span><span class="pf-more">View project <span aria-hidden="true">→</span></span></span></a>`;
  $$('[data-portfolio]').forEach(g => { g.innerHTML = projects.map(projCard).join(''); });



  const team = [['Stefin Pasternak','Owner &amp; Designer','team-stefin','Stefin grew up in the Redwoods of Northern California. He holds a BA from UVA, a master’s from the High Tech High Graduate School of Education and a Permaculture Design Certificate from Oregon State University, with more than a decade of experience stewarding trees and ecosystems.'],['Joe Bock','ISA Certified Arborist® #MA6101-A','team-joe','Joe has been an ISA Certified Arborist since 2018, with 12 years of arboricultural experience overall. A deep love of the outdoors and trees means he finds real joy in the work. After years of hoarding logs salvaged from removals, milling and carving wood has become a bit of an obsession.</p><p class="muted" style="font-size:.92rem">When he’s not in the field or making art, Joe enjoys music, hiking, riding bikes, traveling and spending time with his two wonderful children. He’s lived in Richmond since his teen years, and he falls in love with Central Virginia all over again constantly.'],['Ben Krumwiede','Climber &amp; Team Lead','team-ben-k','Everyone calls him Krum. He splits his time between climbing, pruning and removals in the field and helping with sales and behind-the-scenes operations. Along with his experience in conventional tree work, he’s spent time on the city trail crew and works seasonally as a raft guide for Riverside Outfitters, which has given him a deep appreciation for Richmond’s outdoor spaces.</p><p class="muted" style="font-size:.92rem">When he’s not 100 feet up dangling from a tree branch, Krum enjoys rock climbing, obsessively listening to audiobooks and geeking out over movies. Most of his free time is spent in the parks and on the trails with his two huskies, Kodiak and Juneau.'],['Ben Eddy','Ground Crew &amp; Certified Pesticide Applicator','team-ben-e','Eddy works on our ground crew and is passionate about everything that grows. He’s working toward his plant certifications at J. Sargeant Reynolds Community College, and brings that knowledge to every yard we care for.']];
  if ($('[data-team]')) $('[data-team]').innerHTML = team.map(([n, r, img, bio]) =>
    `<div class="stack" style="gap:8px">${img ? `<img class="photo r45" src="/img/${img}.webp" alt="${esc(n)}" width="800" height="1000" loading="lazy">` : `<div class="ph r45"><span class="tag">Photo</span>Outdoor headshot of ${esc(n.split(' ')[0])} in gear, natural light, same framing for everyone</div>`}<h3 style="margin-top:6px">${esc(n)}</h3><p class="meta">${r}</p><p class="muted" style="font-size:.92rem">${bio || '[2–3 sentence bio: background and what they love about the work.]'}</p>${bio ? '' : '<p style="font-size:.88rem"><b>Favorite tree:</b> [optional]</p>'}</div>`).join('');

  /* ---------- Filters ---------- */
  function chipFilter(chipsEl, labels, onPick){
    let cur = labels[0];
    const draw = () => {
      chipsEl.innerHTML = labels.map(l => `<button type="button" class="chip" aria-pressed="${l===cur}">${esc(l)}</button>`).join('');
      $$('.chip', chipsEl).forEach((b,i) => b.addEventListener('click', () => { cur = labels[i]; draw(); onPick(cur); }));
    };
    draw(); onPick(cur);
  }
  const eds = [['[Month] in RVA','The James River and a railroad trestle on a bright day','alm-river-trestle'],['[Month] in RVA','A street maple in brilliant red fall color','alm-red-maple'],['[Month] in RVA','Looking up through a tall forest canopy in early fall','alm-canopy-up'],['[Month] in RVA','Golden beech leaves against a pale sky','alm-gold-beech'],['[Month] in RVA','A forested valley in full fall color','alm-valley'],['[Month] in RVA','Close-up of red maple leaves against blue sky','alm-red-leaves'],['[Month] in RVA','A woodland trail past a mossy boulder in fall','alm-forest-boulder'],['[Month] in RVA','Young beech trees in fall color along a paved trail','alm-beech-trail']];
  if ($('[data-jr-grid]')) $('[data-jr-grid]').innerHTML = eds.map(e => `<a class="card" href="${PATHS.almanac}"><img class="photo r43" src="/img/${e[2]}.webp" alt="${esc(e[1])}" width="900" height="675" loading="lazy"><div class="card-b"><p class="meta">The Richmond Almanac · [Month Year]</p><h3>${esc(e[0])}</h3></div></a>`).join('');

  /* ---------- Before / after ---------- */
  $$('[data-ba]').forEach(ba => {
    const r = $('input', ba);
    const set = () => ba.style.setProperty('--split', r.value + '%');
    r.addEventListener('input', set); set();
  });

  /* ---------- Menus ---------- */
  const ddBtns = $$('[data-dd]');
  const closeDD = except => ddBtns.forEach(b => { if (b !== except){ b.setAttribute('aria-expanded','false'); $('#'+b.getAttribute('aria-controls')).hidden = true; } });
  ddBtns.forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const open = b.getAttribute('aria-expanded') !== 'true';
    closeDD(b); b.setAttribute('aria-expanded', String(open)); $('#'+b.getAttribute('aria-controls')).hidden = !open;
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) closeDD(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape'){ closeDD(); setMenu(false); } });
  const mb = $('#menu-btn'), mn = $('#mnav');
  const setMenu = open => { mb.setAttribute('aria-expanded', String(open)); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); mn.hidden = !open; };
  mb.addEventListener('click', () => setMenu(mn.hidden));

  /* ---------- This page in the nav ---------- */
  const navKey = document.body.dataset.nav;
  $$('[data-nav]').forEach(a => a.dataset.nav === navKey ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  /* open an accordion if the address points into one */
  if (location.hash){ const t = document.getElementById(location.hash.slice(1)); const d = t && (t.closest('details') || (t.tagName === 'DETAILS' ? t : null)); if (d) d.open = true; }
  /* quote page: pre-select the service from ?service= */
  const want = new URLSearchParams(location.search).get('service');
  if (want && $('#q-svc')){ const o = [...$('#q-svc').options].find(o => o.value === want || o.text === want); if (o) $('#q-svc').value = o.value; }

  /* ---------- Forms ---------- */
  const CFG = window.SITE_CONFIG || {};
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const post = (url, data) => fetch(url, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } }).then(r => { if (!r.ok) throw new Error(r.status); return r; });
  $$('form.nl').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const em = $('input[type=email]', f), st = $('.status', f);
    if (!okEmail(em.value.trim())){ st.textContent = 'Enter an email address like you@example.com.'; em.focus(); return; }
    if (!CFG.newsletterEndpoint){ st.textContent = 'Signups open soon. Email ' + (CFG.email || 'us') + ' to be added.'; return; }
    const d = new FormData(); d.append('email', em.value.trim());
    st.textContent = 'Signing you up…';
    post(CFG.newsletterEndpoint, d).then(() => { st.textContent = 'You’re on the list. Watch for The Richmond Almanac.'; f.reset(); })
      .catch(() => { st.textContent = 'That didn’t go through. Please try again, or email ' + (CFG.email || 'us') + '.'; });
  }));
  $$('form[data-simple]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const st = $('.status', f);
    if (!CFG.formEndpoint){ st.textContent = 'Applications open soon. Email ' + (CFG.email || 'us') + ' in the meantime.'; return; }
    const d = new FormData(f); d.append('_subject', 'Job application from the website');
    st.textContent = 'Sending…';
    post(CFG.formEndpoint, d).then(() => { st.textContent = 'Application received. We’ll be in touch.'; f.reset(); })
      .catch(() => { st.textContent = 'That didn’t go through. Please email ' + (CFG.email || 'us') + '.'; });
  }));
  const qf = $('#quote-form');
  if (qf){
    $('#q-files').addEventListener('change', e => { const n = e.target.files.length; $('[data-files]').textContent = n ? `${n} photo${n===1?'':'s'} added` : 'Up to 5 images'; });
    qf.addEventListener('submit', e => {
      e.preventDefault();
      const need = [['q-name','your name'],['q-phone','a phone number'],['q-email','an email address'],['q-addr','the property address'],['q-svc','a service']];
      const miss = need.filter(([id]) => !$('#'+id).value.trim());
      const badEmail = $('#q-email').value.trim() && !okEmail($('#q-email').value.trim());
      need.forEach(([id]) => $('#'+id).removeAttribute('aria-invalid'));
      miss.forEach(([id]) => $('#'+id).setAttribute('aria-invalid','true'));
      if (miss.length || badEmail){
        $('[data-qerr]').textContent = miss.length ? `Please add ${miss.map(m=>m[1]).join(', ')}.` : 'Check the email address, e.g. you@example.com.';
        $('#' + (miss.length ? miss[0][0] : 'q-email')).focus();
        return;
      }
      if (!CFG.formEndpoint){ $('[data-qerr]').textContent = 'Online quotes open soon. Please call ' + (CFG.phone || 'us') + ' or email ' + (CFG.email || 'us') + '.'; return; }
      const d = new FormData(qf); d.append('_subject', 'Quote request: ' + $('#q-svc').value);
      const btn = $('button[type=submit]', qf); if (btn) btn.disabled = true;
      $('[data-qerr]').textContent = 'Sending…';
      post(CFG.formEndpoint, d).then(() => {
        try { sessionStorage.setItem('tc-name', $('#q-name').value.trim().split(' ')[0]); sessionStorage.setItem('tc-svc', $('#q-svc').value); } catch (err) {}
        location.href = '/thank-you/';
      }).catch(() => { if (btn) btn.disabled = false; $('[data-qerr]').textContent = 'That didn’t go through. Please call ' + (CFG.phone || 'us') + ' or email ' + (CFG.email || 'us') + '.'; });
    });
  }
  const th = $('[data-thanks]');
  if (th){ try { const n = sessionStorage.getItem('tc-name'), sv = sessionStorage.getItem('tc-svc'); if (n) th.textContent = `Thanks, ${n}. We’ll be in touch soon about ${sv || 'your project'}.`; } catch (err) {} }
})();

/* Testimonials slideshow */
(function(){
  document.querySelectorAll('[data-quotes]').forEach(root => {
  const track = root.querySelector('.q-track'), slides = [...root.querySelectorAll('.q-slide')], dots = [...root.querySelectorAll('.q-dot')];
  let i = 0, timer = 0, paused = false, visible = false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = n => { i = (n + slides.length) % slides.length; track.scrollTo({left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth'}); };
  const mark = () => dots.forEach((d, j) => j === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
  root.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { go(i + Number(b.dataset.q)); restart(); }));
  dots.forEach((d, j) => d.addEventListener('click', () => { go(j); restart(); }));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); go(i + (e.key === 'ArrowRight' ? 1 : -1)); restart(); } });
  let st = 0;
  track.addEventListener('scroll', () => { cancelAnimationFrame(st); st = requestAnimationFrame(() => { const n = Math.round(track.scrollLeft / track.clientWidth); if (n !== i){ i = n; } mark(); }); }, {passive: true});
  function restart(){ clearInterval(timer); if (!reduce && visible && !paused) timer = setInterval(() => go(i + 1), 6000); }
  ['mouseenter', 'focusin', 'touchstart'].forEach(ev => root.addEventListener(ev, () => { paused = true; restart(); }, {passive: true}));
  ['mouseleave', 'focusout'].forEach(ev => root.addEventListener(ev, () => { paused = false; restart(); }));
  new IntersectionObserver(es => { visible = es[0].isIntersecting; restart(); }).observe(root);
  addEventListener('resize', () => track.scrollTo({left: i * track.clientWidth}));
  });
})();

/* Parallax: the photo behind the testimonials drifts slower than the page */
(function(){
  const sec = document.querySelector('[data-parallax]'), img = sec && sec.querySelector('[data-parallax-img]');
  if (!img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let on = false, raf = 0;
  const tick = () => { raf = 0; const r = sec.getBoundingClientRect(), vh = innerHeight;
    const t = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
    img.style.transform = `translate3d(0, ${(Math.max(-1, Math.min(1, t)) * r.height * .14).toFixed(1)}px, 0)`; };
  const req = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
  new IntersectionObserver(es => { on = es[0].isIntersecting; req(); }).observe(sec);
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
})();

/* Hero video: pause on reduced motion, retry play if the browser blocked autoplay */
(function(){
  const v = document.querySelector('[data-hero-video]');
  if (!v) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches){ v.removeAttribute('autoplay'); v.pause(); return; }
  v.muted = true;
  const p = v.play(); if (p && p.catch) p.catch(() => {});
})();

(function(){
  /* Header videos: the still frame shows first; the clip starts after the page has loaded,
     at phone size on small screens, and never on slow connections, data saver or reduced motion. */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const c = navigator.connection || {};
  const slow = c.saveData || /(^|-)2g|3g/.test(c.effectiveType || '');
  if (reduce || slow) return;
  let ready = false;
  const start = () => { if (!ready) return; document.querySelectorAll('video[data-src]').forEach(v => {
    if (v.dataset.loaded || v.closest('[hidden]')) return;
    v.dataset.loaded = '1'; v.muted = true;
    v.src = (innerWidth <= 700 && v.dataset.srcSm) ? v.dataset.srcSm : v.dataset.src;
    const p = v.play(); if (p && p.catch) p.catch(() => {});
  }); };
  const go = () => setTimeout(() => { ready = true; start(); }, 150);
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
  addEventListener('hashchange', () => setTimeout(start, 50));
})();
/* Lead tracking: phone, email and quote clicks -> Google Analytics events */
(function(){
  function send(name, params){
    try {
      window.dataLayer = window.dataLayer || [];
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
      window.dataLayer.push(Object.assign({event: name}, params));
    } catch(e) {}
  }
  function where(el){
    if (el.closest('footer')) return 'footer';
    if (el.closest('header, .hdr, .mnav')) return 'header';
    var sec = el.closest('section[data-view], main, [id]');
    return (sec && (sec.getAttribute('data-view') || sec.id)) || 'page';
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var base = {link_location: where(a), page_path: location.pathname};
    if (href.indexOf('tel:') === 0) send('phone_click', Object.assign({link_text: (a.textContent||'').trim().slice(0,60)}, base));
    else if (href.indexOf('mailto:') === 0) send('email_click', base);
    else if (/(^|\/)quote\/?(#.*)?$/.test(href) || href === '#quote') send('quote_click', Object.assign({link_text: (a.textContent||'').trim().slice(0,60)}, base));
    else if (href.indexOf('arbostar.com') !== -1) send('quote_form_open', base);
  }, true);
  if (/^\/quote\/?$/.test(location.pathname)) send('quote_page_view', {page_path: location.pathname});
})();
