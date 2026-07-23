
/* ---------- Outfit catalogue ---------- */
const ITEMS = {
  top: [
    { id:'t1', name:'Linen Shirt',     color:'neutral',    fill:'#D8CFC4', pairs:['b1','s1'] },
    { id:'t2', name:'Terracotta Tee',  color:'terracotta', fill:'#C96F4A', pairs:['b3','s2'] },
    { id:'t3', name:'Forest Knit',     color:'forest',     fill:'#3C5A4A', pairs:['b2','s1'] },
    { id:'t4', name:'Navy Blazer',     color:'navy',       fill:'#33415C', pairs:['b1','s3'] },
    { id:'t5', name:'Blush Blouse',    color:'blush',      fill:'#E3B7B1', pairs:['b2','s2'] },
  ],
  bottom: [
    { id:'b1', name:'Cream Trousers', color:'neutral',    fill:'#EDE3D6', pairs:['t1','s1'] },
    { id:'b2', name:'Forest Skirt',   color:'forest',     fill:'#3C5A4A', pairs:['t5','s2'] },
    { id:'b3', name:'Navy Denim',     color:'navy',       fill:'#33415C', pairs:['t2','s2'] },
    { id:'b4', name:'Terracotta Pants', color:'terracotta', fill:'#C96F4A', pairs:['t1','s3'] },
    { id:'b5', name:'Blush Shorts',   color:'blush',      fill:'#E8C5C0', pairs:['t3','s1'] },
  ],
  shoes: [
    { id:'s1', name:'Cream Sneakers', color:'neutral',    fill:'#F1E9DD', pairs:['t1','b1'] },
    { id:'s2', name:'Tan Loafers',    color:'terracotta', fill:'#B97A52', pairs:['t2','b3'] },
    { id:'s3', name:'Navy Boots',     color:'navy',       fill:'#2B3A52', pairs:['t4','b4'] },
  ],
  accessory: [
    { id:'a1', name:'Woven Bag',      color:'neutral',    fill:'#E6D9C8', pairs:[] },
    { id:'a2', name:'Gold Necklace',  color:'terracotta', fill:'#D9A65B', pairs:[] },
    { id:'a3', name:'Forest Scarf',   color:'forest',     fill:'#4F7163', pairs:[] },
    { id:'a4', name:'Navy Cap',       color:'navy',       fill:'#33415C', pairs:[] },
  ]
};

/* Predefined "Complete Look" outfits for Quick Swap / Complete Look */
const LOOKS = [
  { top:'t1', bottom:'b1', shoes:'s1', accessory:'a1', label:'Easy Neutral' },
  { top:'t2', bottom:'b3', shoes:'s2', accessory:'a2', label:'Warm Casual' },
  { top:'t5', bottom:'b2', shoes:'s2', accessory:'a3', label:'Soft Layered' },
  { top:'t4', bottom:'b4', shoes:'s3', accessory:'a4', label:'Sharp Contrast' },
  { top:'t3', bottom:'b5', shoes:'s1', accessory:'a1', label:'Relaxed Knit' },
];

/* ---------- State ---------- */
const state = {
  avatar: 'A',
  colorFilter: 'all',
  outfit: { top:null, bottom:null, shoes:null, accessory:null },
  lookIndex: 0
};

/* ---------- SVG body parts per avatar style ---------- */
function getBaseBody(avatar){
  if(avatar === 'A'){
    return `
      <ellipse cx="180" cy="55" rx="34" ry="38" fill="#EFD9C8"/>
      <path d="M158 88 Q180 100 202 88 L208 122 Q180 134 152 122 Z" fill="#EFD9C8"/>
      <path d="M96 138 Q98 124 122 122 L120 252 Q104 256 94 244 Z" fill="#EFD9C8"/>
      <path d="M264 138 Q262 124 238 122 L240 252 Q256 256 266 244 Z" fill="#EFD9C8"/>
      <path d="M122 122 Q180 108 238 122 Q248 200 234 296 L126 296 Q112 200 122 122 Z" fill="#F6EFE6"/>
      <path d="M134 296 Q132 380 128 452 Q128 462 142 462 L172 462 Q180 462 180 452 L178 296 Z" fill="#F6EFE6"/>
      <path d="M226 296 Q228 380 232 452 Q232 462 218 462 L188 462 Q180 462 180 452 L182 296 Z" fill="#F6EFE6"/>
    `;
  }
  return `
    <ellipse cx="180" cy="54" rx="36" ry="40" fill="#E9CBB8"/>
    <path d="M154 88 Q180 102 206 88 L212 124 Q180 138 148 124 Z" fill="#E9CBB8"/>
    <path d="M92 140 Q94 124 120 122 L118 246 Q100 252 88 238 Z" fill="#E9CBB8"/>
    <path d="M268 140 Q266 124 240 122 L242 246 Q260 252 272 238 Z" fill="#E9CBB8"/>
    <path d="M120 122 Q180 106 240 122 Q254 210 232 304 L128 304 Q106 210 120 122 Z" fill="#F6EFE6"/>
    <path d="M136 304 Q134 388 130 456 Q130 466 144 466 L174 466 Q182 466 182 456 L180 304 Z" fill="#F6EFE6"/>
    <path d="M224 304 Q226 388 230 456 Q230 466 216 466 L186 466 Q178 466 178 456 L180 304 Z" fill="#F6EFE6"/>
  `;
}

/* Layer shape templates — generic shapes work for both avatar styles */
const LAYER_SHAPES = {
  top: (fill) => `
    <path d="M122 122 Q180 108 238 122 Q248 200 234 248 L126 248 Q112 200 122 122 Z" fill="${fill}"/>
    <path d="M96 138 Q98 124 122 122 L120 220 Q104 224 94 212 Z" fill="${fill}" opacity="0.92"/>
    <path d="M264 138 Q262 124 238 122 L240 220 Q256 224 266 212 Z" fill="${fill}" opacity="0.92"/>
  `,
  bottom: (fill) => `
    <path d="M126 248 L234 248 L234 296 Q228 380 232 452 Q232 462 218 462 L188 462 Q180 462 180 452 L178 296 L182 452 Q182 462 174 462 Q172 462 172 462 L142 462 Q128 462 128 452 Q132 380 130 296 Z" fill="${fill}"/>
    <path d="M126 248 Q180 238 234 248 L234 270 Q180 280 126 270 Z" fill="${fill}" opacity="0.9"/>
  `,
  shoes: (fill) => `
    <ellipse cx="155" cy="460" rx="28" ry="12" fill="${fill}"/>
    <ellipse cx="205" cy="460" rx="28" ry="12" fill="${fill}"/>
  `,
  accessory: {
    a1: (fill) => `<ellipse cx="246" cy="230" rx="24" ry="28" fill="${fill}"/><rect x="236" y="202" width="20" height="14" rx="6" fill="${fill}"/>`,
    a2: (fill) => `<circle cx="180" cy="128" r="5" fill="${fill}"/><path d="M168 120 Q180 142 192 120" stroke="${fill}" stroke-width="4" fill="none"/>`,
    a3: (fill) => `<path d="M150 108 Q180 128 210 108 L204 148 Q180 162 156 148 Z" fill="${fill}"/>`,
    a4: (fill) => `<path d="M146 36 Q180 12 214 36 Q214 54 180 54 Q146 54 146 36 Z" fill="${fill}"/>`
  }
};

/* ---------- DOM refs ---------- */
const svg = document.getElementById('avatarSvg');
const layerBase = document.getElementById('layer-base');
const summaryTags = document.getElementById('summaryTags');
const suggestionText = document.getElementById('suggestionText');
const suggestionActions = document.getElementById('suggestionActions');

/* ---------- Render functions ---------- */
function renderBase(){
  layerBase.innerHTML = getBaseBody(state.avatar);
}

function renderLayer(type){
  const group = document.getElementById(`layer-${type}`);
  const itemId = state.outfit[type];
  if(!itemId){ group.innerHTML = ''; return; }
  const item = ITEMS[type].find(i => i.id === itemId);
  if(!item){ group.innerHTML = ''; return; }

  if(type === 'accessory'){
    const fn = LAYER_SHAPES.accessory[item.id];
    group.innerHTML = fn ? fn(item.fill) : '';
  } else {
    group.innerHTML = LAYER_SHAPES[type](item.fill);
  }
}

function renderAllLayers(){
  ['bottom','top','shoes','accessory'].forEach(renderLayer);
}

function renderRails(){
  Object.keys(ITEMS).forEach(type => {
    const rail = document.getElementById(`rail-${type}`);
    rail.innerHTML = '';
    ITEMS[type].forEach(item => {
      const card = document.createElement('button');
      card.className = 'item-card';
      card.dataset.id = item.id;
      card.dataset.color = item.color;
      if(state.outfit[type] === item.id) card.classList.add('selected');
      if(state.colorFilter !== 'all' && item.color !== state.colorFilter){
        card.classList.add('filtered-out');
      }
      card.innerHTML = `
        <div class="item-swatch" style="background:${item.fill}"></div>
        <span class="item-name">${item.name}</span>
      `;
      card.addEventListener('click', () => selectItem(type, item.id));
      rail.appendChild(card);
    });
  });
}

function renderSummary(){
  const entries = Object.entries(state.outfit).filter(([,v]) => v);
  if(entries.length === 0){
    summaryTags.innerHTML = '<span class="tag tag-empty">Pick a piece to begin</span>';
    return;
  }
  summaryTags.innerHTML = entries.map(([type, id]) => {
    const item = ITEMS[type].find(i => i.id === id);
    return `<span class="tag"><span class="tag-swatch" style="background:${item.fill}"></span>${item.name}</span>`;
  }).join('');
}

function renderSuggestion(type, item){
  if(!item || !item.pairs || item.pairs.length === 0){
    suggestionText.textContent = 'Choose an item and we\u2019ll suggest a match.';
    suggestionActions.innerHTML = '';
    return;
  }
  suggestionText.textContent = `${item.name} looks great with these picks — tap to add.`;
  suggestionActions.innerHTML = '';
  item.pairs.forEach(pairId => {
    const pairItem = findItemById(pairId);
    if(!pairItem) return;
    const chip = document.createElement('button');
    chip.className = 'suggestion-chip';
    chip.textContent = pairItem.item.name;
    chip.addEventListener('click', () => selectItem(pairItem.type, pairItem.item.id));
    suggestionActions.appendChild(chip);
  });
}

function findItemById(id){
  for(const type of Object.keys(ITEMS)){
    const item = ITEMS[type].find(i => i.id === id);
    if(item) return { type, item };
  }
  return null;
}

/* ---------- Interactions ---------- */
function selectItem(type, id){
  // toggle off if already selected
  state.outfit[type] = (state.outfit[type] === id) ? null : id;
  renderAllLayers();
  renderRails();
  renderSummary();

  if(state.outfit[type]){
    const item = ITEMS[type].find(i => i.id === id);
    renderSuggestion(type, item);
  } else {
    renderSuggestion(type, null);
  }
}

function setAvatar(style){
  state.avatar = style;
  document.querySelectorAll('.avatar-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.avatar === style);
  });
  renderBase();
  renderAllLayers();
}

function setColorFilter(color){
  state.colorFilter = color;
  document.querySelectorAll('.swatch').forEach(s => {
    s.classList.toggle('active', s.dataset.color === color);
  });
  renderRails();
}

function applyLook(look){
  state.outfit = { top:look.top, bottom:look.bottom, shoes:look.shoes, accessory:look.accessory };
  renderAllLayers();
  renderRails();
  renderSummary();
  suggestionText.textContent = `"${look.label}" applied — feel free to swap any piece.`;
  suggestionActions.innerHTML = '';
}

function resetOutfit(){
  state.outfit = { top:null, bottom:null, shoes:null, accessory:null };
  renderAllLayers();
  renderRails();
  renderSummary();
  renderSuggestion(null, null);
}

/* ---------- Event bindings ---------- */
document.querySelectorAll('.avatar-btn').forEach(btn => {
  btn.addEventListener('click', () => setAvatar(btn.dataset.avatar));
});

document.querySelectorAll('#colorFilters .swatch').forEach(sw => {
  sw.addEventListener('click', () => setColorFilter(sw.dataset.color));
});

document.getElementById('resetOutfit').addEventListener('click', resetOutfit);

document.getElementById('completeLookBtn').addEventListener('click', () => {
  const look = LOOKS[Math.floor(Math.random() * LOOKS.length)];
  applyLook(look);
});

document.getElementById('quickSwapBtn').addEventListener('click', () => {
  state.lookIndex = (state.lookIndex + 1) % LOOKS.length;
  applyLook(LOOKS[state.lookIndex]);
});

/* Mobile nav toggle */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

/* ---------- "AJAX" — simulated async data fetch for stats ----------
   No backend exists; this demonstrates how the frontend would request
   data (e.g. live outfit-preview counters) asynchronously and update
   the UI without a page reload. Uses a local Promise to mimic an
   XMLHttpRequest/fetch round trip. ---------- */
function fetchPlatformStats(){
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        previews: 12000 + Math.floor(Math.random() * 500),
        returnReduction: 86,
        rating: 4.9
      });
    }, 600);
  });
}

async function hydrateStats(){
  try{
    const data = await fetchPlatformStats();
    const statNums = document.querySelectorAll('.stat-num');
    if(statNums[0]) statNums[0].textContent = `${(data.previews/1000).toFixed(1)}k+`;
    if(statNums[1]) statNums[1].textContent = `${data.returnReduction}%`;
    if(statNums[2]) statNums[2].textContent = `${data.rating}\u2605`;
  } catch(err){
    console.warn('Stats unavailable, showing defaults.', err);
  }
}

/* ---------- Init ---------- */
renderBase();
renderRails();
renderAllLayers();
renderSummary();
renderSuggestion(null, null);
hydrateStats();