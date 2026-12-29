// Art-directed procedural SVG visuals & photographic compositions
// Guarantees 100% sharp, instant, zero-404 visuals across every masonry card, poster, and avatar

export function renderMotifArt(palette = ['#141b1e', '#39ff6a', '#08090a'], motif = 'horizon-ring', title = '') {
  const [c1, c2, c3] = palette;
  const uid = `m-${Math.random().toString(36).slice(2, 8)}`;

  const motifs = {
    'vertical-beam': `
      <rect x="44%" y="0" width="12%" height="100%" fill="url(#${uid}-glow)" opacity="0.65"/>
      <rect x="49.5%" y="0" width="2" height="100%" fill="${c2}"/>
      <ellipse cx="50%" cy="72%" rx="26%" ry="12%" fill="${c2}" opacity="0.18"/>
    `,
    'speed-lines': `
      <path d="M-10 82 L110 20" stroke="${c2}" stroke-width="2.4" opacity="0.75"/>
      <path d="M-10 92 L110 38" stroke="#fff" stroke-width="1" opacity="0.45"/>
      <path d="M10 102 L110 56" stroke="${c2}" stroke-width="4" opacity="0.35"/>
      <circle cx="62" cy="54" r="14" fill="none" stroke="${c2}" stroke-width="2" opacity="0.5"/>
    `,
    'embers': `
      <ellipse cx="50" cy="88" rx="45" ry="26" fill="${c2}" opacity="0.48"/>
      <path d="M32 95 Q42 52 50 38 Q58 55 68 95 Z" fill="${c2}" opacity="0.65"/>
      <circle cx="34" cy="40" r="1.8" fill="#ffd9a0"/><circle cx="66" cy="28" r="1.4" fill="#ffd9a0"/>
      <circle cx="52" cy="22" r="1.2" fill="#ffd9a0"/><circle cx="72" cy="54" r="2" fill="${c2}"/>
    `,
    'sneaker-splash': `
      <ellipse cx="50" cy="56" rx="38" ry="28" fill="${c2}" opacity="0.22"/>
      <path d="M12 68 Q28 42 48 52 Q66 28 88 46 Q74 72 52 70 Q32 82 12 68Z" fill="${c2}" opacity="0.88"/>
      <path d="M22 58 L76 48 Q84 54 78 62 L24 66 Z" fill="#f7f9f7"/>
      <path d="M24 65 L77 61 L75 66 L24 69 Z" fill="#d8e0d8"/>
      <circle cx="26" cy="36" r="3" fill="${c2}"/><circle cx="74" cy="30" r="4" fill="${c2}"/>
      <circle cx="84" cy="60" r="2.2" fill="${c2}"/><circle cx="16" cy="50" r="2" fill="${c2}"/>
    `,
    'gold-ring': `
      <circle cx="50" cy="50" r="24" fill="none" stroke="${c2}" stroke-width="6"/>
      <circle cx="50" cy="50" r="24" fill="none" stroke="#fff4cc" stroke-width="1.4" opacity="0.6"/>
      <circle cx="50" cy="26" r="4" fill="#ffffff" opacity="0.85"/>
    `,
    'eyewear': `
      <rect x="18" y="40" width="27" height="19" rx="7" fill="#070809" stroke="${c2}" stroke-width="2.5"/>
      <rect x="55" y="40" width="27" height="19" rx="7" fill="#070809" stroke="${c2}" stroke-width="2.5"/>
      <path d="M45 47 Q50 43 55 47" fill="none" stroke="${c2}" stroke-width="2.5"/>
      <path d="M22 44 L36 55" stroke="#fff" stroke-width="1.5" opacity="0.28"/>
    `,
    'monolith': `
      <polygon points="30,96 42,24 64,18 74,96" fill="url(#${uid}-mono)"/>
      <polygon points="42,24 64,18 58,96 36,96" fill="#2b3036" opacity="0.55"/>
    `,
    'splash-drop': `
      <path d="M50 18 C65 40 74 54 74 67 A24 24 0 1 1 26 67 C26 54 35 40 50 18Z" fill="url(#${uid}-glow)"/>
      <ellipse cx="42" cy="58" rx="5" ry="10" transform="rotate(-18 42 58)" fill="#fff" opacity="0.32"/>
    `,
    'droplets': `
      <circle cx="34" cy="40" r="14" fill="url(#${uid}-glow)" opacity="0.72"/>
      <circle cx="64" cy="58" r="18" fill="url(#${uid}-glow)" opacity="0.6"/>
      <circle cx="52" cy="28" r="8" fill="#fff" opacity="0.35"/>
      <circle cx="30" cy="70" r="6" fill="${c2}" opacity="0.5"/>
    `,
    'ripples': `
      <ellipse cx="50" cy="52" rx="44" ry="18" fill="none" stroke="${c2}" stroke-width="1.2" opacity="0.35"/>
      <ellipse cx="50" cy="52" rx="32" ry="12" fill="none" stroke="${c2}" stroke-width="1.6" opacity="0.5"/>
      <ellipse cx="50" cy="52" rx="18" ry="7" fill="none" stroke="${c2}" stroke-width="2" opacity="0.75"/>
      <ellipse cx="50" cy="52" rx="6" ry="2.6" fill="${c2}"/>
    `,
    'can-condense': `
      <rect x="34" y="20" width="32" height="60" rx="6" fill="url(#${uid}-mono)" stroke="${c2}" stroke-width="1.2"/>
      <ellipse cx="50" cy="20" rx="16" ry="4" fill="#d8e4dc" opacity="0.8"/>
      <path d="M34 48 Q50 40 66 50 L66 64 Q50 56 34 66Z" fill="${c2}" opacity="0.65"/>
    `,
    'sky-arc': `
      <path d="M8 74 Q50 18 92 66" fill="none" stroke="${c2}" stroke-width="5" opacity="0.7"/>
      <rect x="24" y="48" width="52" height="16" rx="8" fill="#f7f5f2" transform="rotate(-14 50 56)"/>
      <circle cx="72" cy="28" r="9" fill="#fff3d1" opacity="0.8"/>
    `,
    'drape': `
      <path d="M22 100 Q34 32 54 22 Q74 36 80 100Z" fill="url(#${uid}-mono)"/>
      <path d="M38 100 Q48 48 56 26" stroke="#fff" stroke-width="1.2" opacity="0.22" fill="none"/>
    `,
  };

  const defaultSvg = `
    <circle cx="50" cy="46" r="28" fill="url(#${uid}-glow)" opacity="0.55"/>
    <ellipse cx="50" cy="52" rx="40" ry="12" fill="none" stroke="${c2}" stroke-width="1.5" opacity="0.65" transform="rotate(-14 50 52)"/>
    <circle cx="50" cy="46" r="10" fill="${c2}" opacity="0.28"/>
  `;

  return `
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${title}" style="inline-size:100%;block-size:100%;display:block">
      <defs>
        <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="${uid}-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="${c2}" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}-mono" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c2}" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="${c3}" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#${uid}-bg)"/>
      ${motifs[motif] || defaultSvg}
      <rect width="100" height="100" fill="url(#${uid}-bg)" opacity="0.08"/>
    </svg>
  `;
}

export function renderVideoSceneArt(variant, label) {
  const scenes = {
    surfer: ['#062c38', '#15a8b8', '#e6fbff', `<path d="M-4 20 Q55 -10 104 45 L104 100 L-4 100Z" fill="#0d5f72"/><path d="M-4 45 Q42 12 72 62 Q40 42 -4 72Z" fill="#29d3dd" opacity="0.72"/><path d="M12 68 Q40 40 66 78" fill="none" stroke="#fff" stroke-width="3" opacity="0.8"/>`],
    clifftruck: ['#1e2629', '#c48f5a', '#0c1012', `<polygon points="0,0 44,0 32,100 0,100" fill="#3b3329"/><path d="M40 0 L68 0 L52 100 L30 100Z" fill="#5e5244"/><rect x="44" y="42" width="12" height="22" rx="3" fill="#e65132" transform="rotate(-8 50 53)"/><path d="M68 0 L100 0 L100 100 L52 100Z" fill="#0c2026"/>`],
    eagle: ['#17273b', '#dce8f2', '#0b121c', `<polygon points="0,100 22,52 46,72 72,38 100,68 100,100" fill="#253b52"/><polygon points="22,52 30,62 16,66" fill="#eef4fa" opacity="0.8"/><path d="M26 32 Q42 18 52 34 Q64 16 80 30 Q62 32 52 44 Q42 32 26 32Z" fill="#121417"/>`],
    hummingbird: ['#3d1629', '#ff9a4a', '#160912', `<circle cx="72" cy="70" r="30" fill="#ffb86c" opacity="0.6"/><ellipse cx="48" cy="48" rx="16" ry="7" fill="#39ff6a" opacity="0.75" transform="rotate(-24 48 48)"/><path d="M36 42 L14 34" stroke="#f6f7f8" stroke-width="1.5"/>`],
    perfume: ['#290f19', '#ff7096', '#0e060a', `<rect x="38" y="34" width="24" height="36" rx="5" fill="#f7e3e8" opacity="0.9"/><rect x="44" y="24" width="12" height="10" rx="2" fill="#d9b372"/><circle cx="24" cy="36" r="8" fill="#ff4d7d" opacity="0.75"/><circle cx="76" cy="54" r="10" fill="#ff7aa2" opacity="0.7"/><circle cx="66" cy="26" r="6" fill="#ffb3c6" opacity="0.8"/>`],
    honey: ['#2e1d0b', '#ffc145', '#140c05', `<ellipse cx="50" cy="74" rx="34" ry="12" fill="#e6b065"/><ellipse cx="50" cy="64" rx="32" ry="11" fill="#d99442"/><ellipse cx="50" cy="55" rx="30" ry="10" fill="#f2be6b"/><path d="M46 0 L54 0 L52 58 Q48 64 46 58Z" fill="#ffaa1a" opacity="0.9"/>`],
    surreal: ['#101c18', '#39ff6a', '#060a09', `<circle cx="50" cy="48" r="24" fill="none" stroke="#39ff6a" stroke-width="2" opacity="0.8"/><polygon points="50,16 74,72 26,72" fill="#39ff6a" opacity="0.22"/><circle cx="50" cy="48" r="7" fill="#fff"/>`],
    blackhole: ['#08060c', '#ff9e4a', '#030305', `<ellipse cx="50" cy="50" rx="44" ry="12" fill="#ff9e4a" opacity="0.45" transform="rotate(-10 50 50)"/><ellipse cx="50" cy="50" rx="34" ry="8" fill="#ffe1a8" opacity="0.85" transform="rotate(-10 50 50)"/><circle cx="50" cy="50" r="17" fill="#000" stroke="#ffb366" stroke-width="2"/>`],
    tokyo: ['#2b1433', '#ff7a5c', '#0e0b1a', `<circle cx="50" cy="42" r="22" fill="#ff8f5c" opacity="0.8"/><rect x="0" y="62" width="100" height="38" fill="#120c20"/><rect x="8" y="54" width="84" height="10" rx="2" fill="#2c2440"/><rect x="16" y="56" width="12" height="5" fill="#ffd98a"/><rect x="34" y="56" width="12" height="5" fill="#ffd98a"/><rect x="52" y="56" width="12" height="5" fill="#ffd98a"/>`],
    brooklyn: ['#2e1d10', '#f7be6d', '#140f0b', `<rect x="0" y="72" width="100" height="28" fill="#14100d"/><rect x="10" y="42" width="18" height="32" fill="#211812"/><rect x="74" y="34" width="22" height="40" fill="#211812"/><circle cx="50" cy="52" r="18" fill="#f7be6d" opacity="0.55"/><path d="M40 94 L44 50 Q50 42 56 50 L60 94Z" fill="#a87544"/>`],
  };

  const [c1, c2, c3, body] = scenes[variant] || scenes.blackhole;
  const uid = `v-${variant}`;
  return `
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" style="inline-size:100%;block-size:100%;display:block">
      <defs>
        <linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="65%" stop-color="${c2}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#${uid})"/>
      ${body}
    </svg>
  `;
}

export function renderMoviePoster(poster) {
  const palettes = {
    lastlight: ['#172b28', '#f5d27a', '#091110', '<circle cx="50" cy="36" r="16" fill="#ffd26a" opacity="0.8"/><path d="M0 78 L30 56 L58 70 L84 48 L100 68 L100 100 L0 100Z" fill="#0d1917"/>'],
    stormkeeper: ['#101c2e', '#7fd4ff', '#070b14', '<path d="M52 10 L36 46 L52 46 L42 78" fill="none" stroke="#c8f0ff" stroke-width="2.5"/><path d="M0 72 Q50 58 100 72 L100 100 L0 100Z" fill="#0b1522"/>'],
    harbour: ['#1d262c', '#ffb673', '#0b1014', '<circle cx="62" cy="30" r="12" fill="#ffd19e" opacity="0.65"/><rect x="0" y="64" width="100" height="36" fill="#0e161d"/><rect x="20" y="48" width="18" height="22" fill="#182229"/>'],
    run: ['#132418', '#39ff6a', '#060a07', '<path d="M0 84 L100 24" stroke="#39ff6a" stroke-width="4" opacity="0.45"/><path d="M18 90 L70 40" stroke="#fff" stroke-width="1.5" opacity="0.3"/>'],
  };
  const [c1, c2, c3, art] = palettes[poster.variant] || palettes.lastlight;
  const uid = `p-${poster.variant}`;
  return `
    <div class="poster-card" style="background:${c3}">
      ${poster.badge ? `<span class="poster-badge ${poster.badge.includes('TV') ? 'is-tv' : ''}">${poster.badge}</span>` : ''}
      <svg viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" style="inline-size:100%;block-size:100%;display:block" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c3}"/>
          </linearGradient>
        </defs>
        <rect width="100" height="140" fill="url(#${uid})"/>
        ${art}
      </svg>
      <div style="position:absolute;inset-inline:0;bottom:0;padding:12px 10px 10px;background:linear-gradient(to top,rgba(0,0,0,0.92),transparent)">
        <p style="margin:0;font-family:var(--font-display);font-size:13px;font-weight:700;text-transform:uppercase;color:#fff;line-height:1.05">${poster.title}</p>
        <p style="margin:3px 0 0;font-size:9.5px;color:rgba(255,255,255,0.72)">${poster.subtitle}</p>
      </div>
    </div>
  `;
}

export function renderAvatarArt(avatar) {
  if (avatar.photo) {
    return `<img src="${avatar.photo}" alt="${avatar.name} AI avatar" loading="lazy" width="240" height="320" style="inline-size:100%;block-size:100%;object-fit:cover;filter:${avatar.filter || 'none'}">`;
  }
  const [bg, accent, skin] = avatar.palette;
  const uid = `av-${avatar.name.toLowerCase()}`;
  return `
    <svg viewBox="0 0 100 133" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${avatar.name} AI avatar" style="inline-size:100%;block-size:100%;display:block">
      <defs>
        <radialGradient id="${uid}" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${bg}"/>
        </radialGradient>
      </defs>
      <rect width="100" height="133" fill="url(#${uid})"/>
      <ellipse cx="50" cy="118" rx="34" ry="30" fill="#17191c"/>
      <ellipse cx="50" cy="54" rx="21" ry="25" fill="${avatar.hair}"/>
      <ellipse cx="50" cy="57" rx="16.5" ry="21" fill="${skin}"/>
      <path d="M33 50 Q50 31 67 50 Q58 38 42 42Z" fill="${avatar.hair}"/>
      <circle cx="44" cy="57" r="1.7" fill="#1a1715"/>
      <circle cx="56" cy="57" r="1.7" fill="#1a1715"/>
      <path d="M45 67 Q50 71 55 67" fill="none" stroke="#7d4a3a" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `;
}

export function renderIconSvg(name) {
  const icons = {
    wave: '<path d="M2 12c2-6 4 6 6 0s4 6 6 0 4 6 6 0"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    upload: '<path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    film: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 12h20"/>',
  };
  return `<svg class="bento-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.image}</svg>`;
}

export function renderRealEstateArt() {
  return `
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Modern architectural home listing tour" style="inline-size:100%;block-size:100%;display:block">
      <defs>
        <linearGradient id="re-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#172330"/>
          <stop offset="55%" stop-color="#3c4c57"/>
          <stop offset="100%" stop-color="#c48a5b"/>
        </linearGradient>
      </defs>
      <rect width="160" height="100" fill="url(#re-sky)"/>
      <rect x="0" y="72" width="160" height="28" fill="#131a1c"/>
      <rect x="18" y="34" width="124" height="40" fill="#1e2226"/>
      <rect x="12" y="28" width="136" height="8" fill="#2c3138"/>
      <rect x="26" y="42" width="38" height="28" fill="#ffd99a" opacity="0.72"/>
      <rect x="72" y="42" width="44" height="28" fill="#ffd99a" opacity="0.62"/>
      <rect x="122" y="42" width="14" height="32" fill="#0d1114"/>
      <rect x="28" y="78" width="84" height="12" rx="2" fill="#264b59" opacity="0.75"/>
      <line x1="28" y1="84" x2="112" y2="84" stroke="#85e0ff" stroke-width="0.6" opacity="0.5"/>
    </svg>
  `;
}

export function renderEditCapSvg(navy = false) {
  const capColor = navy ? '#1b2b4a' : '#d62f3a';
  const capShade = navy ? '#101b30' : '#961c25';
  const capHi = navy ? '#355080' : '#f25761';
  return `
    <svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${navy ? 'Edited navy baseball cap' : 'Original red baseball cap'}" style="inline-size:100%;block-size:100%;display:block">
      <defs>
        <linearGradient id="ec-bg-${navy}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c3035"/>
          <stop offset="100%" stop-color="#191b1f"/>
        </linearGradient>
      </defs>
      <rect width="100" height="125" fill="url(#ec-bg-${navy})"/>
      <path d="M16 125 Q24 88 50 84 Q76 88 84 125Z" fill="#141618"/>
      <rect x="43" y="74" width="14" height="18" rx="5" fill="#c99374"/>
      <ellipse cx="50" cy="57" rx="18" ry="22" fill="#d8a282"/>
      <circle cx="43.5" cy="57" r="1.8" fill="#1d1816"/>
      <circle cx="56.5" cy="57" r="1.8" fill="#1d1816"/>
      <path d="M44 68 Q50 72 56 68" fill="none" stroke="#854f3d" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Baseball Cap -->
      <path d="M28 48 Q28 24 50 24 Q72 24 72 48 Z" fill="${capColor}"/>
      <path d="M36 28 Q50 22 64 28 Q58 39 42 39Z" fill="${capHi}" opacity="0.35"/>
      <path d="M25 46 Q50 40 79 49 Q66 54 31 52 Z" fill="${capShade}"/>
      <circle cx="50" cy="24" r="2.2" fill="${capShade}"/>
    </svg>
  `;
}
