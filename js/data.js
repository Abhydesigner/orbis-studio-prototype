// Structured content extracted faithfully from studio.orbismedia.ca/home & subpages

export const BENTO_MODELS = [
  {
    id: 'seedance-2-6',
    name: 'Seedance 2.6',
    isNew: true,
    desc: "ByteDance's newest video model",
    href: '#/video?model=seedance-2-6',
    icon: 'wave',
  },
  {
    id: 'seedance-2-6-flash',
    name: 'Seedance 2.6 Flash',
    isNew: true,
    desc: 'Seedance 2.6, faster and cheaper',
    href: '#/video?model=seedance-2-6-flash',
    icon: 'bolt',
  },
  {
    id: 'muse-image-2',
    name: 'Muse Image 2',
    isNew: true,
    desc: "Meta's picture model",
    href: '#/studio?model=muse-image-2',
    icon: 'image',
  },
  {
    id: 'submit-work',
    name: 'Submit your work',
    isNew: false,
    desc: 'Get featured on the home page',
    action: 'submit',
    icon: 'upload',
  },
  {
    id: 'kling-4-5',
    name: 'Kling 4.5',
    isNew: true,
    desc: 'Video up to 45 seconds with sound',
    href: '#/video?model=kling-4-5',
    icon: 'film',
  },
  {
    id: 'nano-banana-3',
    name: 'Nano Banana 3',
    isNew: true,
    desc: "Google's newest picture model",
    href: '#/studio?model=nano-banana-3',
    icon: 'image',
  },
];

export const MOVIE_POSTERS = [
  { title: 'The Last Light', subtitle: 'A film by you', badge: '', variant: 'lastlight' },
  { title: 'Stormkeeper', subtitle: 'Directed with Orbis', badge: 'AI MOVIE', variant: 'stormkeeper' },
  { title: 'Harbour', subtitle: 'Season one · 6 episodes', badge: 'AI TV SHOW', variant: 'harbour' },
  { title: 'Run', subtitle: 'Original short', badge: '', variant: 'run' },
];

export const CLONEJUTSU_ITEMS = [
  { title: 'elevator look', aspect: '3/4', mode: 'genjutsu-swap', palette: ['#1d2b32', '#39ff6a', '#0c1012'], motif: 'vertical-beam' },
  { title: 'night wheelie', aspect: '4/5', mode: 'genjutsu-motion', palette: ['#0f1626', '#ff5e5e', '#08090a'], motif: 'speed-lines' },
  { title: 'walk through fire', aspect: '3/4', mode: 'genjutsu-swap', palette: ['#2f1108', '#ff8c2b', '#0b0604'], motif: 'embers' },
  { title: 'storm drive', aspect: '16/11', mode: 'genjutsu-swap', photo: './assets/mclaren.jpg', filter: 'contrast(1.2) saturate(0.7) hue-rotate(15deg)' },
  { title: 'floor workout', aspect: '4/5', mode: 'genjutsu-motion', palette: ['#13181a', '#7fe3ff', '#090b0d'], motif: 'studio-floor' },
  { title: 'rooftop balance', aspect: '3/4', mode: 'genjutsu-motion', palette: ['#202438', '#f5b041', '#0c0e17'], motif: 'horizon-ring' },
  { title: 'crown on the court', aspect: '4/5', mode: 'genjutsu-swap', palette: ['#241b0a', '#ffd25a', '#0a0906'], motif: 'crown-glow' },
  { title: 'locker room', aspect: '16/10', mode: 'genjutsu-swap', palette: ['#111c21', '#51d9ff', '#070a0d'], motif: 'spot-grid' },
  { title: 'dunk on him', aspect: '3/4', mode: 'genjutsu-motion', palette: ['#2a1414', '#ff643c', '#0b0707'], motif: 'hoop-arc' },
  { title: 'supercar arrival', aspect: '16/10', mode: 'genjutsu-swap', photo: './assets/mclaren.jpg', filter: 'contrast(1.1) brightness(1.06)' },
  { title: 'truck jump', aspect: '16/11', mode: 'genjutsu-motion', palette: ['#2a2013', '#ffbf54', '#0e0b08'], motif: 'dust-plume' },
  { title: 'fez on the court', aspect: '4/5', mode: 'genjutsu-swap', palette: ['#2e101c', '#ff5478', '#0c0608'], motif: 'court-lines' },
  { title: 'walk the red carpet', aspect: '3/4', mode: 'genjutsu-swap', palette: ['#2b0d13', '#ff3b5c', '#090406'], motif: 'flashbulbs' },
  { title: 'toy car → real car', aspect: '16/10', mode: 'genjutsu-swap', photo: './assets/mclaren.jpg', filter: 'saturate(1.35) contrast(1.08) hue-rotate(-14deg)' },
  { title: 'make it rain', aspect: '3/4', mode: 'genjutsu-motion', palette: ['#0c2414', '#39ff6a', '#060c08'], motif: 'confetti' },
  { title: 'cape walk', aspect: '4/5', mode: 'genjutsu-swap', palette: ['#141624', '#b8c4ff', '#08090d'], motif: 'wind-sweep' },
  { title: 'sit with a bear', aspect: '4/3', mode: 'genjutsu-swap', palette: ['#1a1e16', '#9cd47b', '#0a0b09'], motif: 'pine-mist' },
  { title: 'dance it out', aspect: '3/4', mode: 'genjutsu-motion', palette: ['#221226', '#f280c8', '#09060b'], motif: 'neon-wave' },
  { title: 'show the stack', aspect: '4/5', mode: 'genjutsu-swap', palette: ['#0c2116', '#39ff6a', '#060b08'], motif: 'prism-stack' },
  { title: 'dance on stage', aspect: '3/4', mode: 'genjutsu-motion', palette: ['#0c1c29', '#4de4ff', '#07090d'], motif: 'stage-beams' },
  { title: 'unload the cash', aspect: '16/11', mode: 'genjutsu-swap', palette: ['#102117', '#56f588', '#070a08'], motif: 'laser-grid' },
  { title: 'studio session', aspect: '4/5', mode: 'genjutsu-motion', photo: './assets/presenter.jpg', filter: 'contrast(1.1) saturate(0.95)' },
  { title: 'fan the cash', aspect: '4/5', mode: 'genjutsu-swap', palette: ['#17241a', '#7eff9a', '#080b08'], motif: 'radial-fan' },
];

export const AVATAR_LIST = [
  { name: 'Maya', role: 'Editorial · Lifestyle', photo: './assets/presenter.jpg', filter: 'saturate(1.05)' },
  { name: 'Leo', role: 'Cinema · Action', palette: ['#182330', '#60c4ff', '#e0b08c'], hair: '#1d1613' },
  { name: 'Ama', role: 'Beauty · Fragrance', palette: ['#2d1b20', '#ffb5a0', '#7e4a35'], hair: '#141010' },
  { name: 'Theo', role: 'Tech · Keynote', palette: ['#1b211f', '#39ff6a', '#d7a98c'], hair: '#2c221d' },
  { name: 'Ruth', role: 'Fashion · Luxury', palette: ['#282018', '#f0cf99', '#c48d6d'], hair: '#694a34' },
  { name: 'Ines', role: 'Commercial · Host', palette: ['#14242b', '#7be8ff', '#cf9a79'], hair: '#1a1515' },
  { name: 'Kai', role: 'Streetwear · Sport', palette: ['#1f1c26', '#ffc266', '#b8825e'], hair: '#151212' },
];

export const VIDEO_SHOWCASE = [
  { prompt: 'a surfer inside a barrel at Pipeline', aspect: '16/10', model: 'seedance-2', variant: 'surfer' },
  { prompt: 'an F-150 on a cliff, top down', aspect: '3/4', model: 'seedance-2', variant: 'clifftruck' },
  { prompt: 'an eagle over the Alps', aspect: '16/10', model: 'kling-4-5', variant: 'eagle' },
  { prompt: 'a hummingbird at sunset', aspect: '4/5', model: 'muse-video-2', variant: 'hummingbird' },
  { prompt: 'perfume bursts into rose petals', aspect: '3/4', model: 'seedance-2-6', variant: 'perfume' },
  { prompt: 'honey on pancakes, Paris café', aspect: '4/5', model: 'seedance-2', variant: 'honey' },
  { prompt: 'this is real??', aspect: '3/4', model: 'kling-4-5', variant: 'surreal' },
  { prompt: 'a black hole, slow push in', aspect: '16/10', model: 'muse-video-2', variant: 'blackhole' },
  { prompt: 'anime, Tokyo train at sunset', aspect: '16/10', model: 'seedance-2-6', variant: 'tokyo' },
  { prompt: 'camel coat, Brooklyn rooftop, golden hour', aspect: '3/4', model: 'seedance-2', variant: 'brooklyn' },
];

export const PICTURES_SHOWCASE = [
  { title: 'Against the sky', slug: 'against-the-sky', category: 'Footwear', aspect: '3/4', palette: ['#173654', '#72b8ff', '#f3e5d8'], motif: 'sky-arc' },
  { title: 'Citrus and terracotta', slug: 'citrus-and-terracotta', category: 'Skincare', aspect: '3/4', photo: './assets/serum.jpg', filter: 'contrast(1.06) saturate(1.1)' },
  { title: 'Black lens portrait', slug: 'black-lens-portrait', category: 'Eyewear', aspect: '4/5', palette: ['#121417', '#d8e0e8', '#2a2e33'], motif: 'eyewear' },
  { title: 'Charcoal rock', slug: 'charcoal-rock', category: 'Fragrance', aspect: '3/4', palette: ['#16181a', '#a8b3bd', '#08090a'], motif: 'monolith' },
  { title: 'Bottle on the track', slug: 'bottle-on-the-track', category: 'Food & Drink', aspect: '4/5', palette: ['#2f1612', '#ff6e42', '#100807'], motif: 'track-lanes' },
  { title: 'Cap in silhouette', slug: 'cap-in-silhouette', category: 'Headwear', aspect: '3/4', palette: ['#1b1e24', '#ff4757', '#090a0c'], motif: 'silhouette-cap' },
  { title: 'Gel mid-run', slug: 'gel-mid-run', category: 'Supplements', aspect: '4/5', palette: ['#0c2414', '#39ff6a', '#060c07'], motif: 'splash-drop' },
  { title: 'Courtside can', slug: 'courtside-can', category: 'Food & Drink', aspect: '3/4', palette: ['#13241d', '#54ff9d', '#090f0c'], motif: 'can-condense' },
  { title: 'Gel droplets', slug: 'gel-droplets', category: 'Skincare', aspect: '1/1', palette: ['#10262b', '#66f2ff', '#070f12'], motif: 'droplets' },
  { title: 'Dappled light ring', slug: 'dappled-light-ring', category: 'Jewelry', aspect: '4/5', palette: ['#261f16', '#f2cf7e', '#0d0b08'], motif: 'gold-ring' },
  { title: 'Black ripples', slug: 'black-ripples', category: 'Tech', aspect: '16/11', palette: ['#0e1214', '#9ab0bf', '#050607'], motif: 'ripples' },
  { title: 'Floating fleece', slug: 'floating-fleece', category: 'Apparel', aspect: '3/4', palette: ['#1f211c', '#d5d2c5', '#0b0c0a'], motif: 'drape' },
];

export const TEMPLATE_CATEGORIES = [
  'All',
  'Accessories',
  'Apparel',
  'Bags',
  'Eyewear',
  'Food & Drink',
  'Footwear',
  'Fragrance',
  'Furniture',
  'Headwear',
  'Jewelry',
  'Makeup',
  'Skincare',
  'Supplements',
  'Tech',
  'Watches',
];

export const TEMPLATES_LIBRARY = [
  ...PICTURES_SHOWCASE.map((p, i) => ({
    ...p,
    id: `tpl-${i}`,
    saved: i % 4 === 0,
    made: i % 5 === 0,
  })),
  { title: 'Neon splash sneaker', slug: 'neon-splash-sneaker', category: 'Footwear', aspect: '4/5', palette: ['#09120c', '#39ff6a', '#050705'], motif: 'sneaker-splash', saved: true, made: false },
  { title: 'Sculpted leather tote', slug: 'sculpted-leather-tote', category: 'Bags', aspect: '3/4', palette: ['#261b16', '#d8a682', '#0d0907'], motif: 'drape', saved: false, made: true },
  { title: 'Chronograph macro', slug: 'chronograph-macro', category: 'Watches', aspect: '1/1', palette: ['#14161a', '#e8edf2', '#07080a'], motif: 'gold-ring', saved: true, made: false },
  { title: 'Velvet lip gloss', slug: 'velvet-lip-gloss', category: 'Makeup', aspect: '3/4', palette: ['#2d0f18', '#ff6b93', '#0d0508'], motif: 'droplets', saved: false, made: false },
  { title: 'Travertine lounge chair', slug: 'travertine-lounge-chair', category: 'Furniture', aspect: '4/3', palette: ['#241f1a', '#dfd0bb', '#0c0a08'], motif: 'monolith', saved: false, made: false },
  { title: 'Matte titanium earbuds', slug: 'matte-titanium-earbuds', category: 'Tech', aspect: '1/1', palette: ['#121619', '#6cf2ff', '#07090b'], motif: 'ripples', saved: true, made: true },
  { title: 'Minimal steel cuff', slug: 'minimal-steel-cuff', category: 'Accessories', aspect: '3/4', palette: ['#191c20', '#cdd6de', '#090a0c'], motif: 'eyewear', saved: false, made: false },
  { title: 'Morning ritual dropper', slug: 'morning-ritual-dropper', category: 'Skincare', aspect: '3/4', photo: './assets/serum.jpg', filter: 'brightness(1.04) contrast(1.08)', saved: true, made: false },
];

export const STUDIO_MODELS = [
  { id: 'minimax-h3-image', name: 'MiniMax H3 Image', cost: 0.01, tag: 'Fast' },
  { id: 'muse-image-2', name: 'Muse Image 2', cost: 0.03, tag: 'New' },
  { id: 'nano-banana-3', name: 'Nano Banana 3', cost: 0.04, tag: 'New' },
  { id: 'krea-3', name: 'Krea 3', cost: 0.02, tag: 'Free 1st' },
  { id: 'flux-pro-2', name: 'Flux Pro 2', cost: 0.05, tag: 'Ultra' },
];

export const VIDEO_MODELS = [
  { id: 'seedance-2-5-flash', name: 'Seedance 2.5 Flash', costPerSec: 0.204, tag: 'Default' },
  { id: 'muse-video-2', name: 'Muse Video 2', costPerSec: 0.28, tag: 'New' },
  { id: 'seedance-2-6', name: 'Seedance 2.6', costPerSec: 0.31, tag: 'New' },
  { id: 'seedance-2-6-flash', name: 'Seedance 2.6 Flash', costPerSec: 0.16, tag: 'New' },
  { id: 'kling-4-5', name: 'Kling 4.5 (with sound)', costPerSec: 0.35, tag: '45s max' },
  { id: 'genjutsu-swap', name: 'Clonejutsu Swap', costPerSec: 0.26, tag: 'Motion' },
  { id: 'genjutsu-motion', name: 'Clonejutsu Motion', costPerSec: 0.22, tag: 'Motion' },
];

export const STORYBOARD_SCENES = [
  { num: 1, title: 'Establishing twilight exterior', duration: '4.0s', shot: 'Slow drone push-in', desc: 'Golden hour architectural facade reflecting warm interior lighting.' },
  { num: 2, title: 'Threshold entry', duration: '3.2s', shot: 'Steadicam glide', desc: 'Smooth forward tracking shot through glass pivot door into main living space.' },
  { num: 3, title: 'Hero detail cut', duration: '2.5s', shot: 'Macro rack focus', desc: 'Soft sunlight crossing travertine island and linen textures.' },
  { num: 4, title: 'Horizon reveal', duration: '4.8s', shot: 'Crane pull-back', desc: 'Floor-to-ceiling patio opening onto dusk skyline vista.' },
];

export const AUDIO_PRESETS = [
  { title: 'Cinema Voiceover — Warm', kind: 'Voice', duration: '0:18', cost: '$0.02' },
  { title: 'Midnight Synth Tension', kind: 'Music', duration: '1:00', cost: '$0.05' },
  { title: 'Supercar Turbo Pass-By', kind: 'SFX', duration: '0:04', cost: '$0.01' },
  { title: 'Minimal Product Swoosh', kind: 'SFX', duration: '0:02', cost: '$0.01' },
  { title: 'Lo-Fi Studio Bed', kind: 'Music', duration: '0:45', cost: '$0.04' },
  { title: 'Crisp Narration — Studio', kind: 'Voice', duration: '0:24', cost: '$0.02' },
];
