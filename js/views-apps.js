import {
  TEMPLATE_CATEGORIES,
  TEMPLATES_LIBRARY,
  STUDIO_MODELS,
  VIDEO_MODELS,
  AVATAR_LIST,
  STORYBOARD_SCENES,
  AUDIO_PRESETS,
} from './data.js';
import {
  renderMotifArt,
  renderAvatarArt,
  renderRealEstateArt,
  renderEditCapSvg,
} from './art.js';

export function renderStudioView(params = {}) {
  const activeModel = params.model || 'minimax-h3-image';
  const modelOptions = STUDIO_MODELS.map(
    (m) => `<option value="${m.id}" data-cost="${m.cost}" ${m.id === activeModel ? 'selected' : ''}>${m.name} (${m.tag})</option>`
  ).join('');

  return `
    <div class="studio-shell">
      <div class="studio-stage" id="studio-stage">
        <div class="studio-empty-state" id="studio-empty">
          <p class="eyebrow">STUDIO</p>
          <h1>Make the image. Direct the shot.</h1>
          <p>Type a prompt below, pick a camera look and model, then hit Generate. Try it right now in demo mode.</p>
          <button type="button" class="btn-subtle-pill" id="studio-tour-btn">Show me how to use Studio</button>
        </div>
        <div class="studio-results-grid" id="studio-results" hidden></div>
      </div>

      <form class="prompt-dock" id="studio-form">
        <div class="prompt-top-row">
          <button type="button" class="upload-plus-btn" id="studio-upload-btn" aria-label="Attach reference image">+</button>
          <textarea class="prompt-textarea" id="studio-prompt" rows="2" placeholder="Describe the shot, lighting, subject, and mood...">${params.prompt || ''}</textarea>
        </div>
        <div class="prompt-controls-row">
          <div class="control-group">
            <button type="button" class="mode-pill is-active" data-studio-mode="Image">Image</button>
            <button type="button" class="mode-pill" data-studio-mode="Video">Video</button>
            <button type="button" class="mode-pill" data-studio-mode="Cast">Cast</button>
            <select class="chip-select" id="studio-genre" aria-label="Genre">
              <option>Genre: Editorial</option>
              <option>Genre: Commercial</option>
              <option>Genre: Cinema</option>
              <option>Genre: Product</option>
            </select>
            <select class="chip-select" id="studio-lighting" aria-label="Lighting">
              <option>Lighting: Golden hour</option>
              <option>Lighting: Soft studio</option>
              <option>Lighting: Neon night</option>
              <option>Lighting: Chiaroscuro</option>
            </select>
            <select class="chip-select" id="studio-camera" aria-label="Camera">
              <option>Camera: 35mm film</option>
              <option>Camera: 85mm portrait</option>
              <option>Camera: Anamorphic wide</option>
            </select>
          </div>
          <div class="control-group">
            <select class="chip-select" id="studio-model" aria-label="Model">${modelOptions}</select>
            <select class="chip-select" id="studio-aspect" aria-label="Aspect ratio">
              <option value="1:1">1:1</option>
              <option value="16:9">16:9</option>
              <option value="4:5">4:5</option>
              <option value="9:16">9:16</option>
            </select>
            <select class="chip-select" id="studio-res" aria-label="Resolution">
              <option value="2K">2K</option>
              <option value="4K">4K</option>
            </select>
            <select class="chip-select" id="studio-batch" aria-label="Batch count">
              <option value="1">1 image</option>
              <option value="4">4 images</option>
            </select>
            <button type="submit" class="btn-accent-pill" id="studio-gen-btn">Generate $0.01</button>
          </div>
        </div>
      </form>
    </div>
  `;
}

export function renderVideoView(params = {}, isAngleEdit = false) {
  const defaultModel = params.model || 'seedance-2-5-flash';
  const activeTab = isAngleEdit ? 'angle' : (params.tab || 'create');

  const modelOptions = VIDEO_MODELS.map(
    (m) => `<option value="${m.id}" data-rate="${m.costPerSec}" ${m.id === defaultModel ? 'selected' : ''}>${m.name} (${m.tag})</option>`
  ).join('');

  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">VIDEO STUDIO</p>
        <h1 class="workspace-title">${isAngleEdit ? 'Angle edit' : 'Write the shot. Watch it move.'}</h1>
        <p class="workspace-sub">${isAngleEdit ? 'Drop one take in, choose new camera angles, and re-render.' : 'Create cinematic AI video with live per-second cost estimation.'}</p>
      </div>
    </div>

    <div class="video-layout">
      <form class="control-sidebar" id="video-form">
        <div class="seg-tabs" role="tablist" aria-label="Video mode">
          <button type="button" class="seg-tab ${activeTab === 'create' ? 'is-active' : ''}" data-video-tab="create">Create video</button>
          <button type="button" class="seg-tab ${activeTab === 'edit' ? 'is-active' : ''}" data-video-tab="edit">Edit video</button>
          <button type="button" class="seg-tab ${activeTab === 'angle' ? 'is-active' : ''}" data-video-tab="angle">Angle edit</button>
        </div>

        <div class="frame-drop-row">
          <button type="button" class="frame-drop-slot" data-toast-msg="Frame picker opened (demo mode)">
            <span style="font-size:18px">+</span>
            <span>Start frame</span>
          </button>
          <button type="button" class="frame-drop-slot" data-toast-msg="Frame picker opened (demo mode)">
            <span style="font-size:18px">+</span>
            <span>End frame</span>
          </button>
        </div>

        <div>
          <label class="control-label" for="video-prompt">Prompt</label>
          <textarea class="control-textarea" id="video-prompt" rows="3" placeholder="Slow push-in on a matte charcoal supercar parked under rain-lit neon...">${params.prompt || ''}</textarea>
        </div>

        <div>
          <label class="control-label" for="video-model">Model</label>
          <select class="control-select" id="video-model">${modelOptions}</select>
        </div>

        <div class="field-grid-2">
          <div>
            <label class="control-label" for="video-duration">Duration</label>
            <select class="control-select" id="video-duration">
              <option value="5" selected>5s</option>
              <option value="10">10s</option>
              <option value="15">15s</option>
              <option value="30">30s</option>
            </select>
          </div>
          <div>
            <label class="control-label" for="video-ratio">Aspect ratio</label>
            <select class="control-select" id="video-ratio">
              <option value="16:9">16:9</option>
              <option value="9:16">9:16</option>
              <option value="1:1">1:1</option>
              <option value="21:9">21:9</option>
            </select>
          </div>
        </div>

        <div>
          <label class="control-label" for="video-res">Resolution</label>
          <select class="control-select" id="video-res">
            <option value="1">720p (1.0&times;)</option>
            <option value="1.5">1080p (1.5&times;)</option>
            <option value="2.2">4K (2.2&times;)</option>
          </select>
        </div>

        <button type="submit" class="btn-accent-full" id="video-gen-btn">Generate video</button>
        <p class="price-est" id="video-price-est">est. cost $1.02 &middot; async (queued)</p>
      </form>

      <div class="video-canvas-panel">
        <div class="video-player-mock">
          <img src="${isAngleEdit ? './assets/presenter.jpg' : './assets/mclaren.jpg'}" alt="Video preview stage" id="video-preview-img" width="960" height="540">
          <span class="video-status-badge" id="video-status-badge">Ready to generate</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
          <p style="margin:0;color:var(--ink-soft);font-size:13.5px" id="video-queue-note">Queue is idle. Jobs run asynchronously with webhooks in production.</p>
          <div class="angle-chips">
            <button type="button" class="angle-chip" data-preset="Luxury car commercial, mountain road at sunrise">Car ad</button>
            <button type="button" class="angle-chip" data-preset="Perfume bottle bursting into slow-motion rose petals">Perfume burst</button>
            <button type="button" class="angle-chip" data-preset="Anime Tokyo commuter train at dusk, golden reflections">Tokyo anime</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderTemplatesView(params = {}) {
  const activeTab = params.view === 'edit' ? 'edit' : 'browse';
  const catPills = TEMPLATE_CATEGORIES.map(
    (c, idx) => `<button type="button" class="filter-pill ${idx === 0 ? 'is-active' : ''}" data-tpl-cat="${c}">${c}</button>`
  ).join('');

  const cards = TEMPLATES_LIBRARY.map((t, idx) => {
    const media = t.photo
      ? `<img src="${t.photo}" alt="${t.title}" loading="lazy" width="320" height="400" style="filter:${t.filter || 'none'}">`
      : renderMotifArt(t.palette, t.motif, t.title);
    return `
      <button type="button" class="masonry-card" style="aspect-ratio:${t.aspect}" data-open-detail="template" data-index="${idx}" data-category="${t.category}" data-saved="${t.saved}" data-made="${t.made}">
        <div class="masonry-media">${media}</div>
        <div class="masonry-caption-bar">
          <p class="masonry-caption">${t.title}</p>
          <span class="recreate-pill">Recreate</span>
        </div>
      </button>
    `;
  }).join('');

  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">TEMPLATES</p>
        <h1 class="workspace-title">Pick an ad, drop in your product.</h1>
        <p class="workspace-sub">No prompt, no model picker. 162 studio templates ready to customize.</p>
      </div>
      <div class="seg-tabs" role="tablist" aria-label="Template view" style="min-inline-size:300px">
        <button type="button" class="seg-tab ${activeTab === 'browse' ? 'is-active' : ''}" data-tpl-view="browse">Browse</button>
        <button type="button" class="seg-tab" data-tpl-view="made">Made</button>
        <button type="button" class="seg-tab" data-tpl-view="saved">Saved</button>
        <button type="button" class="seg-tab ${activeTab === 'edit' ? 'is-active' : ''}" data-tpl-view="edit">Edit image</button>
      </div>
    </div>

    <div id="tpl-browse-panel" ${activeTab === 'edit' ? 'hidden' : ''}>
      <div class="filter-pills-row" role="group" aria-label="Template categories">${catPills}</div>
      <div class="templates-masonry" id="tpl-grid">${cards}</div>
    </div>

    <div id="tpl-edit-panel" ${activeTab === 'edit' ? '' : 'hidden'}>
      <div class="feature-card reverse">
        <div class="edit-demo-stage">
          <div class="edit-canvas-box">
            ${renderEditCapSvg(false)}
            <div id="interactive-cap-after" style="position:absolute;inset:0;clip-path:inset(16% 24% 57% 24% round 8px);opacity:0;transition:opacity 0.35s ease">${renderEditCapSvg(true)}</div>
            <div class="edit-box-overlay"></div>
          </div>
        </div>
        <div class="feature-copy">
          <p class="eyebrow">REGION EDIT</p>
          <h2 class="feature-title">Only the box changes.</h2>
          <p class="feature-desc">Test a live inpainting preview on the selected cap region below.</p>
          <form id="edit-image-form" class="auth-form">
            <div class="field-group">
              <label for="edit-prompt-input">Edit instruction</label>
              <input type="text" id="edit-prompt-input" value="make the cap navy">
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="submit" class="btn-accent-pill">Apply edit preview</button>
              <button type="button" class="btn-subtle-pill" id="edit-reset-btn">Reset</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

export function renderMarketingView() {
  return `
    <div class="chat-layout">
      <aside class="chat-sidebar" aria-label="Chat history">
        <button type="button" class="btn-accent-full" id="new-chat-btn">+ New chat</button>
        <p class="eyebrow" style="margin:10px 6px 2px;color:var(--ink-muted)">RECENT</p>
        <button type="button" class="chat-history-item is-active">Skincare launch hooks</button>
        <button type="button" class="chat-history-item">Supercar reel storyboard</button>
        <button type="button" class="chat-history-item">Q1 ad angle variants</button>
      </aside>
      <div class="chat-main">
        <div>
          <p class="eyebrow">BRAINSTORM &middot; FREE WITH GEMINI 3.8 FLASH</p>
          <h1 class="workspace-title" style="margin-block-end:16px">What will you create today?</h1>
          <div class="chat-messages" id="chat-messages">
            <div class="chat-bubble ai">Tell me about the product, audience, or campaign goal. I can write ad concepts, hooks, shot lists, and ready-to-run Studio prompts.</div>
          </div>
        </div>
        <form class="chat-input-box" id="chat-form">
          <textarea class="prompt-textarea" id="chat-input" rows="2" placeholder="What are we making? Describe the idea..."></textarea>
          <div class="prompt-controls-row">
            <div class="control-group">
              <button type="button" class="mode-pill is-active" data-chat-mode="Prompt help">Prompt help</button>
              <button type="button" class="mode-pill" data-chat-mode="Marketing">Marketing</button>
            </div>
            <button type="submit" class="btn-accent-pill">Send &rarr;</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function renderFilmmakingView() {
  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">FILM <span class="beta-tag">Beta</span></p>
        <h1 class="workspace-title">AI film maker: script, cast, and scenes.</h1>
        <p class="workspace-sub">Paste a script to break down shots, cast persistent avatars, generate voiceovers, and assemble a finished cut.</p>
      </div>
      <button type="button" class="btn-accent-pill" id="new-film-btn">+ New film</button>
    </div>

    <div class="workspace-card-grid">
      <div class="workspace-card">
        <div style="aspect-ratio:16/9;overflow:clip"><img src="./assets/mclaren.jpg" alt="Midnight Circuit film project" style="inline-size:100%;block-size:100%;object-fit:cover"></div>
        <div class="workspace-card-body">
          <h2 style="margin:0 0 4px;font-size:17px">Midnight Circuit</h2>
          <p style="margin:0 0 12px;font-size:13px;color:var(--ink-faint)">6 scenes &middot; 01:12 cut &middot; Draft</p>
          <a href="#/timeline" class="btn-subtle-pill" style="padding:7px 14px;font-size:12.5px">Open timeline</a>
        </div>
      </div>
      <div class="workspace-card">
        <div style="aspect-ratio:16/9;overflow:clip"><img src="./assets/presenter.jpg" alt="Studio loft documentary project" style="inline-size:100%;block-size:100%;object-fit:cover"></div>
        <div class="workspace-card-body">
          <h2 style="margin:0 0 4px;font-size:17px">Founders in the Loft</h2>
          <p style="margin:0 0 12px;font-size:13px;color:var(--ink-faint)">4 scenes &middot; 00:48 cut &middot; Voices ready</p>
          <a href="#/storyboarding" class="btn-subtle-pill" style="padding:7px 14px;font-size:12.5px">View scenes</a>
        </div>
      </div>
    </div>
  `;
}

export function renderStoryboardView() {
  const scenes = STORYBOARD_SCENES.map((s) => `
    <article class="workspace-card">
      <div style="aspect-ratio:16/10;overflow:clip;position:relative">
        ${renderRealEstateArt()}
        <span style="position:absolute;top:10px;left:10px;padding:3px 9px;border-radius:999px;background:rgba(8,9,10,0.82);font-size:11px;font-weight:700;color:var(--accent)">Scene ${s.num}</span>
        <span style="position:absolute;bottom:10px;right:10px;padding:3px 8px;border-radius:6px;background:rgba(8,9,10,0.8);font-size:11px;font-weight:600">${s.duration}</span>
      </div>
      <div class="workspace-card-body">
        <h2 style="margin:0 0 4px;font-size:16px">${s.title}</h2>
        <p style="margin:0 0 6px;font-size:12px;color:var(--accent);font-weight:600">${s.shot}</p>
        <p style="margin:0;font-size:13px;color:var(--ink-faint)">${s.desc}</p>
      </div>
    </article>
  `).join('');

  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">STORYBOARD</p>
        <h1 class="workspace-title">Sequence every shot before you render.</h1>
        <p class="workspace-sub">Arrange frames, lock camera moves, and turn real estate listings or scripts into tours.</p>
      </div>
      <button type="button" class="btn-accent-pill" data-toast-msg="Rendered 4 storyboard scenes to Timeline queue">Export to Timeline</button>
    </div>
    <div class="workspace-card-grid">${scenes}</div>
  `;
}

export function renderTimelineView() {
  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">TIMELINE</p>
        <h1 class="workspace-title">Multi-track AI editor</h1>
        <p class="workspace-sub">Trim generated clips, align voiceover, and export a finished MP4.</p>
      </div>
      <button type="button" class="btn-accent-pill" data-toast-msg="Export job queued: 1080p MP4 (demo mode)">Export 1080p</button>
    </div>
    <div class="timeline-editor">
      <div style="aspect-ratio:21/8;border-radius:14px;overflow:clip;border:1px solid var(--border);position:relative;margin-block-end:8px">
        <img src="./assets/mclaren.jpg" alt="Timeline playback monitor" style="inline-size:100%;block-size:100%;object-fit:cover">
        <span class="video-status-badge">00:04.12 / 00:14.50</span>
      </div>
      <div class="track-row">
        <span class="track-label">VIDEO 1</span>
        <div class="track-lanes">
          <div class="track-clip" style="flex:2">Scene 1: Ignition (4.0s)</div>
          <div class="track-clip" style="flex:1.8">Scene 2: Gas station (3.2s)</div>
          <div class="track-clip" style="flex:2.5">Scene 3: Mountain pass (7.3s)</div>
        </div>
      </div>
      <div class="track-row">
        <span class="track-label">VOICE</span>
        <div class="track-lanes">
          <div class="track-clip is-voice" style="flex:1.6">VO Intro (3.0s)</div>
          <div class="track-clip is-voice" style="flex:2.2;margin-inline-start:12%">Tagline Read (4.2s)</div>
        </div>
      </div>
      <div class="track-row">
        <span class="track-label">MUSIC</span>
        <div class="track-lanes">
          <div class="track-clip is-audio" style="flex:1">Midnight Synth Tension &mdash; Full Bed (14.5s)</div>
        </div>
      </div>
    </div>
  `;
}

export function renderAudioView() {
  const rows = AUDIO_PRESETS.map((a) => `
    <article class="workspace-card">
      <div class="workspace-card-body" style="display:flex;justify-content:space-between;align-items:center;gap:12px">
        <div>
          <span class="beta-tag" style="margin-block-end:6px">${a.kind}</span>
          <h2 style="margin:0 0 3px;font-size:15.5px">${a.title}</h2>
          <p style="margin:0;font-size:12.5px;color:var(--ink-faint)">${a.duration} &middot; ${a.cost} per run</p>
        </div>
        <button type="button" class="btn-subtle-pill" style="padding:7px 14px;font-size:12.5px" data-toast-msg="Previewing '${a.title}' (demo audio)">Play</button>
      </div>
    </article>
  `).join('');

  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">AUDIO</p>
        <h1 class="workspace-title">Voices, sound effects, and scores.</h1>
        <p class="workspace-sub">Generate lip-sync narration, foley, and background music straight onto your Timeline.</p>
      </div>
    </div>
    <div class="workspace-card-grid">${rows}</div>
  `;
}

export function renderAssetsView() {
  const cards = AVATAR_LIST.map((av) => `
    <article class="workspace-card">
      <div style="aspect-ratio:3/4;overflow:clip">${renderAvatarArt(av)}</div>
      <div class="workspace-card-body">
        <h2 style="margin:0 0 2px;font-size:16px">${av.name}</h2>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--ink-faint)">${av.role}</p>
        <a href="#/studio?prompt=${encodeURIComponent(`Portrait of ${av.name}, ${av.role}, studio lighting`)}" class="btn-subtle-pill" style="padding:6px 12px;font-size:12px">Cast in Studio</a>
      </div>
    </article>
  `).join('');

  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">ASSETS &amp; AI AVATARS</p>
        <h1 class="workspace-title">Build a person once. Cast them everywhere.</h1>
        <p class="workspace-sub">Reusable characters, products, and brand media synced across every tool.</p>
      </div>
      <button type="button" class="btn-accent-pill" data-toast-msg="Avatar creator opened (demo mode)">+ New avatar</button>
    </div>
    <div class="workspace-card-grid">${cards}</div>
  `;
}

export function renderCanvasView() {
  return `
    <div class="workspace-header">
      <div>
        <p class="eyebrow">CANVAS WORKFLOW</p>
        <h1 class="workspace-title">From an idea to a connected workflow.</h1>
        <p class="workspace-sub">Wire a shot together from parts. Drag the nodes below to explore the graph.</p>
      </div>
      <button type="button" class="btn-white-pill" data-toast-msg="Running connected workflow graph (demo mode)">Run Generate node</button>
    </div>

    <div class="canvas-cards-3">
      <div class="canvas-step-card">
        <p class="eyebrow">01</p>
        <h2 style="margin:0 0 6px;font-size:17px">Drop in the parts</h2>
        <p style="margin:0;font-size:13.5px;color:var(--ink-faint)">Prompts, product cutouts, avatars, and reference frames.</p>
      </div>
      <div class="canvas-step-card">
        <p class="eyebrow">02</p>
        <h2 style="margin:0 0 6px;font-size:17px">Draw the connections</h2>
        <p style="margin:0;font-size:13.5px;color:var(--ink-faint)">Route outputs from image edits directly into video models.</p>
      </div>
      <div class="canvas-step-card">
        <p class="eyebrow">03</p>
        <h2 style="margin:0 0 6px;font-size:17px">Run the Generate node</h2>
        <p style="margin:0;font-size:13.5px;color:var(--ink-faint)">Execute the full pipeline with one click and live cost tracking.</p>
      </div>
    </div>

    <div class="canvas-board" id="canvas-board">
      <svg class="canvas-wires" id="canvas-wires" aria-hidden="true"></svg>
      <div class="workflow-node" id="node-prompt" style="left:4%;top:36px">
        <div class="node-head"><span>Prompt</span><span>#1</span></div>
        <p style="margin:0;font-size:12.5px;color:var(--ink-soft)">Luxury frosted glass serum on warm peach terracotta stone, soft window shadows.</p>
      </div>
      <div class="workflow-node" id="node-model" style="left:36%;top:138px">
        <div class="node-head"><span>Nano Banana 3</span><span>$0.04</span></div>
        <p style="margin:0;font-size:12.5px;color:var(--ink-soft)">Aspect: 3:4 &middot; Resolution: 2K<br>Ready to run</p>
      </div>
      <div class="workflow-node" id="node-output" style="left:68%;top:56px">
        <div class="node-head"><span>Video &rarr; Output</span><span>$1.02</span></div>
        <img src="./assets/serum.jpg" alt="Connected output preview" style="border-radius:8px;aspect-ratio:4/3;object-fit:cover;inline-size:100%">
      </div>
    </div>
  `;
}
