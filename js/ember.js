/* ==========================================
   TechFlows TN - Ember, the site mascot, and site-wide motion
   Ember is the same flame buddy used in TechFlows videos.
   ========================================== */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const page = (window.location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';

  /* ---------- Ember SVG ---------- */
  function emberSVG(uid) {
    return `
<svg class="ember-svg" viewBox="0 0 360 420" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="emberBody${uid}" cx="45%" cy="62%" r="65%">
      <stop offset="0%" stop-color="#FFFBF4"/>
      <stop offset="65%" stop-color="#FCE3CC"/>
      <stop offset="100%" stop-color="#F6B9A0"/>
    </radialGradient>
    <linearGradient id="emberTip${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FF5A5F"/>
      <stop offset="100%" stop-color="#FFB37A"/>
    </linearGradient>
  </defs>
  <ellipse class="ember-shadow" cx="180" cy="392" rx="96" ry="14"/>
  <g class="ember-bob">
    <g class="ember-squash">
      <g class="ember-arm ember-arm-l"><ellipse cx="50" cy="258" rx="22" ry="34" transform="rotate(28 50 258)"/></g>
      <g class="ember-arm ember-arm-r"><ellipse cx="310" cy="258" rx="22" ry="34" transform="rotate(-28 310 258)"/></g>
      <path class="ember-flame" fill="url(#emberTip${uid})" d="M180 22 C 196 52 214 56 212 86 C 232 78 230 58 228 48 C 262 80 270 118 262 140 L 110 140 C 104 110 122 92 140 86 C 134 62 156 48 180 22 Z"/>
      <path class="ember-body" fill="url(#emberBody${uid})" d="M180 30 C 200 70 230 60 228 100 C 260 90 250 60 246 50 C 300 100 320 160 320 220 C 320 300 260 350 180 350 C 100 350 40 300 40 220 C 40 150 90 110 130 100 C 120 70 150 60 180 30 Z"/>
      <ellipse class="ember-shine" cx="128" cy="170" rx="26" ry="40" transform="rotate(24 128 170)"/>
      <g class="ember-face">
        <g class="ember-eyes-open">
          <g class="ember-eye"><ellipse cx="140" cy="215" rx="16" ry="24"/><circle class="ember-glint" cx="146" cy="205" r="6"/></g>
          <g class="ember-eye"><ellipse cx="220" cy="215" rx="16" ry="24"/><circle class="ember-glint" cx="226" cy="205" r="6"/></g>
        </g>
        <g class="ember-eyes-happy">
          <path d="M122 222 Q140 198 158 222"/>
          <path d="M202 222 Q220 198 238 222"/>
        </g>
        <ellipse class="ember-cheek" cx="112" cy="255" rx="20" ry="11"/>
        <ellipse class="ember-cheek" cx="248" cy="255" rx="20" ry="11"/>
        <path class="ember-mouth ember-mouth-normal" d="M162 262 Q180 280 198 262"/>
        <path class="ember-mouth ember-mouth-happy" d="M156 258 Q180 292 204 258"/>
        <ellipse class="ember-mouth-wow" cx="180" cy="270" rx="11" ry="14"/>
      </g>
    </g>
  </g>
</svg>`;
  }

  /* One Ember instance: blinking, looking at the pointer, moods and hops */
  function createEmber(host, uid) {
    host.classList.add('ember');
    host.innerHTML = emberSVG(uid);
    const face = host.querySelector('.ember-face');
    let mood = 'normal';
    let moodTimer = null;

    function setMood(next, ms) {
      host.classList.remove('is-happy', 'is-wow');
      if (next !== 'normal') host.classList.add('is-' + next);
      mood = next;
      clearTimeout(moodTimer);
      if (ms) moodTimer = setTimeout(() => setMood('normal'), ms);
    }

    function hop() {
      host.classList.remove('is-hopping');
      void host.offsetWidth; // restart animation
      host.classList.add('is-hopping');
    }
    host.addEventListener('animationend', (e) => {
      if (e.animationName === 'emberHop') host.classList.remove('is-hopping');
    });

    function blinkLoop() {
      if (!reduceMotion) {
        host.classList.add('is-blinking');
        setTimeout(() => host.classList.remove('is-blinking'), 140);
      }
      setTimeout(blinkLoop, 2200 + Math.random() * 2600);
    }
    setTimeout(blinkLoop, 1200 + Math.random() * 1500);

    function lookAt(x, y) {
      const r = host.getBoundingClientRect();
      if (!r.width) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.5;
      const dx = Math.max(-1, Math.min(1, (x - cx) / 500));
      const dy = Math.max(-1, Math.min(1, (y - cy) / 400));
      face.style.transform = `translate(${dx * 12}px, ${dy * 8}px)`;
    }

    return { el: host, setMood, hop, lookAt, get mood() { return mood; } };
  }

  const embers = [];
  if (finePointer && !reduceMotion) {
    window.addEventListener('pointermove', (e) => {
      embers.forEach((em) => em.lookAt(e.clientX, e.clientY));
    }, { passive: true });
  }

  /* ---------- Floating Ember buddy (every page) ---------- */
  const TIPS = {
    index: [
      "Hi, I'm Ember! I keep your workflows running while you sleep.",
      'Every repetitive task you do twice is one I can automate.',
      'Want to see what I can do? Peek at the ready-made workflows.',
    ],
    services: [
      'AI agents, n8n, WhatsApp bots... pick a service and I\'ll light it up.',
      'Not sure what you need? A free discovery call sorts it out.',
    ],
    workflows: [
      'These workflows are ready to plug in. Click one to see how it works.',
      'Tip: filter by category to find your workflow faster.',
    ],
    'workflow-detail': ['Like this one? Ask for a demo and I\'ll show you it running.'],
    formations: [
      'Want to build automations yourself? These lessons get you there.',
      'Open a syllabus to see every module.',
    ],
    blogs: [
      'Fresh n8n and AI posts every week, in English and French.',
      'Subscribe and I\'ll bring new posts to your inbox.',
    ],
    'blog-detail': ['Enjoying the read? Leave a like, it makes me glow.'],
    about: ["I'm the little flame behind TechFlows TN. Built with love in Tunisia."],
    contact: ['Tell me about your process. I reply fast!'],
    unsubscribe: ["Sad to see you go. You're always welcome back."],
  };
  const tips = TIPS[page] || TIPS.index;

  function initBuddy() {
    if (sessionStorage.getItem('emberHidden') === '1') return;

    const wrap = document.createElement('div');
    wrap.className = 'ember-buddy';
    wrap.innerHTML = `
      <div class="ember-bubble" role="status" aria-live="polite">
        <button class="ember-bubble-close" type="button" aria-label="Hide Ember">×</button>
        <p class="ember-bubble-text"></p>
        <a class="ember-bubble-cta" href="contact.html">Let's talk →</a>
      </div>
      <button class="ember-buddy-btn" type="button" aria-label="Ember, the TechFlows mascot. Click for a tip."></button>`;
    document.body.appendChild(wrap);

    const btn = wrap.querySelector('.ember-buddy-btn');
    const bubble = wrap.querySelector('.ember-bubble');
    const text = wrap.querySelector('.ember-bubble-text');
    const cta = wrap.querySelector('.ember-bubble-cta');
    if (page === 'contact' || page === 'unsubscribe') cta.remove();

    const ember = createEmber(btn, 'buddy');
    embers.push(ember);

    let tipIndex = 0;
    let hideTimer = null;

    function say(msg, ms = 6500) {
      text.textContent = msg;
      bubble.classList.add('show');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => bubble.classList.remove('show'), ms);
    }

    btn.addEventListener('click', () => {
      ember.hop();
      ember.setMood('happy', 1600);
      say(tips[tipIndex % tips.length]);
      tipIndex++;
    });

    btn.addEventListener('mouseenter', () => ember.setMood('happy', 1200));

    wrap.querySelector('.ember-bubble-close').addEventListener('click', () => {
      wrap.classList.add('bye');
      sessionStorage.setItem('emberHidden', '1');
      setTimeout(() => wrap.remove(), 400);
    });

    // Arrive and say hello once per session, then only on click
    setTimeout(() => {
      wrap.classList.add('in');
      ember.hop();
      const roomy = window.innerWidth > 600; // on phones, wave instead of covering the page
      if (!roomy) { ember.setMood('happy', 1800); return; }
      if (!sessionStorage.getItem('emberGreeted_' + page)) {
        sessionStorage.setItem('emberGreeted_' + page, '1');
        setTimeout(() => {
          ember.setMood('happy', 1800);
          say(tips[0]);
          tipIndex = 1;
        }, 700);
      }
    }, 1400);

    // React when the visitor reaches a call to action or the footer
    const watch = document.querySelectorAll('.cta-card, footer');
    if ('IntersectionObserver' in window && watch.length) {
      const seen = new WeakSet();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && !seen.has(en.target)) {
            seen.add(en.target);
            ember.hop();
            ember.setMood(en.target.tagName === 'FOOTER' ? 'wow' : 'happy', 1800);
          }
        });
      }, { threshold: 0.4 });
      watch.forEach((el) => io.observe(el));
    }

    // Hide while the mobile menu is open
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
      new MutationObserver(() => {
        wrap.classList.toggle('menu-open', mobileNav.classList.contains('open'));
      }).observe(mobileNav, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* ---------- Home hero stage: Ember runs a live workflow ---------- */
  function initStage() {
    const stage = document.getElementById('emberStage');
    if (!stage) return;

    const NODES = [
      { icon: '✉️', label: 'Gmail' },
      { icon: '💬', label: 'WhatsApp' },
      { icon: '🧠', label: 'AI Agent' },
      { icon: '📊', label: 'Sheets' },
      { icon: '🗂️', label: 'CRM' },
      { icon: '⚡', label: 'n8n' },
    ];
    const TASKS = [
      'Lead added to CRM',
      'Invoice sent',
      'WhatsApp reply drafted',
      'Report generated',
      'Meeting booked',
      'Blog post published',
    ];

    const svgNS = 'http://www.w3.org/2000/svg';
    const lines = document.createElementNS(svgNS, 'svg');
    lines.setAttribute('class', 'stage-lines');
    lines.setAttribute('aria-hidden', 'true');
    stage.appendChild(lines);

    const ring = document.createElement('div');
    ring.className = 'stage-ring';
    stage.appendChild(ring);

    const center = document.createElement('div');
    center.className = 'stage-ember';
    stage.appendChild(center);
    const ember = createEmber(center, 'hero');
    embers.push(ember);
    center.addEventListener('click', () => { ember.hop(); ember.setMood('happy', 1500); });

    const toast = document.createElement('div');
    toast.className = 'stage-toast';
    toast.setAttribute('aria-hidden', 'true');
    stage.appendChild(toast);

    const nodes = NODES.map((n, i) => {
      const el = document.createElement('div');
      el.className = 'stage-node';
      el.innerHTML = `<span class="stage-node-icon">${n.icon}</span><span>${n.label}</span>`;
      stage.appendChild(el);
      const line = document.createElementNS(svgNS, 'line');
      lines.appendChild(line);
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('r', '4');
      dot.setAttribute('class', 'stage-pulse');
      lines.appendChild(dot);
      return { el, line, dot, base: (i / NODES.length) * Math.PI * 2 - Math.PI / 2, phase: Math.random() * 6, active: 0 };
    });

    let w = 0, h = 0;
    function measure() {
      w = stage.clientWidth;
      h = stage.clientHeight;
      lines.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }
    measure();
    window.addEventListener('resize', measure);

    // A task "flows": a pulse runs from a node into Ember, then out to the next node
    let taskIndex = 0;
    let flow = null; // { from, to, start }
    const FLOW_MS = 1400;

    function startFlow(now) {
      const from = taskIndex % nodes.length;
      const to = (from + 2 + (taskIndex % 3)) % nodes.length;
      flow = { from, to, start: now };
    }

    function finishFlow() {
      toast.textContent = '✓ ' + TASKS[taskIndex % TASKS.length];
      toast.classList.remove('show');
      void toast.offsetWidth;
      toast.classList.add('show');
      ember.hop();
      ember.setMood('happy', 1100);
      nodes[flow.to].active = 1;
      taskIndex++;
      flow = null;
    }

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(stage);
    }

    let nextFlowAt = performance.now() + 1600;
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = now / 1000;
      const cx = w / 2, cy = h / 2;
      const rx = w * 0.42, ry = h * 0.4;
      const spin = reduceMotion ? 0 : t * 0.06;

      nodes.forEach((n, i) => {
        const a = n.base + spin;
        const fx = reduceMotion ? 0 : Math.sin(t * 1.3 + n.phase) * 6;
        const fy = reduceMotion ? 0 : Math.cos(t * 1.1 + n.phase) * 8;
        n.x = cx + Math.cos(a) * rx + fx;
        n.y = cy + Math.sin(a) * ry + fy;
        n.el.style.transform = `translate(${n.x}px, ${n.y}px) translate(-50%, -50%)`;
        n.line.setAttribute('x1', cx);
        n.line.setAttribute('y1', cy);
        n.line.setAttribute('x2', n.x);
        n.line.setAttribute('y2', n.y);
        n.active = Math.max(0, n.active - 0.012);
        n.el.classList.toggle('lit', n.active > 0.05 || (flow && (flow.from === i || flow.to === i)));
        n.dot.style.opacity = 0;
      });

      if (!reduceMotion) {
        if (!flow && now > nextFlowAt) startFlow(now);
        if (flow) {
          const p = (now - flow.start) / FLOW_MS;
          const a = nodes[flow.from], b = nodes[flow.to];
          let x, y;
          if (p < 0.5) { const k = p / 0.5; x = a.x + (cx - a.x) * k; y = a.y + (cy - a.y) * k; a.dot.style.opacity = 1; a.dot.setAttribute('cx', x); a.dot.setAttribute('cy', y); }
          else { const k = Math.min(1, (p - 0.5) / 0.5); x = cx + (b.x - cx) * k; y = cy + (b.y - cy) * k; b.dot.style.opacity = 1; b.dot.setAttribute('cx', x); b.dot.setAttribute('cy', y); }
          if (p >= 1) { finishFlow(); nextFlowAt = now + 1100; }
        }
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Rising ember particles in heroes ---------- */
  function initParticles() {
    if (reduceMotion) return;
    document.querySelectorAll('.hero, .page-hero').forEach((hero) => {
      const canvas = document.createElement('canvas');
      canvas.className = 'ember-particles';
      canvas.setAttribute('aria-hidden', 'true');
      hero.prepend(canvas);
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let W = 0, H = 0;
      const count = hero.classList.contains('hero') ? 60 : 32;
      const motes = [];

      function resize() {
        W = hero.clientWidth; H = hero.clientHeight;
        canvas.width = W * dpr; canvas.height = H * dpr;
        canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function spawn(m, initial) {
        m.x = Math.random() * W;
        m.y = initial ? Math.random() * H : H + 10;
        m.r = 0.6 + Math.random() * 2.2;
        m.vy = 0.15 + Math.random() * 0.55;
        m.sway = Math.random() * Math.PI * 2;
        m.hue = Math.random();
        m.tw = Math.random() * Math.PI * 2;
      }
      resize();
      for (let i = 0; i < count; i++) { const m = {}; spawn(m, true); motes.push(m); }
      window.addEventListener('resize', resize);

      let visible = true;
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);

      function draw(now) {
        requestAnimationFrame(draw);
        if (!visible || document.hidden) return;
        ctx.clearRect(0, 0, W, H);
        const t = now / 1000;
        motes.forEach((m) => {
          m.y -= m.vy;
          m.x += Math.sin(t * 0.8 + m.sway) * 0.25;
          if (m.y < -10) spawn(m, false);
          const life = Math.min(1, (H - m.y) / (H * 0.25)) * Math.min(1, m.y / (H * 0.35));
          const a = Math.max(0, life) * (0.45 + 0.35 * Math.sin(t * 2 + m.tw));
          const col = m.hue < 0.6 ? '255, 90, 95' : m.hue < 0.85 ? '255, 170, 110' : '255, 244, 230';
          ctx.beginPath();
          ctx.fillStyle = `rgba(${col}, ${a})`;
          ctx.shadowColor = `rgba(${col}, ${a})`;
          ctx.shadowBlur = 8;
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      requestAnimationFrame(draw);
    });
  }

  /* ---------- Hero headline: words pop in one by one ---------- */
  function initHeadline() {
    const h1 = document.querySelector('.hero h1');
    if (!h1 || reduceMotion) return;
    let i = 0;
    function wrapWords(node) {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement('span');
            s.className = 'word-pop';
            s.style.animationDelay = (0.25 + i++ * 0.09) + 's';
            s.textContent = part;
            frag.appendChild(s);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          wrapWords(child);
        }
      });
    }
    wrapWords(h1);
    h1.classList.add('words-ready');
  }

  /* ---------- Scroll progress bar ---------- */
  function initProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    let ticking = false;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Spotlight that follows the cursor on cards ---------- */
  function initSpotlight() {
    if (!finePointer) return;
    const SEL = '.glass-card, .service-card, .workflow-card, .blog-card, .formation-card, .why-card, .contact-item';
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest(SEL);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------- Stat numbers pop when they land ---------- */
  function initStatPop() {
    document.querySelectorAll('.stat-item [data-target]').forEach((el) => {
      const target = el.dataset.target;
      const mo = new MutationObserver(() => {
        if (el.textContent === target) {
          el.closest('.stat-item').classList.add('landed');
          mo.disconnect();
        }
      });
      mo.observe(el, { childList: true, characterData: true, subtree: true });
    });
  }

  /* ---------- Magnetic primary buttons ---------- */
  function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    document.querySelectorAll('.btn-primary.btn-lg, .nav-cta').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.translate = `${x}px ${y}px`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.translate = ''; });
    });
  }

  function init() {
    initHeadline();
    initStage();
    initParticles();
    initProgress();
    initSpotlight();
    initStatPop();
    initMagnetic();
    initBuddy();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
