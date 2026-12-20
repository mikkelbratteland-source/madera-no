const WOODS_FURNITURE = [
  { group: 'Finér', name: 'Furukryssfinér', key: 'finer', delta: 0, color: '#DFCAA8', filter: 'none' },
  { group: 'Heltre', name: 'Furu', key: 'furu', delta: 0, color: '#E8D5B7', filter: 'saturate(1.06) brightness(1.02)' },
  { group: 'Heltre', name: 'Eik', key: 'eik', delta: 1000, color: '#C8A87E', filter: 'sepia(0.24) saturate(1.15) brightness(0.92)' }
];

const WOODS_SOLID = [
  { group: 'Heltre', name: 'Furu', key: 'furu', delta: 0, color: '#E8D5B7', filter: 'saturate(1.06) brightness(1.02)' },
  { group: 'Heltre', name: 'Eik', key: 'eik', delta: 500, color: '#C8A87E', filter: 'none' }
];

const WOODS_FRAME = [
  { group: 'Heltre', name: 'Furu', key: 'furu', base: 180, perCm: 2.55, color: '#E8D5B7', filter: 'saturate(1.06) brightness(1.02)' },
  { group: 'Heltre', name: 'Hvit furu', key: 'hvit-furu', base: 280, perCm: 2.55, color: '#F1EDE5', filter: 'saturate(0.32) brightness(1.12)' },
  { group: 'Heltre', name: 'Eik', key: 'eik', base: 350, perCm: 5.9, color: '#C8A87E', filter: 'none' },
  { group: 'Heltre', name: 'Hvitoljet eik', key: 'hvitoljet-eik', base: 510, perCm: 5.9, color: '#E5DCCB', filter: 'saturate(0.55) brightness(1.07)' }
];

const FRAME_GAPS = [
  { key: '0.2', cm: 0.2, label: '0,2 cm', sub: 'Tett', image: 'assets/ramme-gap-02.webp' },
  { key: '0.5', cm: 0.5, label: '0,5 cm', sub: 'Standard', image: 'assets/ramme-gap-05.webp' },
  { key: '1.0', cm: 1.0, label: '1,0 cm', sub: 'Bred', image: 'assets/ramme-gap-10.webp' },
  { key: '1.5', cm: 1.5, label: '1,5 cm', sub: 'Ekstra bred', image: 'assets/ramme-gap-15.webp' }
];

const DELIVERY_FURNITURE = [
  { key: 'oslo', label: 'Hentes i Oslo', sub: 'Ferdig montert', delta: 0 }
];

const DELIVERY_FRAME = [
  { key: 'oslo', label: 'Hentes i Oslo', sub: 'Ferdig montert', delta: 0 }
];

const PRODUCTS = [
  {
    id: 'kjokkenhjelper',
    orderable: true,
    name: 'Kjøkkenhjelperen Lotta',
    category: 'barn',
    sub: 'Finér · Heltre',
    basePrice: 1490,
    woodDeltas: { furu: 300, eik: 2000 },
    image: 'assets/kjokkenhjelper.webp',
    woodImages: {
      'furu': 'assets/kjokkenhjelper-furu.webp',
      'finer': 'assets/kjokkenhjelper.webp',
      'eik': 'assets/kjokkenhjelper-eik.webp'
    },
    partsImage: 'assets/byggesett.webp',
    defaultWoodKey: 'finer',
    description: '',
    woods: WOODS_FURNITURE,
    specs: [
      ['Mål (B×D×H)', '42 × 44 × 90 cm'],
      ['Levering', 'Ferdig montert, hentes i Oslo']
    ]
  },
  {
    id: 'gyngehest',
    orderable: true,
    name: 'Gyngehesten Bernie',
    category: 'barn',
    sub: 'Finér · Heltre',
    basePrice: 990,
    woodDeltas: { furu: 300, eik: 1800 },
    image: 'assets/gyngehest.webp',
    extraPhotos: [
      { view: 'front', label: 'Forfra', image: 'assets/gyngehest-forfra.webp' }
    ],
    partsImage: 'assets/gyngehest-deler.webp',
    defaultWoodKey: 'finer',
    description: '',
    woods: WOODS_FURNITURE,
    specs: [
      ['Mål (L×B×H)', '88 × 32 × 54 cm'],
      ['Levering', 'Ferdig montert, hentes i Oslo']
    ]
  },
  {
    id: 'gyngestol',
    orderable: false,
    name: 'Gyngestol',
    category: 'barn',
    sub: 'Finér · Heltre',
    basePrice: 1690,
    woodDeltas: { eik: 1100 },
    image: 'assets/gyngestol.webp',
    partsImage: 'assets/byggesett.webp',
    defaultWoodKey: 'finer',
    description: 'Lav gyngestol til barn.',
    woods: WOODS_FURNITURE,
    specs: [
      ['Mål (B×D×H)', '40 × 56 × 58 cm'],
      ['Sittehøyde', '28 cm'],
      ['Tilgjengelighet', 'På forespørsel']
    ]
  },
  {
    id: 'sveveramme',
    orderable: true,
    name: 'Sveveramme',
    category: 'hjemmet',
    sub: 'Heltre · Etter mål',
    basePrice: 790,
    isFrame: true,
    image: 'assets/sveveramme.webp',
    woodImages: {
      'furu': 'assets/sveveramme-furu.webp',
      'hvit-furu': 'assets/sveveramme-hvit-furu.webp',
      'eik': 'assets/sveveramme.webp',
      'hvitoljet-eik': 'assets/sveveramme-hvitoljet-eik.webp'
    },
    defaultWoodKey: 'eik',
    description: 'Lages på mål.',
    woods: WOODS_FRAME,
    specs: [
      ['Hjørner', '45° gjæret'],
      ['Profil', '10 mm'],
      ['Levering', 'Hentes i Oslo']
    ]
  },
  {
    id: 'kubestol',
    orderable: false,
    name: 'Kubestol & bord',
    category: 'barn',
    sub: 'Finér · Heltre',
    basePrice: 990,
    woodDeltas: { eik: 600 },
    image: 'assets/kubestol.webp',
    partsImage: 'assets/byggesett.webp',
    defaultWoodKey: 'finer',
    description: 'Vendbar stol med tilhørende bord.',
    woods: WOODS_FURNITURE,
    specs: [
      ['Mål', '35 × 35 × 35 cm'],
      ['Tilgjengelighet', 'På forespørsel']
    ]
  },
  {
    id: 'bokhylle',
    orderable: false,
    name: 'Bokormen Gustav',
    category: 'barn',
    sub: 'Finér · Heltre',
    basePrice: 1890,
    woodDeltas: { eik: 1100 },
    image: 'assets/bokhylle.webp',
    partsImage: 'assets/byggesett.webp',
    defaultWoodKey: 'finer',
    description: 'Lav bokhylle i barnehøyde med grepstang.',
    woods: WOODS_FURNITURE,
    specs: [
      ['Mål (B×D×H)', '70 × 30 × 68 cm'],
      ['Tilgjengelighet', 'På forespørsel']
    ]
  },
  {
    id: 'entrelist',
    orderable: false,
    name: 'Entrélist',
    category: 'hjemmet',
    sub: 'Heltre',
    basePrice: 790,
    image: 'assets/entrelist.webp',
    defaultWoodKey: 'eik',
    description: 'Knaggrekke med smal topphylle.',
    woods: WOODS_SOLID,
    specs: [
      ['Lengde', '80 cm'],
      ['Dybde', '11 cm'],
      ['Tilgjengelighet', 'På forespørsel']
    ]
  }
];

let activeFilter = 'alle';
let activeProduct = null;
let selectedWood = null;
let selectedGap = null;
let selectedDelivery = null;
let activeView = 'photo'; // 'photo' | 'gap' | 'blueprint' | 'parts'
let cart = [];

const gridEl = document.getElementById('productGrid');
const tabs = document.querySelectorAll('.tab');
const modalEl = document.getElementById('productModal');
const cartDrawerEl = document.getElementById('cartDrawer');

function formatNOK(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' kr';
}

function calcFramePrice(w, h, wood) {
  const perimeter = (Number(w) + Number(h)) * 2;
  const raw = wood.base + perimeter * wood.perCm;
  return Math.max(590, Math.round(raw / 10) * 10);
}

function getWoodDelta(product, wood) {
  if (product.woodDeltas && wood.key in product.woodDeltas) {
    return product.woodDeltas[wood.key];
  }
  return wood.delta || 0;
}

function parseCm(id, fallback) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const raw = el.value.trim().replace(',', '.');
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function formatCm(n) {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace('.', ',');
}

function getFrameDims() {
  return {
    w: parseCm('frameWidth', 60),
    h: parseCm('frameHeight', 80),
    d: parseCm('frameDepth', 2)
  };
}

function currentPrice() {
  if (!activeProduct || !selectedWood) return 0;
  const deliveryDelta = activeProduct.orderable && selectedDelivery ? selectedDelivery.delta : 0;
  if (activeProduct.isFrame) {
    const { w, h } = getFrameDims();
    return calcFramePrice(w, h, selectedWood) + deliveryDelta;
  }
  return activeProduct.basePrice + getWoodDelta(activeProduct, selectedWood) + deliveryDelta;
}

function getWoodImage(p, wood) {
  if (p.woodImages && p.woodImages[wood.key]) {
    return { src: p.woodImages[wood.key], filter: 'none' };
  }
  return { src: p.image, filter: wood.filter || 'none' };
}

/* Architectural SVG dimension drawings (Danish technical sheet style) */
function renderBlueprintSVG(p) {
  const stroke = '#2A2723';
  const dim = '#76716B';
  const f = `font-family="Inter, sans-serif" font-size="11" fill="${dim}" text-anchor="middle"`;

  if (p.id === 'kjokkenhjelper') {
    return `<svg viewBox="0 0 420 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Front/Side elevation -->
      <path d="M130 50 L270 50 L282 260 L118 260 Z" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="126" y1="138" x2="274" y2="138" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="123" y1="168" x2="277" y2="168" stroke="${stroke}" stroke-width="1" stroke-dasharray="4 4"/>
      <line x1="121" y1="210" x2="279" y2="210" stroke="${stroke}" stroke-width="1.3"/>
      <circle cx="165" cy="95" r="10" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="200" cy="95" r="10" stroke="${stroke}" stroke-width="1.1"/>
      <circle cx="235" cy="95" r="10" stroke="${stroke}" stroke-width="1.1"/>
      <!-- Height dim -->
      <line x1="312" y1="50" x2="312" y2="260" stroke="${dim}" stroke-width="0.9"/>
      <line x1="306" y1="50" x2="318" y2="50" stroke="${dim}" stroke-width="0.9"/>
      <line x1="306" y1="260" x2="318" y2="260" stroke="${dim}" stroke-width="0.9"/>
      <text x="345" y="159" ${f}>90 cm</text>
      <!-- Platform height -->
      <line x1="88" y1="138" x2="88" y2="260" stroke="${dim}" stroke-width="0.9"/>
      <line x1="82" y1="138" x2="94" y2="138" stroke="${dim}" stroke-width="0.9"/>
      <line x1="82" y1="260" x2="94" y2="260" stroke="${dim}" stroke-width="0.9"/>
      <text x="52" y="203" ${f}>35–48 cm</text>
      <!-- Width dim -->
      <line x1="118" y1="286" x2="282" y2="286" stroke="${dim}" stroke-width="0.9"/>
      <line x1="118" y1="280" x2="118" y2="292" stroke="${dim}" stroke-width="0.9"/>
      <line x1="282" y1="280" x2="282" y2="292" stroke="${dim}" stroke-width="0.9"/>
      <text x="200" y="306" ${f}>Bredde 42 cm · Dybde 44 cm</text>
    </svg>`;
  }

  if (p.id === 'gyngehest') {
    return `<svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Rocker -->
      <path d="M58 228 Q210 264 362 228" stroke="${stroke}" stroke-width="1.5"/>
      <path d="M62 216 Q210 250 358 216" stroke="${stroke}" stroke-width="1.2"/>
      <!-- Legs -->
      <line x1="146" y1="144" x2="116" y2="226" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="164" y1="144" x2="134" y2="229" stroke="${stroke}" stroke-width="1.1"/>
      <line x1="268" y1="144" x2="298" y2="226" stroke="${stroke}" stroke-width="1.3"/>
      <line x1="250" y1="144" x2="280" y2="229" stroke="${stroke}" stroke-width="1.1"/>
      <!-- Seat -->
      <rect x="135" y="134" width="146" height="10" stroke="${stroke}" stroke-width="1.3"/>
      <!-- Head & Tail -->
      <path d="M142 134 L132 76 L112 62 L126 52 L144 64 L162 134" stroke="${stroke}" stroke-width="1.3"/>
      <circle cx="136" cy="84" r="4" stroke="${stroke}" stroke-width="1.2"/>
      <path d="M276 134 Q306 118 318 144 Q304 134 281 144" stroke="${stroke}" stroke-width="1.3"/>
      <!-- Total Height -->
      <line x1="382" y1="52" x2="382" y2="246" stroke="${dim}" stroke-width="0.9"/>
      <line x1="376" y1="52" x2="388" y2="52" stroke="${dim}" stroke-width="0.9"/>
      <line x1="376" y1="246" x2="388" y2="246" stroke="${dim}" stroke-width="0.9"/>
      <text x="382" y="42" ${f}>54 cm</text>
      <!-- Seat Height -->
      <line x1="38" y1="134" x2="38" y2="246" stroke="${dim}" stroke-width="0.9"/>
      <line x1="32" y1="134" x2="44" y2="134" stroke="${dim}" stroke-width="0.9"/>
      <line x1="32" y1="246" x2="44" y2="246" stroke="${dim}" stroke-width="0.9"/>
      <text x="38" y="124" ${f}>30 cm</text>
      <!-- Length -->
      <line x1="58" y1="274" x2="362" y2="274" stroke="${dim}" stroke-width="0.9"/>
      <line x1="58" y1="268" x2="58" y2="280" stroke="${dim}" stroke-width="0.9"/>
      <line x1="362" y1="268" x2="362" y2="280" stroke="${dim}" stroke-width="0.9"/>
      <text x="210" y="294" ${f}>Lengde 88 cm · Bredde 32 cm</text>
    </svg>`;
  }

  if (p.id === 'sveveramme') {
    const w = document.getElementById('frameWidth')?.value || 60;
    const h = document.getElementById('frameHeight')?.value || 80;
    const gap = selectedGap || FRAME_GAPS[1];
    const outerAdd = Number((2.0 + gap.cm * 2).toFixed(1));
    return `<svg viewBox="0 0 420 310" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Outer frame -->
      <rect x="120" y="44" width="180" height="216" stroke="${stroke}" stroke-width="1.5"/>
      <!-- Shadow gap -->
      <rect x="130" y="54" width="160" height="196" stroke="${stroke}" stroke-width="1" stroke-dasharray="3 3"/>
      <!-- Canvas -->
      <rect x="136" y="60" width="148" height="184" stroke="${dim}" stroke-width="0.9"/>
      <text x="210" y="156" ${f}>Lerret ${w} × ${h} cm</text>
      <!-- Miter lines -->
      <line x1="120" y1="44" x2="130" y2="54" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="300" y1="44" x2="290" y2="54" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="120" y1="260" x2="130" y2="250" stroke="${stroke}" stroke-width="0.9"/>
      <line x1="300" y1="260" x2="290" y2="250" stroke="${stroke}" stroke-width="0.9"/>
      <!-- Height dim -->
      <line x1="330" y1="44" x2="330" y2="260" stroke="${dim}" stroke-width="0.9"/>
      <line x1="324" y1="44" x2="336" y2="44" stroke="${dim}" stroke-width="0.9"/>
      <line x1="324" y1="260" x2="336" y2="260" stroke="${dim}" stroke-width="0.9"/>
      <text x="368" y="156" ${f}>${(Number(h) + outerAdd).toFixed(1)} cm</text>
      <!-- Width dim -->
      <line x1="120" y1="284" x2="300" y2="284" stroke="${dim}" stroke-width="0.9"/>
      <line x1="120" y1="278" x2="120" y2="290" stroke="${dim}" stroke-width="0.9"/>
      <line x1="300" y1="278" x2="300" y2="290" stroke="${dim}" stroke-width="0.9"/>
      <text x="210" y="302" ${f}>Ytre bredde ${(Number(w) + outerAdd).toFixed(1)} cm · ${gap.label} skyggefuge</text>
    </svg>`;
  }

  // Generic clean orthographic diagram for remaining products
  const dimsText = p.specs.map(s => `${s[0]}: ${s[1]}`).join('  ·  ');
  return `<svg viewBox="0 0 420 290" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="120" y="64" width="180" height="156" stroke="${stroke}" stroke-width="1.3"/>
    <line x1="120" y1="142" x2="300" y2="142" stroke="${stroke}" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="324" y1="64" x2="324" y2="220" stroke="${dim}" stroke-width="0.9"/>
    <line x1="318" y1="64" x2="330" y2="64" stroke="${dim}" stroke-width="0.9"/>
    <line x1="318" y1="220" x2="330" y2="220" stroke="${dim}" stroke-width="0.9"/>
    <line x1="120" y1="244" x2="300" y2="244" stroke="${dim}" stroke-width="0.9"/>
    <line x1="120" y1="238" x2="120" y2="250" stroke="${dim}" stroke-width="0.9"/>
    <line x1="300" y1="238" x2="300" y2="250" stroke="${dim}" stroke-width="0.9"/>
    <text x="210" y="272" ${f}>${dimsText}</text>
  </svg>`;
}

function updateStageView() {
  const imgEl = document.getElementById('modalImg');
  const bpEl = document.getElementById('modalBlueprint');

  document.querySelectorAll('.gallery-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.view === activeView);
  });

  const extraPhoto = (activeProduct.extraPhotos || []).find(ep => ep.view === activeView);
  if (activeView === 'blueprint') {
    imgEl.hidden = true;
    bpEl.hidden = false;
    bpEl.innerHTML = renderBlueprintSVG(activeProduct);
  } else if (extraPhoto) {
    bpEl.hidden = true;
    imgEl.hidden = false;
    imgEl.src = extraPhoto.image;
    imgEl.style.filter = (selectedWood && selectedWood.filter) || 'none';
    imgEl.style.objectFit = 'cover';
  } else if (activeView === 'gap' && activeProduct.isFrame) {
    bpEl.hidden = true;
    imgEl.hidden = false;
    imgEl.src = selectedGap.image;
    imgEl.style.filter = 'none';
    imgEl.style.objectFit = 'cover';
  } else if (activeView === 'parts' && activeProduct.partsImage) {
    bpEl.hidden = true;
    imgEl.hidden = false;
    imgEl.src = activeProduct.partsImage;
    imgEl.style.filter = 'none';
    imgEl.style.objectFit = 'contain';
  } else {
    bpEl.hidden = true;
    imgEl.hidden = false;
    const { src, filter } = getWoodImage(activeProduct, selectedWood);
    imgEl.src = src;
    imgEl.style.filter = filter;
    imgEl.style.objectFit = 'cover';
  }
}

function renderGrid() {
  const list = activeFilter === 'alle'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeFilter);

  gridEl.innerHTML = list.map(p => `
    <article class="item" data-id="${p.id}" tabindex="0" role="button">
      <div class="item-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="item-meta">
        <div class="item-name">${p.name}</div>
        <div class="item-price ${p.orderable ? '' : 'is-request'}">${p.orderable ? `fra ${formatNOK(p.basePrice)}` : 'På forespørsel'}</div>
      </div>
    </article>
  `).join('');

  gridEl.querySelectorAll('.item').forEach(el => {
    const open = () => openModal(el.dataset.id);
    el.addEventListener('click', open);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function setFilter(f) {
  activeFilter = f;
  tabs.forEach(t => {
    const match = t.dataset.filter === f;
    t.classList.toggle('active', match);
    t.setAttribute('aria-selected', String(match));
  });
  renderGrid();
}

tabs.forEach(t => t.addEventListener('click', () => setFilter(t.dataset.filter)));
document.querySelectorAll('[data-filter-link]').forEach(a => {
  a.addEventListener('click', () => setFilter(a.dataset.filterLink));
});

function renderGalleryTabs() {
  const galleryTabs = [{ view: 'photo', label: 'Produkt' }];
  if (activeProduct.extraPhotos) {
    activeProduct.extraPhotos.forEach(ep => galleryTabs.push({ view: ep.view, label: ep.label }));
  }
  if (activeProduct.isFrame) {
    galleryTabs.push({ view: 'gap', label: 'Nærbilde' });
  }
  if (activeProduct.partsImage && selectedDelivery && selectedDelivery.key === 'sending') {
    galleryTabs.push({ view: 'parts', label: 'Deler i pakken' });
  }

  if (!galleryTabs.some(t => t.view === activeView)) {
    activeView = 'photo';
  }

  const galleryBar = document.getElementById('modalGalleryBar');
  galleryBar.hidden = galleryTabs.length <= 1;
  galleryBar.innerHTML = galleryTabs.map(t => `
    <button type="button" class="gallery-tab ${t.view === activeView ? 'active' : ''}" data-view="${t.view}">${t.label}</button>
  `).join('');

  galleryBar.querySelectorAll('.gallery-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset.view;
      updateStageView();
    });
  });
}

function renderModalSpecs() {
  const rows = [...activeProduct.specs];
  if (activeProduct.isFrame) {
    const { w, h, d } = getFrameDims();
    const gap = selectedGap || FRAME_GAPS[1];
    const outerAdd = Number((2.0 + gap.cm * 2).toFixed(1));
    rows.unshift(
      ['Ytre mål', `${formatCm(w + outerAdd)} × ${formatCm(h + outerAdd)} cm`],
      ['Dybde lerret', `${formatCm(d)} cm`]
    );
  }
  document.getElementById('modalSpecs').innerHTML = rows.map(([k, v]) => `
    <div><dt>${k}</dt><dd>${v}</dd></div>
  `).join('');
}

function validateFrameDims() {
  if (!activeProduct || !activeProduct.isFrame) return null;
  const rawW = (document.getElementById('frameWidth').value || '').trim().replace(',', '.');
  const rawH = (document.getElementById('frameHeight').value || '').trim().replace(',', '.');
  const rawD = (document.getElementById('frameDepth').value || '').trim().replace(',', '.');
  const checks = [
    { raw: rawW, label: 'Bredde', min: 15, max: 250 },
    { raw: rawH, label: 'Høyde', min: 15, max: 250 },
    { raw: rawD, label: 'Dybde', min: 1, max: 12 }
  ];
  for (const c of checks) {
    if (!c.raw) continue;
    const n = Number(c.raw);
    if (!Number.isFinite(n) || n <= 0) {
      return `${c.label} må være et gyldig tall i cm.`;
    }
    if (n < c.min) {
      return `${c.label} under ${c.min} cm lages på forespørsel — ta kontakt.`;
    }
    if (n > c.max) {
      return `${c.label} over ${c.max} cm lages på forespørsel — ta kontakt for pris.`;
    }
  }
  return null;
}

function updateModalPrice() {
  const p = currentPrice();
  const dimWarnEl = document.getElementById('frameDimWarn');
  const cartWarnEl = document.getElementById('modalCartWarn');
  const addBtn = document.getElementById('modalAddCartBtn');
  if (cartWarnEl) { cartWarnEl.hidden = true; cartWarnEl.textContent = ''; }

  const dimErr = validateFrameDims();
  if (dimWarnEl) {
    dimWarnEl.hidden = !dimErr;
    dimWarnEl.textContent = dimErr || '';
  }
  if (addBtn) {
    addBtn.disabled = Boolean(activeProduct.orderable && dimErr);
  }

  if (!activeProduct.orderable) {
    document.getElementById('modalPrice').textContent = 'På forespørsel';
  } else if (activeProduct.isFrame) {
    const { w, h, d } = getFrameDims();
    document.getElementById('modalPrice').textContent = dimErr
      ? 'På forespørsel'
      : `${formatNOK(p)} (${formatCm(w)} × ${formatCm(h)} × ${formatCm(d)} cm)`;
    renderModalSpecs();
  } else {
    document.getElementById('modalPrice').textContent = formatNOK(p);
  }
  const woodLabel = document.getElementById('selectedWoodName');
  if (woodLabel) woodLabel.textContent = `${selectedWood.group} · ${selectedWood.name}`;
  const gapLabel = document.getElementById('selectedGapLabel');
  if (gapLabel && selectedGap) gapLabel.textContent = `${selectedGap.label} (${selectedGap.sub.toLowerCase()})`;
}

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  trackProductView(p.name);
  activeProduct = p;
  selectedWood = p.woods.find(w => w.key === p.defaultWoodKey) || p.woods[0];
  selectedGap = FRAME_GAPS[1];
  const deliveryList = p.isFrame ? DELIVERY_FRAME : DELIVERY_FURNITURE;
  selectedDelivery = deliveryList[0];
  activeView = 'photo';

  document.getElementById('modalTitle').textContent = p.name;
  const descEl = document.getElementById('modalDesc');
  descEl.textContent = p.description;
  descEl.hidden = !p.description;
  document.getElementById('frameCalcBox').hidden = !p.isFrame;
  document.getElementById('deliveryBox').hidden = !p.orderable;
  document.getElementById('frameShipNote').hidden = !p.orderable;
  document.getElementById('modalInquiryNote').hidden = p.orderable;
  document.getElementById('modalAddCartBtn').textContent = p.orderable ? 'Legg i handlekurv' : 'Send forespørsel';

  // Build gallery view tabs (parts tab only when Sending is selected)
  renderGalleryTabs();

  // Build wood options grouped by Finér / Heltre
  const woodsEl = document.getElementById('modalWoods');
  const groups = [...new Set(p.woods.map(w => w.group))];
  woodsEl.innerHTML = groups.map(groupName => {
    const groupButtons = p.woods
      .map((w, i) => ({ w, i }))
      .filter(item => item.w.group === groupName)
      .map(({ w, i }) => `
        <button type="button" class="wood-btn ${w.key === selectedWood.key ? 'active' : ''}" data-wood-idx="${i}">
          <span class="wood-swatch" style="background:${w.color}"></span>
          <span>${w.name}</span>
        </button>
      `).join('');
    return `
      <div class="wood-group">
        <div class="wood-group-label">${groupName}</div>
        <div class="wood-options">${groupButtons}</div>
      </div>
    `;
  }).join('');

  woodsEl.querySelectorAll('.wood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedWood = p.woods[Number(btn.dataset.woodIdx)];
      woodsEl.querySelectorAll('.wood-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeView = 'photo';
      updateStageView();
      updateModalPrice();
    });
  });

  // Build frame shadow-gap options
  if (p.isFrame) {
    const gapsEl = document.getElementById('modalGaps');
    gapsEl.innerHTML = FRAME_GAPS.map((g, i) => `
      <button type="button" class="option-btn ${g.key === selectedGap.key ? 'active' : ''}" data-gap-idx="${i}">
        <strong>${g.label}</strong>
        <span>${g.sub}</span>
      </button>
    `).join('');

    gapsEl.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedGap = FRAME_GAPS[Number(btn.dataset.gapIdx)];
        gapsEl.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeView = 'gap';
        updateStageView();
        updateModalPrice();
      });
    });
  }

  // Build delivery options
  if (p.orderable) {
    const delEl = document.getElementById('modalDelivery');
    delEl.innerHTML = deliveryList.map((d, i) => `
      <button type="button" class="option-btn ${d.key === selectedDelivery.key ? 'active' : ''}" data-del-idx="${i}">
        <strong>${d.label}</strong>
        <span>${d.sub}</span>
      </button>
    `).join('');

    delEl.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDelivery = deliveryList[Number(btn.dataset.delIdx)];
        delEl.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGalleryTabs();
        updateStageView();
        updateModalPrice();
      });
    });
  }

  renderModalSpecs();

  updateStageView();
  updateModalPrice();
  modalEl.classList.add('open');
  modalEl.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalEl.classList.remove('open');
  modalEl.setAttribute('aria-hidden', 'true');
}

document.getElementById('frameWidth').addEventListener('input', updateModalPrice);
document.getElementById('frameHeight').addEventListener('input', updateModalPrice);
document.getElementById('frameDepth').addEventListener('input', updateModalPrice);
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
modalEl.addEventListener('click', e => { if (e.target === modalEl) closeModal(); });
document.getElementById('openFrameCalcBtn').addEventListener('click', () => openModal('sveveramme'));
document.getElementById('frameShipContactBtn').addEventListener('click', () => {
  const woodName = selectedWood ? selectedWood.name.toLowerCase() : '';
  const prod = activeProduct;
  const { w, h, d } = getFrameDims();
  closeModal();
  const textarea = document.querySelector('#inquiryForm textarea[name="message"]');
  if (prod && prod.isFrame) {
    textarea.value = `Forespørsel om levering av sveveramme (${formatCm(w)} × ${formatCm(h)} × ${formatCm(d)} cm, ${woodName}, ${selectedGap.label} skyggefuge): `;
  } else if (prod) {
    textarea.value = `Forespørsel om levering av ${prod.name} (${woodName}): `;
  }
  document.getElementById('etter-mal').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => textarea.focus(), 450);
});

/* Slow, elegant portfolio carousel */
let heroIndex = 0;
let heroTimer = null;

const MOBILE_HERO_IMAGES = {
  kjokkenhjelper: 'assets/kjokkenhjelper-mobile.webp',
  gyngehest: 'assets/gyngehest-mobile.webp',
  gyngestol: 'assets/gyngestol-mobile.webp',
  sveveramme: 'assets/sveveramme-mobile.webp',
  kubestol: 'assets/kubestol-mobile.webp',
  bokhylle: 'assets/bokhylle-mobile.webp',
  entrelist: 'assets/entrelist-mobile.webp'
};

function initHeroCarousel() {
  const slidesEl = document.getElementById('heroSlides');
  const dotsEl = document.getElementById('heroDots');
  const titleEl = document.getElementById('heroTitle');
  const openBtn = document.getElementById('heroOpenProduct');

  slidesEl.innerHTML = PRODUCTS.map((p, i) => `
    <div class="hero-slide ${i === 0 ? 'active' : ''}" data-slide="${i}">
      <picture>
        <source media="(max-width: 768px)" srcset="${MOBILE_HERO_IMAGES[p.id] || p.image}" />
        <img src="${p.image}" alt="${p.name}" />
      </picture>
    </div>
  `).join('');

  dotsEl.innerHTML = PRODUCTS.map((p, i) => `
    <button type="button" class="hero-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="${p.name}"></button>
  `).join('');

  function showSlide(idx) {
    heroIndex = (idx + PRODUCTS.length) % PRODUCTS.length;
    slidesEl.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === heroIndex));
    dotsEl.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('active', i === heroIndex));
    titleEl.textContent = PRODUCTS[heroIndex].name.toUpperCase();
  }

  function startTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => showSlide(heroIndex + 1), 5500);
  }

  dotsEl.querySelectorAll('.hero-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.dot));
      startTimer();
    });
  });

  openBtn.addEventListener('click', () => openModal(PRODUCTS[heroIndex].id));
  showSlide(0);
  startTimer();
}

/* Cart */
function renderCart() {
  const cartBtn = document.getElementById('cartOpenBtn');
  document.getElementById('cartCount').textContent = String(cart.length);
  cartBtn.hidden = cart.length === 0;
  const listEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  if (!cart.length) {
    listEl.innerHTML = '<p class="cart-empty">Handlekurven er tom.</p>';
    totalEl.textContent = '0 kr';
    closeCart();
    return;
  }

  let sum = 0;
  listEl.innerHTML = cart.map((item, i) => {
    sum += item.price;
    return `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="cart-row-name">${item.name}</div>
          <div class="cart-row-meta">${item.meta}</div>
          <div class="cart-row-price">${formatNOK(item.price)}</div>
        </div>
        <button class="cart-del" data-del="${i}" aria-label="Fjern">&times;</button>
      </div>
    `;
  }).join('');

  totalEl.textContent = formatNOK(sum);
  listEl.querySelectorAll('[data-del]').forEach(b => {
    b.addEventListener('click', () => {
      cart.splice(Number(b.dataset.del), 1);
      renderCart();
    });
  });
}

function openCart() {
  document.getElementById('checkoutMsg').textContent = '';
  cartDrawerEl.classList.add('open');
  cartDrawerEl.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawerEl.classList.remove('open');
  cartDrawerEl.setAttribute('aria-hidden', 'true');
}

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
cartDrawerEl.addEventListener('click', e => { if (e.target === cartDrawerEl) closeCart(); });

document.getElementById('modalAddCartBtn').addEventListener('click', () => {
  if (!activeProduct || !selectedWood) return;
  if (!activeProduct.orderable) {
    const productName = activeProduct.name;
    const woodName = selectedWood.name;
    closeModal();
    const form = document.getElementById('inquiryForm');
    const textarea = form.querySelector('textarea[name="message"]');
    textarea.value = `Forespørsel om ${productName} i ${woodName.toLowerCase()}: `;
    document.getElementById('etter-mal').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => textarea.focus(), 450);
    return;
  }
  const dimErr = validateFrameDims();
  if (dimErr) return;

  const sameCount = cart.filter(x => x.productId === activeProduct.id).length;
  const cartWarnEl = document.getElementById('modalCartWarn');
  if (sameCount >= 5) {
    if (cartWarnEl) {
      cartWarnEl.textContent = `Maks 5 stk av ${activeProduct.name} per nettbestilling — ta kontakt for større bestillinger.`;
      cartWarnEl.hidden = false;
    }
    return;
  }

  const price = currentPrice();
  const { src } = getWoodImage(activeProduct, selectedWood);
  let meta = `${selectedWood.name} · ${selectedDelivery.label}`;
  if (activeProduct.isFrame) {
    const { w, h, d } = getFrameDims();
    meta = `${selectedWood.name} · ${formatCm(w)}×${formatCm(h)}×${formatCm(d)} cm · ${selectedGap.label} skyggefuge · ${selectedDelivery.label}`;
  }
  cart.push({ productId: activeProduct.id, name: activeProduct.name, image: src, price, meta });
  renderCart();
  closeModal();
  openCart();
});

const ORDER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbysl-AO2Nbnp7480FyIpJb_uYSOCTQ9lGz3p1DS_tA3vbrz37pzXFpl04s1k7uYFOhEVg/exec';

function makeClientOrderId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'MAD-';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

async function sendToSheet(payload) {
  const reqId = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const body = JSON.stringify({ ...payload, reqId });
  try {
    const res = await fetch(ORDER_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
      redirect: 'follow'
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw err;
    // Fallback for iOS/in-app browsers that block reading Google Apps Script's 302 redirect response
    await fetch(ORDER_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body
    });
    return { ok: true, orderId: payload.orderId || '' };
  }
}

document.getElementById('checkoutForm').addEventListener('submit', async e => {
  e.preventDefault();
  const msgEl = document.getElementById('checkoutMsg');
  const btn = document.getElementById('checkoutBtn');
  msgEl.classList.remove('checkout-err');

  const showErr = text => {
    msgEl.classList.add('checkout-err');
    msgEl.textContent = text;
    msgEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  if (!cart.length) {
    showErr('Handlekurven er tom.');
    return;
  }
  const fd = new FormData(e.target);
  const name = (fd.get('name') || '').toString().trim();
  const email = (fd.get('email') || '').toString().trim();
  const phone = (fd.get('phone') || '').toString().trim();
  const note = (fd.get('note') || '').toString().trim();
  const binding = e.target.querySelector('input[name="binding"]');

  if (!name) {
    showErr('Skriv inn navnet ditt.');
    return;
  }
  if (!email || !email.includes('@') || !email.includes('.')) {
    showErr('Skriv inn en gyldig e-postadresse.');
    return;
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 8) {
    showErr('Skriv inn et gyldig telefonnummer (minst 8 siffer).');
    return;
  }
  if (binding && !binding.checked) {
    showErr('Huk av for at bestillingen er bindende før du sender.');
    return;
  }
  const total = cart.reduce((s, x) => s + x.price, 0);
  const lines = cart.map((item, idx) => `${idx + 1}. ${item.name} (${item.meta}) — ${formatNOK(item.price)}`).join('\n');

  btn.disabled = true;
  btn.textContent = 'Sender...';
  msgEl.textContent = '';

  try {
    const orderId = makeClientOrderId();
    const res = await sendToSheet({
      type: 'bestilling',
      orderId,
      name,
      email,
      phone,
      items: lines,
      total: formatNOK(total),
      note
    });
    const finalId = (res && res.orderId) || orderId;
    const trackUrl = `ordre/?id=${encodeURIComponent(finalId)}`;
    cart = [];
    document.getElementById('cartCount').textContent = '0';
    document.getElementById('cartOpenBtn').hidden = true;
    document.getElementById('cartTotal').textContent = '0 kr';
    document.getElementById('cartItems').innerHTML = `
      <div class="order-confirm-box">
        <div><strong>Takk for bestillingen!</strong></div>
        <div class="order-confirm-code">${finalId}</div>
        <div>Bekreftelse er sendt til <strong>${email.replace(/</g, '&lt;')}</strong>.</div>
        <a href="${trackUrl}" class="btn-solid btn-block">Følg bestillingen din</a>
      </div>
    `;
    e.target.reset();
    msgEl.innerHTML = `Ordrekode <strong>${finalId}</strong> registrert — <a href="${trackUrl}" class="text-link">åpne ordresiden</a>.`;
  } catch (err) {
    showErr('Kunne ikke sende akkurat nå — prøv igjen om litt.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send bestilling';
  }
});

document.getElementById('inquiryForm').addEventListener('submit', async e => {
  e.preventDefault();
  const fb = document.getElementById('formFeedback');
  const btn = e.target.querySelector('button[type="submit"]');
  const fd = new FormData(e.target);
  const name = (fd.get('name') || '').toString().trim();
  const email = (fd.get('email') || '').toString().trim();
  const message = (fd.get('message') || '').toString().trim();

  btn.disabled = true;
  btn.textContent = 'Sender...';
  fb.textContent = '';

  try {
    await sendToSheet({
      type: 'foresporsel',
      name,
      email,
      message
    });
    e.target.reset();
    fb.textContent = 'Takk! Forespørselen er sendt.';
  } catch (err) {
    fb.textContent = 'Kunne ikke sende akkurat nå — prøv igjen om litt.';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send forespørsel';
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
  }
});

/* Lightweight cookie-free visit & product-view tracking */
function getTrafficSource() {
  try {
    const params = new URLSearchParams(location.search);
    const utm = (params.get('utm_source') || params.get('ref') || '').trim();
    if (utm) return utm;
    const ref = document.referrer || '';
    if (!ref) return 'Direkte';
    const host = new URL(ref).hostname.replace(/^www\./, '').toLowerCase();
    if (!host || host === location.hostname.replace(/^www\./, '').toLowerCase()) return 'Direkte';
    if (host.includes('finn.no')) return 'Finn.no';
    if (host.includes('google.')) return 'Google';
    if (host.includes('facebook.') || host.includes('fb.com') || host.includes('m.facebook') || host.includes('l.facebook') || host.includes('lm.facebook')) return 'Facebook';
    if (host.includes('instagram.')) return 'Instagram';
    if (host.includes('messenger.')) return 'Messenger';
    if (host.includes('bing.')) return 'Bing';
    if (host.includes('duckduckgo.')) return 'DuckDuckGo';
    return host;
  } catch {
    return 'Direkte';
  }
}

function getDeviceType() {
  return (window.innerWidth <= 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) ? 'Mobil' : 'Desktop';
}

function sendTrafficPing(payload) {
  try {
    if (/bot|crawl|spider|slurp|facebookexternalhit|preview/i.test(navigator.userAgent || '')) return;
    fetch(ORDER_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch {}
}

function getVisitorId() {
  try {
    let id = localStorage.getItem('madera_vid');
    if (!id) {
      id = (typeof crypto !== 'undefined' && crypto.randomUUID)
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
        : (Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
      localStorage.setItem('madera_vid', id);
    }
    return id;
  } catch {
    return '';
  }
}

function trackVisit() {
  try {
    if (sessionStorage.getItem('madera_visited')) return;
    sessionStorage.setItem('madera_visited', '1');
  } catch {}
  sendTrafficPing({
    type: 'visit',
    source: getTrafficSource(),
    device: getDeviceType(),
    page: location.pathname || '/',
    visitorId: getVisitorId()
  });
}

function trackProductView(productName) {
  const key = 'madera_pv_' + productName;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {}
  sendTrafficPing({
    type: 'product_view',
    source: getTrafficSource(),
    device: getDeviceType(),
    product: productName,
    page: location.pathname || '/'
  });
}

initHeroCarousel();
renderGrid();
renderCart();
trackVisit();
