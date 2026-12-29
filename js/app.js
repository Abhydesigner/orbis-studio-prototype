import {
  CLONEJUTSU_ITEMS,
  VIDEO_SHOWCASE,
  PICTURES_SHOWCASE,
  TEMPLATES_LIBRARY,
  STUDIO_MODELS,
} from './data.js';
import { renderMotifArt, renderVideoSceneArt } from './art.js';
import { renderHomeView } from './views-home.js';
import {
  renderStudioView,
  renderVideoView,
  renderTemplatesView,
  renderMarketingView,
  renderFilmmakingView,
  renderStoryboardView,
  renderTimelineView,
  renderAudioView,
  renderAssetsView,
  renderCanvasView,
} from './views-apps.js';

const appEl = document.getElementById('app');
const toastRegion = document.getElementById('toast-region');
const welcomeModal = document.getElementById('welcome-modal');
const authModal = document.getElementById('auth-modal');
const submitModal = document.getElementById('submit-modal');
const detailModal = document.getElementById('detail-modal');
const mobileDrawer = document.getElementById('mobile-drawer');
const cookieBanner = document.getElementById('cookie-banner');

let demoUser = JSON.parse(localStorage.getItem('orbis_demo_user') || 'null');
let authMode = 'signup';
let motionPaused = false;

/* ---------- Toast helper ---------- */
function showToast(message) {
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.textContent = message;
  toastRegion.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3200);
}

/* ---------- Native dialog helpers ---------- */
function wireDialogBackdropFallback(dialog) {
  if (!dialog) return;
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
}
[welcomeModal, authModal, submitModal, detailModal, mobileDrawer].forEach(wireDialogBackdropFallback);

function openAuthModal(mode = 'signup') {
  authMode = mode;
  updateAuthModalUI();
  if (mobileDrawer.open) mobileDrawer.close();
  if (!authModal.open) authModal.showModal();
}

function updateAuthModalUI() {
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const title = document.getElementById('auth-title');
  const sub = document.getElementById('auth-sub');
  const pwWrap = document.getElementById('auth-password-wrap');
  const pwInput = document.getElementById('auth-password');
  const submitBtn = document.getElementById('auth-submit-btn');

  tabLogin.setAttribute('aria-selected', String(authMode === 'login'));
  tabSignup.setAttribute('aria-selected', String(authMode === 'signup'));

  if (authMode === 'login') {
    title.textContent = 'Welcome back';
    sub.textContent = 'Log in to access your generations and credits.';
    pwWrap.hidden = false;
    pwInput.required = true;
    pwInput.autocomplete = 'current-password';
    submitBtn.textContent = 'Log in';
  } else if (authMode === 'forgot') {
    title.textContent = 'Reset your password';
    sub.textContent = "We'll send a password reset link (simulated in demo mode).";
    pwWrap.hidden = true;
    pwInput.required = false;
    submitBtn.textContent = 'Send reset link';
  } else {
    title.textContent = 'Create your account';
    sub.textContent = 'Start with your first Krea 3 generation free.';
    pwWrap.hidden = false;
    pwInput.required = true;
    pwInput.autocomplete = 'new-password';
    submitBtn.textContent = 'Create free account';
  }
}

function renderAuthHeaderState() {
  const authPill = document.querySelector('.auth-pill');
  if (!authPill) return;
  if (demoUser) {
    const initial = (demoUser.email || 'U')[0].toUpperCase();
    authPill.innerHTML = `
      <button type="button" class="user-pill-badge" id="user-logout-btn" title="Click to sign out (demo)">
        <span class="user-avatar-dot">${initial}</span>
        <span>${demoUser.name}</span>
        <span class="user-credits">$${demoUser.credits.toFixed(2)}</span>
      </button>
    `;
    document.getElementById('user-logout-btn')?.addEventListener('click', () => {
      demoUser = null;
      localStorage.removeItem('orbis_demo_user');
      renderAuthHeaderState();
      showToast('Signed out of demo session.');
    });
  } else {
    authPill.innerHTML = `
      <button type="button" class="auth-login-btn" data-open-auth="login">Log in</button>
      <button type="button" class="auth-signup-btn" data-open-auth="signup">Sign up</button>
    `;
  }
}

function openDetailModal(kind, index) {
  let media = '';
  let eyebrow = '';
  let title = '';
  let desc = '';
  let ctaHref = '#/studio';
  let ctaLabel = 'Open in Studio';

  if (kind === 'clone') {
    const item = CLONEJUTSU_ITEMS[index];
    media = item.photo
      ? `<img src="${item.photo}" alt="${item.title}" style="filter:${item.filter || 'none'}">`
      : renderMotifArt(item.palette, item.motif, item.title);
    eyebrow = 'CLONEJUTSU PRESET';
    title = item.title;
    desc = `Model: ${item.mode}. Swap your subject or product into this motion reference.`;
    ctaHref = `#/video?model=${item.mode}&prompt=${encodeURIComponent(item.title)}`;
    ctaLabel = 'Recreate in Video';
  } else if (kind === 'video') {
    const item = VIDEO_SHOWCASE[index];
    media = renderVideoSceneArt(item.variant, item.prompt);
    eyebrow = `VIDEO · ${item.model.toUpperCase()}`;
    title = item.prompt;
    desc = 'Pre-fills this cinematic shot prompt in the Video Studio with live cost estimation.';
    ctaHref = `#/video?model=${item.model}&prompt=${encodeURIComponent(item.prompt)}`;
    ctaLabel = 'Use prompt in Video';
  } else if (kind === 'picture' || kind === 'template') {
    const list = kind === 'template' ? TEMPLATES_LIBRARY : PICTURES_SHOWCASE;
    const item = list[index];
    media = item.photo
      ? `<img src="${item.photo}" alt="${item.title}" style="filter:${item.filter || 'none'}">`
      : renderMotifArt(item.palette, item.motif, item.title);
    eyebrow = `TEMPLATE · ${item.category.toUpperCase()}`;
    title = item.title;
    desc = 'Drop your product photo into this studio template—no prompt writing or model picker required.';
    ctaHref = `#/studio?prompt=${encodeURIComponent(`${item.title} editorial product photography, ${item.category}`)}`;
    ctaLabel = 'Recreate in Studio';
  }

  document.getElementById('detail-modal-body').innerHTML = `
    <div class="detail-media">${media}</div>
    <div class="detail-info">
      <div>
        <p class="eyebrow">${eyebrow}</p>
        <h2 id="detail-title" class="modal-title">${title}</h2>
        <p class="modal-copy">${desc}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <a href="${ctaHref}" class="btn-accent-full" style="text-align:center" id="detail-cta-link">${ctaLabel}</a>
        <button type="button" class="btn-ghost-full" data-close-dialog="detail-modal">Close</button>
      </div>
    </div>
  `;
  detailModal.showModal();
  document.getElementById('detail-cta-link')?.addEventListener('click', () => {
    detailModal.close();
  });
}

/* ---------- Hash Router ---------- */
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '') || 'home';
  const [pathPart, queryPart] = raw.split('?');
  const params = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((v, k) => {
      params[k] = v;
    });
  }
  return { path: pathPart || 'home', params };
}

function updateActiveNav(path) {
  const key = path === 'video/angle-edit' ? 'video' : path;
  document.querySelectorAll('[data-route]').forEach((el) => {
    const match = el.getAttribute('data-route') === key || el.getAttribute('data-route') === path;
    el.classList.toggle('is-active', match);
    if (match) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
}

function renderRoute() {
  const { path, params } = parseHash();
  updateActiveNav(path);

  const titles = {
    home: 'Orbis Studio home: every AI creative tool in one place',
    studio: 'Studio | Orbis Studio',
    brainstorming: 'Marketing & Brainstorm | Orbis Studio',
    video: 'Video Studio | Orbis Studio',
    'video/angle-edit': 'Angle Edit | Orbis Studio',
    templates: 'Templates | Orbis Studio',
    filmmaking: 'Film (Beta) | Orbis Studio',
    storyboarding: 'Storyboard | Orbis Studio',
    timeline: 'Timeline | Orbis Studio',
    audio: 'Audio | Orbis Studio',
    assets: 'Assets & AI Avatars | Orbis Studio',
    canvas: 'Canvas Workflow | Orbis Studio',
  };
  document.title = titles[path] || titles.home;

  switch (path) {
    case 'studio':
      appEl.innerHTML = renderStudioView(params);
      bindStudioEvents();
      break;
    case 'brainstorming':
      appEl.innerHTML = renderMarketingView();
      bindMarketingEvents();
      break;
    case 'video':
      appEl.innerHTML = renderVideoView(params, false);
      bindVideoEvents();
      break;
    case 'video/angle-edit':
      appEl.innerHTML = renderVideoView(params, true);
      bindVideoEvents();
      break;
    case 'templates':
      appEl.innerHTML = renderTemplatesView(params);
      bindTemplatesEvents();
      break;
    case 'filmmaking':
      appEl.innerHTML = renderFilmmakingView();
      bindFilmEvents();
      break;
    case 'storyboarding':
      appEl.innerHTML = renderStoryboardView();
      break;
    case 'timeline':
      appEl.innerHTML = renderTimelineView();
      break;
    case 'audio':
      appEl.innerHTML = renderAudioView();
      break;
    case 'assets':
      appEl.innerHTML = renderAssetsView();
      break;
    case 'canvas':
      appEl.innerHTML = renderCanvasView();
      bindCanvasEvents();
      break;
    default:
      appEl.innerHTML = renderHomeView();
      bindHomeEvents();
      break;
  }

  window.scrollTo(0, 0);
}

/* ---------- Home Interactions ---------- */
function bindHomeEvents() {
  const track = document.getElementById('showcase-track');
  const markersEl = document.getElementById('carousel-markers');
  const statusEl = document.getElementById('carousel-status');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const pauseBtn = document.getElementById('toggle-motion-btn');

  if (track && markersEl) {
    const slides = Array.from(track.children);
    let currentIdx = 0;

    markersEl.innerHTML = slides
      .map(
        (slide, i) =>
          `<button type="button" class="carousel-marker" aria-label="${slide.dataset.markerName || `Go to slide ${i + 1}`}" ${i === 0 ? 'aria-current="true"' : ''} data-slide-idx="${i}"></button>`
      )
      .join('');

    const markerBtns = Array.from(markersEl.querySelectorAll('.carousel-marker'));

    function setMarker(idx) {
      markerBtns.forEach((b, i) => {
        if (i === idx) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    }

    function scrollToSlide(idx, announce = true) {
      const clamped = (idx + slides.length) % slides.length;
      currentIdx = clamped;
      const slide = slides[clamped];
      track.scrollTo({ left: slide.offsetLeft - track.offsetLeft });
      setMarker(clamped);
      if (announce && statusEl) {
        statusEl.textContent = `Slide ${clamped + 1} of ${slides.length}`;
      }
    }

    prevBtn?.addEventListener('click', () => scrollToSlide(currentIdx - 1));
    nextBtn?.addEventListener('click', () => scrollToSlide(currentIdx + 1));
    markerBtns.forEach((btn) => {
      btn.addEventListener('click', () => scrollToSlide(Number(btn.dataset.slideIdx)));
    });

    const onSettle = () => {
      const center = track.scrollLeft;
      let best = 0;
      let minDist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs((s.offsetLeft - track.offsetLeft) - center);
        if (d < minDist) {
          minDist = d;
          best = i;
        }
      });
      if (best !== currentIdx) {
        currentIdx = best;
        setMarker(best);
        if (statusEl) statusEl.textContent = `Slide ${best + 1} of ${slides.length}`;
      }
    };

    if ('onscrollend' in window) {
      track.addEventListener('scrollend', onSettle);
    } else {
      let timer;
      track.addEventListener('scroll', () => {
        clearTimeout(timer);
        timer = setTimeout(onSettle, 140);
      }, { passive: true });
    }
  }

  // Pause/Play persistent animations across home sections
  const applyMotionState = () => {
    document.querySelectorAll('#hero-carousel-section, .bento-section, .cinema-banner, .feature-card').forEach((el) => {
      el.classList.toggle('motion-active', !motionPaused);
    });
    const icon = document.getElementById('motion-icon');
    const label = document.getElementById('motion-label');
    if (icon && label && pauseBtn) {
      icon.innerHTML = motionPaused ? '&#9654;' : '&#10074;&#10074;';
      label.textContent = motionPaused ? 'Play motion' : 'Pause motion';
      pauseBtn.setAttribute('aria-label', motionPaused ? 'Play animations' : 'Pause animations');
    }
  };
  applyMotionState();
  pauseBtn?.addEventListener('click', () => {
    motionPaused = !motionPaused;
    applyMotionState();
  });

  // Home Angle Edit interactive demo
  const angleImg = document.getElementById('home-angle-img');
  const angleLabel = document.getElementById('home-angle-label');
  const angleGen = document.getElementById('home-angle-gen');
  const angleFill = document.getElementById('home-angle-fill');

  document.querySelectorAll('#home-angle-demo .angle-chip').forEach((chip, idx) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#home-angle-demo .angle-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      if (angleImg) angleImg.style.transform = chip.dataset.transform;
      if (angleLabel) angleLabel.textContent = `take.mp4 · ${chip.dataset.angle}`;
      if (angleFill) angleFill.style.inlineSize = `${Math.min(95, 18 + idx * 14)}%`;
    });
  });

  document.querySelectorAll('#home-angle-demo .res-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#home-angle-demo .res-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      if (angleGen) angleGen.textContent = `Generate ${pill.dataset.price}`;
    });
  });
}

/* ---------- Studio Interactions ---------- */
function bindStudioEvents() {
  const form = document.getElementById('studio-form');
  const modelSelect = document.getElementById('studio-model');
  const batchSelect = document.getElementById('studio-batch');
  const genBtn = document.getElementById('studio-gen-btn');
  const empty = document.getElementById('studio-empty');
  const results = document.getElementById('studio-results');

  const updateCost = () => {
    const model = STUDIO_MODELS.find((m) => m.id === modelSelect.value) || STUDIO_MODELS[0];
    const total = model.cost * Number(batchSelect.value || 1);
    genBtn.textContent = `Generate $${total.toFixed(2)}`;
  };
  modelSelect?.addEventListener('change', updateCost);
  batchSelect?.addEventListener('change', updateCost);
  updateCost();

  document.querySelectorAll('[data-studio-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-studio-mode]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      showToast(`Switched Studio mode to ${btn.dataset.studioMode}`);
    });
  });

  document.getElementById('studio-upload-btn')?.addEventListener('click', () => {
    showToast('Reference image upload dialog (demo mode)');
  });

  document.getElementById('studio-tour-btn')?.addEventListener('click', () => {
    document.getElementById('studio-prompt').value = 'Frosted glass luxury serum bottle on warm peach travertine stone, morning sunlight';
    document.getElementById('studio-prompt').focus();
    showToast('Loaded sample prompt — hit Generate to preview!');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const prompt = document.getElementById('studio-prompt').value.trim() || 'Editorial product photograph, moody lighting';
    const count = Number(batchSelect.value || 1);
    const model = STUDIO_MODELS.find((m) => m.id === modelSelect.value) || STUDIO_MODELS[0];
    const cost = model.cost * count;

    if (empty) empty.hidden = true;
    if (results) results.hidden = false;

    const samples = [
      { img: './assets/serum.jpg', filter: 'contrast(1.06)' },
      { img: './assets/mclaren.jpg', filter: 'contrast(1.12)' },
      { img: './assets/presenter.jpg', filter: 'saturate(1.08)' },
      { img: './assets/serum.jpg', filter: 'hue-rotate(18deg) saturate(1.18)' },
    ];

    for (let i = 0; i < count; i++) {
      const sample = samples[(results.children.length + i) % samples.length];
      const card = document.createElement('div');
      card.className = 'studio-result-card';
      card.innerHTML = `
        <img src="${sample.img}" alt="${prompt}" style="filter:${sample.filter}">
        <div class="studio-result-meta">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${prompt}</span>
          <span style="color:var(--accent);flex-shrink:0">${model.name.split(' ')[0]}</span>
        </div>
      `;
      results.prepend(card);
    }

    if (demoUser && demoUser.credits >= cost) {
      demoUser.credits = Math.max(0, demoUser.credits - cost);
      localStorage.setItem('orbis_demo_user', JSON.stringify(demoUser));
      renderAuthHeaderState();
    }
    showToast(`Generated ${count} preview image${count > 1 ? 's' : ''} (demo mode)`);
  });
}

/* ---------- Video Interactions ---------- */
function bindVideoEvents() {
  const modelEl = document.getElementById('video-model');
  const durEl = document.getElementById('video-duration');
  const resEl = document.getElementById('video-res');
  const priceEl = document.getElementById('video-price-est');
  const badgeEl = document.getElementById('video-status-badge');
  const noteEl = document.getElementById('video-queue-note');

  const calc = () => {
    const rate = Number(modelEl?.selectedOptions[0]?.dataset.rate || 0.204);
    const secs = Number(durEl?.value || 5);
    const mult = Number(resEl?.value || 1);
    const est = rate * secs * mult;
    if (priceEl) priceEl.textContent = `est. cost $${est.toFixed(2)} · async (queued)`;
  };
  [modelEl, durEl, resEl].forEach((el) => el?.addEventListener('change', calc));
  calc();

  document.querySelectorAll('[data-video-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-video-tab]').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const img = document.getElementById('video-preview-img');
      if (img) img.src = tab.dataset.videoTab === 'angle' ? './assets/presenter.jpg' : './assets/mclaren.jpg';
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = document.getElementById('video-prompt');
      if (p) p.value = btn.dataset.preset;
    });
  });

  document.getElementById('video-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (badgeEl) badgeEl.textContent = 'Queued → Rendering…';
    if (noteEl) noteEl.textContent = 'Job #orb-4821 queued (simulated async webhook preview).';
    showToast('Video job queued in demo mode.');
    setTimeout(() => {
      if (badgeEl) badgeEl.textContent = 'Preview ready ✓';
      if (noteEl) noteEl.textContent = 'In production, finished MP4s stream from S3 / GCS / R2.';
    }, 1500);
  });
}

/* ---------- Templates Interactions ---------- */
function bindTemplatesEvents() {
  const browsePanel = document.getElementById('tpl-browse-panel');
  const editPanel = document.getElementById('tpl-edit-panel');
  const cards = Array.from(document.querySelectorAll('#tpl-grid .masonry-card'));

  const filterCards = (cat = 'All', mode = 'browse') => {
    cards.forEach((card) => {
      const matchCat = cat === 'All' || card.dataset.category === cat;
      const matchMode =
        mode === 'browse' ||
        (mode === 'saved' && card.dataset.saved === 'true') ||
        (mode === 'made' && card.dataset.made === 'true');
      card.hidden = !(matchCat && matchMode);
    });
  };

  let currentCat = 'All';
  let currentMode = 'browse';

  document.querySelectorAll('[data-tpl-view]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-tpl-view]').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const view = tab.dataset.tplView;
      if (view === 'edit') {
        browsePanel.hidden = true;
        editPanel.hidden = false;
      } else {
        browsePanel.hidden = false;
        editPanel.hidden = true;
        currentMode = view;
        filterCards(currentCat, currentMode);
      }
    });
  });

  document.querySelectorAll('[data-tpl-cat]').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-tpl-cat]').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      currentCat = pill.dataset.tplCat;
      filterCards(currentCat, currentMode);
    });
  });

  const capAfter = document.getElementById('interactive-cap-after');
  document.getElementById('edit-image-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (capAfter) capAfter.style.opacity = '1';
    showToast('Applied region edit inside the bounding box (preview).');
  });
  document.getElementById('edit-reset-btn')?.addEventListener('click', () => {
    if (capAfter) capAfter.style.opacity = '0';
  });
}

/* ---------- Marketing / Brainstorm Chat ---------- */
function bindMarketingEvents() {
  const messages = document.getElementById('chat-messages');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');

  document.querySelectorAll('[data-chat-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-chat-mode]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  document.getElementById('new-chat-btn')?.addEventListener('click', () => {
    if (messages) {
      messages.innerHTML = `<div class="chat-bubble ai">Fresh thread started. What campaign, ad hook, or prompt are we building?</div>`;
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const u = document.createElement('div');
    u.className = 'chat-bubble user';
    u.textContent = text;
    messages.appendChild(u);
    input.value = '';

    const reply = document.createElement('div');
    reply.className = 'chat-bubble ai';
    reply.textContent = `Studio prompt idea for "${text}": Shoot a macro hero frame on warm obsidian stone with directional neon rim light, 35mm shallow depth of field, followed by a 5s Seedance 2.6 slow push-in.`;
    setTimeout(() => {
      messages.appendChild(reply);
      messages.scrollTop = messages.scrollHeight;
    }, 350);
  });
}

function bindFilmEvents() {
  document.getElementById('new-film-btn')?.addEventListener('click', () => {
    showToast('New film project wizard opened (demo mode).');
  });
}

/* ---------- Canvas Draggable Node Graph ---------- */
function bindCanvasEvents() {
  const board = document.getElementById('canvas-board');
  const svg = document.getElementById('canvas-wires');
  if (!board || !svg) return;

  const nodes = ['node-prompt', 'node-model', 'node-output'].map((id) => document.getElementById(id)).filter(Boolean);

  const drawWires = () => {
    const bRect = board.getBoundingClientRect();
    const pairs = [
      [nodes[0], nodes[1]],
      [nodes[1], nodes[2]],
    ];
    svg.innerHTML = pairs
      .map(([a, b]) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const x1 = ra.right - bRect.left;
        const y1 = ra.top + ra.height / 2 - bRect.top;
        const x2 = rb.left - bRect.left;
        const y2 = rb.top + rb.height / 2 - bRect.top;
        const cx = (x1 + x2) / 2;
        return `<path d="M${x1},${y1} C${cx},${y1} ${cx},${y2} ${x2},${y2}" fill="none" stroke="#39ff6a" stroke-width="2.2" opacity="0.72"/>`;
      })
      .join('');
  };

  nodes.forEach((node) => {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    node.addEventListener('pointerdown', (e) => {
      dragging = true;
      node.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      origLeft = node.offsetLeft;
      origTop = node.offsetTop;
    });

    node.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const nx = Math.max(8, Math.min(board.clientWidth - node.offsetWidth - 8, origLeft + (e.clientX - startX)));
      const ny = Math.max(8, Math.min(board.clientHeight - node.offsetHeight - 8, origTop + (e.clientY - startY)));
      node.style.left = `${nx}px`;
      node.style.top = `${ny}px`;
      drawWires();
    });

    node.addEventListener('pointerup', () => {
      dragging = false;
    });
  });

  requestAnimationFrame(drawWires);
  window.addEventListener('resize', drawWires, { passive: true });
}

/* ---------- Global Event Delegation ---------- */
document.addEventListener('click', (e) => {
  const authBtn = e.target.closest('[data-open-auth]');
  if (authBtn) {
    openAuthModal(authBtn.dataset.openAuth);
    return;
  }

  const closeBtn = e.target.closest('[data-close-dialog]');
  if (closeBtn) {
    document.getElementById(closeBtn.dataset.closeDialog)?.close();
    return;
  }

  if (e.target.closest('[data-open-submit]')) {
    submitModal.showModal();
    return;
  }

  const detailBtn = e.target.closest('[data-open-detail]');
  if (detailBtn) {
    openDetailModal(detailBtn.dataset.openDetail, Number(detailBtn.dataset.index));
    return;
  }

  const toastBtn = e.target.closest('[data-toast-msg]');
  if (toastBtn) {
    showToast(toastBtn.dataset.toastMsg);
    return;
  }

  if (e.target.closest('#footer-privacy-btn') || e.target.closest('#cookie-privacy-btn')) {
    showToast('Privacy demo: cookies only store local preferences in this preview.');
  }
});

// Mobile menu button
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
  mobileDrawer.showModal();
});
mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mobileDrawer.close());
});

// Auth tabs & form submit
document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    authMode = tab.dataset.authTab;
    updateAuthModalUI();
  });
});
document.getElementById('forgot-pw-btn')?.addEventListener('click', () => {
  authMode = 'forgot';
  updateAuthModalUI();
});
document.getElementById('oauth-google-btn')?.addEventListener('click', () => {
  demoUser = { name: 'Creator', email: 'creator@studio.demo', credits: 5.0 };
  localStorage.setItem('orbis_demo_user', JSON.stringify(demoUser));
  renderAuthHeaderState();
  authModal.close();
  showToast('Signed in via Google (demo session with $5.00 credits).');
});
document.getElementById('auth-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (authMode === 'forgot') {
    authModal.close();
    showToast('Reset link simulated — check your inbox.');
    return;
  }
  const email = document.getElementById('auth-email').value.trim();
  const name = email.split('@')[0].slice(0, 12) || 'Creator';
  demoUser = { name, email, credits: 5.0 };
  localStorage.setItem('orbis_demo_user', JSON.stringify(demoUser));
  renderAuthHeaderState();
  authModal.close();
  showToast(`Welcome, ${name}! Demo account active with $5.00 credits.`);
});

// Welcome claim button
document.getElementById('welcome-claim-btn')?.addEventListener('click', () => {
  welcomeModal.close();
  openAuthModal('signup');
});

// Submit work form
document.getElementById('submit-work-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  submitModal.close();
  showToast('Work submitted for showcase review (demo mode).');
  e.target.reset();
});

// Cookie consent banner
if (!localStorage.getItem('orbis_cookie_choice')) {
  cookieBanner.hidden = false;
}
document.getElementById('cookie-accept-btn')?.addEventListener('click', () => {
  localStorage.setItem('orbis_cookie_choice', 'accept');
  cookieBanner.hidden = true;
});
document.getElementById('cookie-decline-btn')?.addEventListener('click', () => {
  localStorage.setItem('orbis_cookie_choice', 'decline');
  cookieBanner.hidden = true;
});

/* ---------- Boot ---------- */
window.addEventListener('hashchange', renderRoute);
renderAuthHeaderState();
renderRoute();

// Show Welcome Modal once per session on /home
if (!sessionStorage.getItem('orbis_welcome_seen') && (parseHash().path === 'home')) {
  sessionStorage.setItem('orbis_welcome_seen', '1');
  setTimeout(() => {
    if (!welcomeModal.open && !authModal.open) {
      welcomeModal.showModal();
    }
  }, 450);
}
