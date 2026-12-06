'use strict';
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const EN_RUNTIME = {
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
  };
  let lang = 'en';
  try { lang = localStorage.getItem('ymLang') === 'ar' ? 'ar' : 'en'; } catch {}
  const t = key => (lang === 'ar' ? window.AR[key] : EN_RUNTIME[key]) || EN_RUNTIME[key] || key;
  const ui = () => window.UI[lang];

  /* ---------------- language ---------------- */
  function applyLanguage() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      const ar = window.AR[el.dataset.i18n];
      el.textContent = lang === 'ar' && ar ? ar : el.dataset.en;
    });
    $$('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(',').forEach(pair => {
        const [attr, key] = pair.split(':');
        const store = 'en' + attr.replace(/[^a-z]/gi, '');
        if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr) || '';
        const ar = window.AR[key];
        el.setAttribute(attr, lang === 'ar' && ar ? ar : el.dataset[store]);
      });
    });
    const btn = $('#lang');
    btn.textContent = lang === 'ar' ? 'English' : 'العربية';
    btn.lang = lang === 'ar' ? 'en' : 'ar';
    btn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    document.title = lang === 'ar' ? 'يحيى مجرشي، مهندس ذكاء اصطناعي' : 'Yahya Majrashi, AI Engineer';
    updateThemeLabel();
    renderSuggestions();
    buildIndex();
    updateCount();
    renderRepos();
    renderHF();
    $('#ask-input').value = '';
    $('#ask-out').replaceChildren(emptyNote());
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('ymLang', lang); } catch {}
    applyLanguage();
  });

  /* ---------------- theme ---------------- */
  function updateThemeLabel() {
    const dark = root.dataset.theme === 'dark';
    $('#theme').setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
    $('meta[name="theme-color"]').content = dark ? '#0f1426' : '#f2f4f8';
  }
  $('#theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('ymTheme', root.dataset.theme); } catch {}
    updateThemeLabel();
  });

  /* ---------------- menu ---------------- */
  const nav = $('#nav'), menu = $('#menu');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

  /* ---------------- text processing for retrieval ---------------- */
  const STOP = new Set(('a an and are as at be by can do does did for from has have he him his how i in is it its me my of on or so that the their them there this to was what when where which who why will with you your about any know tell he\'s built build make made use used using work worked done had project projects' +
    ' هل في من على ما ماذا و او أو عن مع هو هي اين كيف لديه التي الذي هذا هذه الي الى كان كانت عنده له هنا مشروع مشاريع المشاريع تستخدم يستخدم استخدم بني يبني عمل').split(' ').map(w => normalize(w)));
  const EXPAND = {
    study: ['university', 'diploma', 'bsc', 'education'], studi: ['university', 'diploma', 'bsc', 'education'],
    school: ['university', 'education'], degree: ['bsc', 'diploma'], educ: ['university', 'diploma'],
    gpa: ['cgpa'], grade: ['cgpa', 'grade'],
    contact: ['email', 'linkedin', 'phone'], reach: ['email', 'contact'], email: ['email'], hire: ['role', 'open', 'contact'],
    hiring: ['role', 'open'], available: ['open', 'role'], job: ['role', 'open'],
    experienc: ['trainee', 'experience', 'hospital'], intern: ['trainee'], internship: ['trainee'],
    skill: ['toolkit', 'python'], tool: ['toolkit'], stack: ['toolkit', 'stack'],
    offline: ['offline', 'browser'], arab: ['arabic', 'marbert'], arabic: ['arabic', 'marbert'],
    secur: ['security', 'injection', 'intrusion', 'cyber'], security: ['injection', 'intrusion', 'cyber'],
    certif: ['certificate', 'nvidia', 'ibm'], certificate: ['nvidia', 'ibm', 'sdaia'],
    volunt: ['volunteer', 'club'], volunteer: ['club', 'hour'], rag: ['retrieval', 'bayan'],
    llm: ['language', 'model', 'injection'], scratch: ['scratch', 'pretrain'], pretrain: ['scratch', 'pretrain'],
    hug: ['hugging', 'face'], compress: ['prun', 'quantiz', 'int4', 'compress'], prun: ['wanda', 'prun'], quantiz: ['int4', 'onnx'],
    rlhf: ['rlhf', 'dpo', 'reward'], fine: ['sft', 'fine'], small: ['small', 'tiny'], gpu: ['rapids', 'gpu'], vision: ['photo', 'mobilenetv2'],
    // Arabic expansions (stems)
    'درس': ['جامع', 'دبلوم', 'بكالوريوس', 'تعليم'], 'دراس': ['جامع', 'دبلوم', 'تعليم'],
    'تواصل': ['بريد', 'linkedin', 'تواصل'], 'وظيف': ['وظائف', 'متاح'], 'مهار': ['ادوات', 'python'],
    'شهاد': ['شهاد', 'nvidia', 'ibm'], 'امن': ['امن', 'حقن', 'تسلل'], 'تطوع': ['تطوع', 'نادي'],
    'خبر': ['متدرب', 'مستشفي'], 'صغير': ['صغير', 'small'], 'ضغط': ['تقليم', 'int4', 'ضغط'],
    'اتواصل': ['تواصل', 'بريد'], 'نتواصل': ['تواصل', 'بريد'], 'اراسل': ['تواصل', 'بريد'], 'معدل': ['معدل', 'cgpa'],
  };
  function normalize(w) {
    return w.toLowerCase()
      .replace(/[ً-ٰٟـ]/g, '')   // harakat, shadda, tatweel
      .replace(/[إأآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  }
  const isArabic = w => /[؀-ۿ]/.test(w);
  function stem(w) {
    if (isArabic(w)) {
      for (const p of ['وال', 'بال', 'كال', 'فال', 'لل', 'ال']) if (w.startsWith(p) && w.length - p.length >= 3) { w = w.slice(p.length); break; }
      if (w.length >= 5 && /^[وبفلك]/.test(w)) w = w.slice(1);
      for (const s of ['ات', 'ون', 'ين', 'ان', 'ها', 'هم', 'يه', 'ه', 'ي', 'ا']) if (w.endsWith(s) && w.length - s.length >= 3) { w = w.slice(0, -s.length); break; }
      return w;
    }
    if (w.length > 4) {
      if (w.endsWith('ies')) return w.slice(0, -3) + 'y';
      if (w.endsWith('ing')) return w.slice(0, -3);
      if (w.endsWith('ed')) return w.slice(0, -2);
      if (w.endsWith('es') && !w.endsWith('ses')) return w.slice(0, -1).replace(/e$/, '');
      if (w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
    }
    return w;
  }
  const words = text => (text.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}.@]*[\p{L}\p{M}\p{N}]|[\p{L}\p{N}]/gu) || []);
  const tokens = text => words(text).map(normalize).filter(w => !STOP.has(w)).map(stem);

  /* ---------------- BM25 index over [data-ev] passages ---------------- */
  // Join text nodes with spaces so adjacent elements do not run together.
  // Decorative figures (aria-hidden) are left out of the index.
  function textOf(el) {
    const parts = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest('[aria-hidden="true"], button, [role="status"]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (walker.nextNode()) parts.push(walker.currentNode.nodeValue);
    return parts.join(' ').replace(/\s+/g, ' ').replace(/\s([,.:;،])/g, '$1').trim();
  }
  // The same passage in the other language, so questions work in either one.
  function otherText(el) {
    const clone = el.cloneNode(true);
    const nodes = [clone, ...clone.querySelectorAll('[data-i18n]')].filter(n => n.dataset && n.dataset.i18n);
    nodes.forEach(n => {
      n.textContent = lang === 'ar' ? (n.dataset.en || n.textContent) : (window.AR[n.dataset.i18n] || n.textContent);
    });
    const holder = document.createElement('div');
    holder.append(clone);
    return textOf(holder);
  }
  let docs = [], df = new Map(), avgdl = 1;
  function buildIndex() {
    docs = $$('[data-ev]').map(el => {
      const labelEn = el.dataset.evLabel;
      const labelAr = window.AR_LABELS[labelEn] || labelEn;
      const label = lang === 'ar' ? labelAr : labelEn;
      const text = textOf(el);
      const alt = otherText(el);
      // Labels count double; both languages share one bag of terms.
      const toks = tokens([labelEn, labelEn, labelAr, labelAr, text, alt].join(' '));
      const tf = new Map();
      toks.forEach(k => tf.set(k, (tf.get(k) || 0) + 1));
      return { el, label, text, alt, tf, len: toks.length };
    });
    df = new Map();
    docs.forEach(d => d.tf.forEach((_, k) => df.set(k, (df.get(k) || 0) + 1)));
    avgdl = docs.reduce((s, d) => s + d.len, 0) / Math.max(docs.length, 1);
  }
  function search(query) {
    const base = tokens(query);
    const weights = new Map();
    base.forEach(k => weights.set(k, 1));
    base.forEach(k => (EXPAND[k] || []).map(x => stem(normalize(x))).forEach(x => { if (!weights.has(x)) weights.set(x, .5); }));
    const N = docs.length, k1 = 1.4, b = .5;
    const scored = docs.map(d => {
      let score = 0;
      const matched = new Set();
      weights.forEach((w, k) => {
        const f = d.tf.get(k);
        if (!f) return;
        const n = df.get(k);
        const idf = Math.log(1 + (N - n + .5) / (n + .5));
        score += w * idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / avgdl));
        matched.add(k);
      });
      return { d, score, matched };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);
    if (!scored.length || scored[0].score < 1.0) return { hits: [], terms: weights };
    const top = scored[0].score;
    return { hits: scored.filter(r => r.score >= top * .4).slice(0, 3), top, terms: weights };
  }

  /* ---------------- ask UI ---------------- */
  const out = $('#ask-out'), input = $('#ask-input');
  function emptyNote() {
    const p = document.createElement('p');
    p.className = 'ask-empty';
    p.textContent = lang === 'ar' ? window.AR['ask.empty'] : 'Try one of the questions above, or write your own in English or Arabic.';
    return p;
  }
  function renderSuggestions() {
    const box = $('#ask-suggest');
    box.replaceChildren(...ui().suggestions.map(q => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', () => { input.value = q; answer(q); });
      return b;
    }));
  }
  function highlight(sentence, terms) {
    const frag = document.createDocumentFragment();
    sentence.split(/([\p{L}\p{N}][\p{L}\p{M}\p{N}.@]*[\p{L}\p{M}\p{N}]|[\p{L}\p{N}])/u).forEach(part => {
      if (!part) return;
      const k = stem(normalize(part));
      if (/[\p{L}\p{N}]/u.test(part) && terms.has(k) && !STOP.has(normalize(part))) {
        const m = document.createElement('mark');
        m.textContent = part;
        frag.append(m);
      } else frag.append(part);
    });
    return frag;
  }
  function bestSentence(text, terms) {
    const parts = text.split(/(?<=[.!?؟:])\s+/).filter(Boolean);
    let best = parts[0] || text, bestN = -1;
    parts.forEach(s => {
      const n = tokens(s).filter(k => terms.has(k)).length;
      if (n > bestN) { best = s; bestN = n; }
    });
    return best.length > 260 ? best.slice(0, 257) + '…' : best;
  }
  function cite(el) {
    if (el.hidden) setFilter('all');
    el.classList.remove('cited');
    void el.offsetWidth;
    el.classList.add('cited');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
    setTimeout(() => el.classList.remove('cited'), 2600);
  }
  function answer(q) {
    q = q.trim();
    if (!q) return;
    const { hits, top, terms } = search(q);
    if (!hits.length) {
      const box = document.createElement('div');
      box.className = 'ask-abstain';
      const s = document.createElement('strong');
      s.textContent = ui().noEvidence;
      box.append(s, ui().noEvidenceHint);
      out.replaceChildren(box);
      return;
    }
    const ol = document.createElement('ol');
    ol.className = 'hits';
    hits.forEach((h, i) => {
      const li = document.createElement('li');
      li.className = 'hit';
      const n = document.createElement('span');
      n.className = 'hit-n';
      n.textContent = `[${i + 1}]`;
      const p = document.createElement('p');
      p.className = 'hit-text';
      const own = bestSentence(h.d.text, terms);
      const useAlt = !tokens(own).some(k => terms.has(k));
      const shown = useAlt ? bestSentence(h.d.alt, terms) : own;
      if (useAlt) { p.lang = lang === 'ar' ? 'en' : 'ar'; p.dir = 'auto'; }
      p.append(highlight(shown, terms));
      const src = document.createElement('div');
      src.className = 'hit-src';
      const a = document.createElement('a');
      a.href = '#';
      a.textContent = h.d.label;
      a.setAttribute('aria-label', `${ui().open}: ${h.d.label}`);
      a.addEventListener('click', e => { e.preventDefault(); cite(h.d.el); });
      const bar = document.createElement('span');
      bar.className = 'score';
      bar.title = 'BM25 ' + h.score.toFixed(2);
      const fill = document.createElement('i');
      fill.style.width = Math.round(h.score / top * 100) + '%';
      bar.append(fill);
      src.append(a, bar);
      li.append(n, p, src);
      ol.append(li);
    });
    out.replaceChildren(ol);
  }
  $('#ask-form').addEventListener('submit', e => { e.preventDefault(); answer(input.value); });

  /* ---------------- project filters ---------------- */
  const works = $$('.work');
  let filter = 'all';
  function updateCount() {
    const n = works.filter(w => !w.hidden).length;
    $('#count').textContent = ui().count(n);
    $('#empty-filter').hidden = n !== 0;
  }
  function setFilter(f) {
    filter = f;
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    works.forEach(w => { w.hidden = f !== 'all' && !w.dataset.cat.split(' ').includes(f); });
    updateCount();
  }
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));

  /* ---------------- live GitHub list ---------------- */
  const LANG_COLOR = { Python: '#3572A5', 'Jupyter Notebook': '#DA5B0B', HTML: '#e34c26', JavaScript: '#f1e05a', TypeScript: '#3178c6' };
  const FALLBACK = [
    { name: 'Maqsad', language: 'Jupyter Notebook', description: 'Arabic sarcasm and sentiment analysis with MARBERT.', html_url: 'https://github.com/iYm10/Maqsad', pushed_at: '2026-11-13T00:00:00Z' },
    { name: 'Bayan-RAG', language: 'Python', description: 'An evidence-first RAG workspace for technical documents.', html_url: 'https://github.com/iYm10/Bayan-RAG', pushed_at: '2026-11-13T00:00:00Z' },
    { name: 'crop-disease-detector', language: 'Jupyter Notebook', description: 'Offline plant disease detection with confidence-based abstention.', html_url: 'https://github.com/iYm10/crop-disease-detector', pushed_at: '2026-10-23T00:00:00Z' },
    { name: 'CyberShield-AI', language: 'Jupyter Notebook', description: 'GPU-accelerated network intrusion detection with RAPIDS.', html_url: 'https://github.com/iYm10/CyberShield-AI', pushed_at: '2026-09-04T00:00:00Z' },
  ];
  let repos = null, ghFailed = false;
  function ago(iso) {
    const s = (Date.now() - new Date(iso)) / 1000;
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600]];
    for (const [u, sec] of units) if (s >= sec) return ui().rel(Math.floor(s / sec), u);
    return ui().rel(0, 'hour');
  }
  function renderRepos() {
    const list = $('#gh-list');
    if (!repos) return;
    const items = repos.map(r => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener';
      const name = document.createElement('span'); name.className = 'gh-name'; name.textContent = r.name; name.dir = 'ltr';
      const desc = document.createElement('span'); desc.className = 'gh-desc'; desc.textContent = r.description || ''; desc.lang = 'en'; desc.dir = 'ltr';
      const meta = document.createElement('span'); meta.className = 'gh-meta';
      if (r.language) {
        const dot = document.createElement('i'); dot.className = 'gh-dot';
        dot.style.setProperty('--dot', LANG_COLOR[r.language] || 'var(--ink-3)');
        meta.append(dot, r.language + ', ');
      }
      meta.append(ago(r.pushed_at));
      a.append(name, desc, meta);
      li.append(a);
      return li;
    });
    if (ghFailed) {
      const li = document.createElement('li');
      li.className = 'gh-loading';
      li.textContent = ui().ghFail;
      items.push(li);
    }
    list.replaceChildren(...items);
  }
  async function loadRepos() {
    try {
      const cached = sessionStorage.getItem('ymRepos');
      if (cached) { repos = JSON.parse(cached); renderRepos(); return; }
    } catch {}
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const res = await fetch('https://api.github.com/users/iYm10/repos?sort=pushed&per_page=30', { signal: ctrl.signal, headers: { Accept: 'application/vnd.github+json' } });
      clearTimeout(timer);
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      repos = data.filter(r => !r.fork && r.name !== 'My-profile-web')
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 6)
        .map(({ name, language, description, html_url, pushed_at }) => ({ name, language, description, html_url, pushed_at }));
      try { sessionStorage.setItem('ymRepos', JSON.stringify(repos)); } catch {}
    } catch {
      repos = FALLBACK; ghFailed = true;
    }
    renderRepos();
  }

  /* ---------------- live Hugging Face list ---------------- */
  const HF = 'https://huggingface.co';
  const HF_FALLBACK = {
    items: [
      { kind: 'model', id: 'yahya-ai10/qwen2.5-0.5b-instruct-onnx-int4-cpu', updated: '2026-12-05T00:00:00Z' },
      { kind: 'model', id: 'yahya-ai10/Qwen2.5-0.5B-wanda-50-arabic', updated: '2026-12-05T00:00:00Z' },
      { kind: 'model', id: 'yahya-ai10/tiny-arabic-olmo2', updated: '2026-12-02T00:00:00Z' },
      { kind: 'model', id: 'yahya-ai10/tinystories-75m-dpo-ar-en', updated: '2026-11-30T00:00:00Z' },
      { kind: 'space', id: 'yahya-ai10/Bayan-RAG', updated: '2026-11-13T00:00:00Z' },
      { kind: 'space', id: 'yahya-ai10/maqsad-demo', updated: '2026-11-02T00:00:00Z' },
    ],
    totals: [9, 1, 2],
  };
  let hf = null, hfFailed = false;
  const hfUrl = it => `${HF}/${it.kind === 'model' ? '' : it.kind + 's/'}${it.id}`;
  function renderHF() {
    if (!hf) return;
    $('#hf-list').closest('.gh').querySelector('.hf-totals').textContent = ui().hfTotals(...hf.totals);
    const items = hf.items.map(it => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = hfUrl(it); a.target = '_blank'; a.rel = 'noopener';
      const name = document.createElement('span'); name.className = 'gh-name'; name.dir = 'ltr';
      name.textContent = it.id.split('/')[1];
      const meta = document.createElement('span'); meta.className = 'gh-meta';
      const kind = document.createElement('span'); kind.className = 'gh-kind'; kind.textContent = ui().kinds[it.kind];
      meta.append(kind, ago(it.updated));
      a.append(name, meta);
      li.append(a);
      return li;
    });
    if (hfFailed) {
      const li = document.createElement('li');
      li.className = 'gh-loading';
      li.textContent = ui().hfFail;
      items.push(li);
    }
    $('#hf-list').replaceChildren(...items);
  }
  async function loadHF() {
    try {
      const cached = sessionStorage.getItem('ymHF');
      if (cached) { hf = JSON.parse(cached); renderHF(); return; }
    } catch {}
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      const get = path => fetch(`${HF}/api/${path}?author=yahya-ai10&limit=50`, { signal: ctrl.signal })
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
      const [models, datasets, spaces] = await Promise.all([get('models'), get('datasets'), get('spaces')]);
      clearTimeout(timer);
      const tag = (list, kind) => list.map(x => ({ kind, id: x.id, updated: x.lastModified || x.createdAt }));
      const all = [...tag(models, 'model'), ...tag(datasets, 'dataset'), ...tag(spaces, 'space')]
        .filter(x => x.updated).sort((a, b) => new Date(b.updated) - new Date(a.updated));
      if (!all.length) throw new Error('empty');
      hf = { items: all.slice(0, 6), totals: [models.length, datasets.length, spaces.length] };
      try { sessionStorage.setItem('ymHF', JSON.stringify(hf)); } catch {}
    } catch {
      hf = HF_FALLBACK; hfFailed = true;
    }
    renderHF();
  }

  /* ---------------- copy email ---------------- */
  $('#copy').addEventListener('click', async () => {
    const status = $('#copy-status');
    try { await navigator.clipboard.writeText('zyly327@gmail.com'); status.textContent = ui().copied; }
    catch { status.textContent = ui().copyFail; }
    setTimeout(() => { status.textContent = ''; }, 4000);
  });

  /* ---------------- nav state ---------------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      $$('a', nav).forEach(a => a.hash === '#' + en.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('main section[id]').forEach(s => io.observe(s));
  }

  $('#year').textContent = new Date().getFullYear();
  applyLanguage();
  loadRepos();
  loadHF();
})();
