import {
  BENTO_MODELS,
  MOVIE_POSTERS,
  CLONEJUTSU_ITEMS,
  AVATAR_LIST,
  VIDEO_SHOWCASE,
  PICTURES_SHOWCASE,
} from './data.js';
import {
  renderMotifArt,
  renderVideoSceneArt,
  renderMoviePoster,
  renderAvatarArt,
  renderIconSvg,
  renderRealEstateArt,
  renderEditCapSvg,
} from './art.js';

export function renderHomeView() {
  const cloneCards = CLONEJUTSU_ITEMS.map((item, idx) => {
    const media = item.photo
      ? `<img src="${item.photo}" alt="${item.title}" loading="lazy" width="400" height="500" style="filter:${item.filter || 'none'}">`
      : renderMotifArt(item.palette, item.motif, item.title);
    return `
      <button type="button" class="masonry-card" style="aspect-ratio:${item.aspect}" data-open-detail="clone" data-index="${idx}">
        <div class="masonry-media">${media}</div>
        <div class="masonry-caption-bar">
          <p class="masonry-caption">${item.title}</p>
          <span class="recreate-pill">Recreate</span>
        </div>
      </button>
    `;
  }).join('');

  const videoCards = VIDEO_SHOWCASE.map((item, idx) => `
    <button type="button" class="masonry-card" style="aspect-ratio:${item.aspect}" data-open-detail="video" data-index="${idx}">
      <div class="masonry-media">${renderVideoSceneArt(item.variant, item.prompt)}</div>
      <div class="masonry-caption-bar">
        <p class="masonry-caption">${item.prompt}</p>
        <span class="recreate-pill">Use prompt</span>
      </div>
    </button>
  `).join('');

  const pictureCards = PICTURES_SHOWCASE.map((item, idx) => {
    const media = item.photo
      ? `<img src="${item.photo}" alt="${item.title}" loading="lazy" width="400" height="500" style="filter:${item.filter || 'none'}">`
      : renderMotifArt(item.palette, item.motif, item.title);
    return `
      <button type="button" class="masonry-card" style="aspect-ratio:${item.aspect}" data-open-detail="picture" data-index="${idx}">
        <div class="masonry-media">${media}</div>
        <div class="masonry-caption-bar">
          <p class="masonry-caption">${item.title}</p>
          <span class="recreate-pill">Open</span>
        </div>
      </button>
    `;
  }).join('');

  const avatarLoop = [...AVATAR_LIST, ...AVATAR_LIST].map((av) => `
    <a href="#/assets?view=avatars" class="avatar-card">
      ${renderAvatarArt(av)}
      <p class="avatar-name">${av.name}</p>
    </a>
  `).join('');

  const bentoCards = BENTO_MODELS.map((m) => {
    const inner = `
      ${renderIconSvg(m.icon)}
      <div>
        <h3 class="bento-card-title">
          <span>${m.name}</span>
          ${m.isNew ? '<span class="new-badge">New</span>' : ''}
        </h3>
        <p class="bento-card-desc">${m.desc}</p>
      </div>
    `;
    if (m.action === 'submit') {
      return `<button type="button" class="bento-card" data-open-submit>${inner}</button>`;
    }
    return `<a href="${m.href}" class="bento-card">${inner}</a>`;
  }).join('');

  return `
    <h1 class="sr-only">Orbis Studio: every AI creative tool in one place</h1>

    <!-- Section 0: Hero Showcase Carousel -->
    <section class="showcase-carousel motion-active" id="hero-carousel-section" aria-roledescription="carousel" aria-label="Featured Orbis Studio tools">
      <div class="carousel-toolbar">
        <button type="button" class="carousel-ctrl-btn" id="toggle-motion-btn" aria-label="Pause animations">
          <span id="motion-icon" aria-hidden="true">&#10074;&#10074;</span>
          <span id="motion-label">Pause motion</span>
        </button>
        <button type="button" class="carousel-ctrl-btn" id="carousel-prev" aria-label="Previous slide">&larr;</button>
        <button type="button" class="carousel-ctrl-btn" id="carousel-next" aria-label="Next slide">&rarr;</button>
      </div>

      <div class="showcase-track" id="showcase-track" tabindex="0" role="group" aria-label="Featured tools">
        <!-- Slide 1: Clonejutsu -->
        <a href="#/video?model=genjutsu-swap" class="showcase-card" role="group" aria-roledescription="slide" aria-label="1 of 6" data-marker-name="Go to Clonejutsu">
          <div class="cj-after">
            <img src="./assets/mclaren.jpg" alt="Original garage shot before Clonejutsu transfer" class="cj-before-img" fetchpriority="high" width="640" height="400" style="inline-size:100%;block-size:100%;object-fit:cover">
            <div class="cj-after-clip">
              <img src="./assets/mclaren.jpg" alt="Stylized matte charcoal McLaren after Clonejutsu" class="cj-after-img" width="640" height="400" style="inline-size:100%;block-size:100%;object-fit:cover">
            </div>
            <div class="cj-laser" aria-hidden="true"></div>
          </div>
          <div class="showcase-scrim"></div>
          <h2 class="showcase-label">Clonejutsu</h2>
        </a>

        <!-- Slide 2: Layers -->
        <a href="#/templates?view=edit" class="showcase-card" role="group" aria-roledescription="slide" aria-label="2 of 6" data-marker-name="Go to Layers">
          <div class="layers-card-bg">
            <div class="layers-3d-stage" aria-hidden="true">
              <div class="layer-plate layer-plate-back"><img src="./assets/serum.jpg" alt="" width="240" height="320"></div>
              <div class="layer-plate layer-plate-mid"><img src="./assets/serum.jpg" alt="" width="240" height="320"></div>
              <div class="layer-plate layer-plate-front"><img src="./assets/serum.jpg" alt="" width="240" height="320"></div>
            </div>
            <div class="layers-ui-panel" aria-hidden="true">
              <div class="layers-toggle"><span>Transparent</span><span class="is-on">Layers</span></div>
              <span class="layers-split-pill">Split &#10003;</span>
              <div class="layers-rows">
                <div class="layer-row"><span class="layer-swatch" style="background:#e8c5b0"></span><span class="layer-bar" style="inline-size:66%"></span></div>
                <div class="layer-row"><span class="layer-swatch" style="background:#f5efe4"></span><span class="layer-bar" style="inline-size:50%"></span></div>
                <div class="layer-row"><span class="layer-swatch" style="background:#e6ca4e"></span><span class="layer-bar" style="inline-size:38%"></span></div>
                <div class="layer-row"><span class="layer-swatch" style="background:#568249"></span><span class="layer-bar" style="inline-size:58%"></span></div>
                <div class="layer-row"><span class="layer-swatch" style="background:#b98872"></span><span class="layer-bar" style="inline-size:44%"></span></div>
              </div>
              <p class="layers-count">6 pieces</p>
            </div>
          </div>
          <div class="showcase-scrim"></div>
          <h2 class="showcase-label">Layers</h2>
        </a>

        <!-- Slide 3: Angle Edit -->
        <a href="#/video/angle-edit" class="showcase-card" role="group" aria-roledescription="slide" aria-label="3 of 6" data-marker-name="Go to Angle edit">
          <div class="showcase-media-zoom">
            <img src="./assets/presenter.jpg" alt="Presenter seated in industrial timber loft re-framed by Angle Edit" width="640" height="400">
          </div>
          <div class="angle-pip">
            <img src="./assets/presenter.jpg" alt="Original camera angle inset" width="160" height="100">
            <span class="angle-pip-tag">Original</span>
          </div>
          <div class="showcase-scrim"></div>
          <h2 class="showcase-label">Angle edit</h2>
        </a>

        <!-- Slide 4: Product Ads -->
        <a href="#/brainstorming" class="showcase-card" role="group" aria-roledescription="slide" aria-label="4 of 6" data-marker-name="Go to Product ads">
          <div class="showcase-media-zoom">
            ${renderMotifArt(['#09140c', '#39ff6a', '#040605'], 'sneaker-splash', 'Sneaker exploding through neon green liquid splash')}
          </div>
          <span class="product-ads-word" aria-hidden="true">SELL.</span>
          <div class="showcase-scrim"></div>
          <h2 class="showcase-label">Product ads</h2>
        </a>

        <!-- Slide 5: Templates -->
        <a href="#/templates" class="showcase-card" role="group" aria-roledescription="slide" aria-label="5 of 6" data-marker-name="Go to Templates">
          <div class="showcase-media-zoom">
            <img src="./assets/serum.jpg" alt="Frosted glass serum bottle product template" width="640" height="400" style="filter:saturate(1.12) contrast(1.06)">
          </div>
          <span style="position:absolute;top:14px;right:14px;padding:4px 10px;border-radius:999px;background:rgba(8,9,10,0.75);font-size:11px;font-weight:700;color:#fff;z-index:2">162 templates</span>
          <div class="showcase-scrim"></div>
          <h2 class="showcase-label">Templates</h2>
        </a>

        <!-- Slide 6: Storyboard -->
        <a href="#/storyboarding" class="showcase-card" role="group" aria-roledescription="slide" aria-label="6 of 6" data-marker-name="Go to Storyboard">
          <div class="showcase-media-zoom">
            ${renderRealEstateArt()}
          </div>
          <span style="position:absolute;top:14px;left:14px;padding:4px 10px;border-radius:999px;background:rgba(8,9,10,0.75);font-size:11px;font-weight:700;color:var(--accent);z-index:2">Scene 1 &rarr; 3</span>
          <div class="showcase-scrim"></div>
          <h2 class="showcase-label">Storyboard</h2>
        </a>
      </div>

      <p class="visually-hidden" id="carousel-status" role="status" aria-live="polite"></p>
      <nav class="carousel-markers" id="carousel-markers" aria-label="Choose a featured tool slide"></nav>
    </section>

    <!-- Section 1: New Models Bento Grid -->
    <section class="bento-section motion-active" aria-label="New AI models">
      <a href="#/video?model=muse-video-2" class="bento-hero">
        <div class="bento-hero-content">
          <span class="new-badge">New</span>
          <h2 class="bento-hero-title">Muse<br>Video 2</h2>
          <span class="btn-accent-pill">Try it</span>
        </div>
      </a>
      <div class="bento-grid">${bentoCards}</div>
    </section>

    <!-- Section 2: Cinema Marquee Banner -->
    <section class="section-block" aria-label="Make an AI movie">
      <div class="cinema-banner motion-active">
        <div>
          <div class="marquee-sign">
            <div class="marquee-bulbs" aria-hidden="true"></div>
            <p class="marquee-kicker">&#9733; Now showing &#9733;</p>
            <h2 class="marquee-title">Your AI Movie</h2>
            <p class="marquee-sub">Written by you &middot; Filmed by AI</p>
          </div>
          <div class="cinema-copy">
            <h2>Make a movie</h2>
            <p>Paste a script. Get scenes, voices and a finished cut.</p>
            <a href="#/filmmaking" class="btn-accent-pill">Open Film Beta &rarr;</a>
          </div>
        </div>
        <div class="poster-fan" aria-label="Sample AI movie posters">
          ${MOVIE_POSTERS.map(renderMoviePoster).join('')}
        </div>
      </div>
    </section>

    <!-- Section 3: Angle Edit Interactive Feature Card -->
    <section class="section-block" aria-label="Angle Edit">
      <div class="feature-card">
        <div class="feature-copy">
          <p class="eyebrow">CAMERA CONTROL</p>
          <h2 class="feature-title">Angle edit</h2>
          <p class="feature-desc">One take. Drop it in, drag on new camera angles, generate.</p>
          <a href="#/video/angle-edit" class="btn-accent-pill">Try it</a>
        </div>
        <div class="angle-demo-stage" id="home-angle-demo">
          <div class="angle-chips" role="group" aria-label="Select camera angle">
            <button type="button" class="angle-chip" data-angle="Low" data-transform="scale(1.12) translateY(-4%)">Low</button>
            <button type="button" class="angle-chip is-active" data-angle="Eye level" data-transform="scale(1)">Eye level</button>
            <button type="button" class="angle-chip" data-angle="High" data-transform="scale(1.12) translateY(5%)">High</button>
            <button type="button" class="angle-chip" data-angle="Three-quarter" data-transform="scale(1.18) translateX(-5%)">Three-quarter</button>
            <button type="button" class="angle-chip" data-angle="Low angle" data-transform="scale(1.22) translate(-3%, -6%)">Low angle</button>
            <button type="button" class="angle-chip" data-angle="Side shot" data-transform="scale(1.26) translateX(7%)">Side shot</button>
          </div>
          <div class="angle-preview-frame">
            <img src="./assets/presenter.jpg" alt="Angle Edit live camera preview" id="home-angle-img" width="640" height="360">
            <span class="angle-drop-hint" id="home-angle-label">take.mp4 &middot; Eye level</span>
          </div>
          <div class="angle-timeline-bar">
            <div class="timeline-track-mini">
              <div class="timeline-scrubber-bar"><div class="timeline-scrubber-fill" id="home-angle-fill"></div></div>
              <div class="timeline-times"><span>0.00s</span><span>3.05s</span><span>8.04s</span></div>
            </div>
            <div class="res-pills" role="group" aria-label="Resolution">
              <button type="button" class="res-pill" data-res="480p" data-price="$0.72">480p</button>
              <button type="button" class="res-pill is-active" data-res="720p" data-price="$1.38">720p</button>
              <button type="button" class="res-pill" data-res="1080p" data-price="$2.40">1080p</button>
            </div>
            <a href="#/video/angle-edit" class="btn-accent-pill" id="home-angle-gen" style="padding:8px 16px;font-size:12.5px">Generate $1.38</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Clonejutsu Masonry Grid -->
    <section class="section-block" aria-label="Clonejutsu showcase">
      <h2 class="section-heading">Clonejutsu</h2>
      <div class="masonry-grid">${cloneCards}</div>
      <div class="section-cta-wrap">
        <a href="#/video?model=genjutsu-swap" class="btn-white-pill">Try Clonejutsu &#8599;</a>
      </div>
    </section>

    <!-- Section 5: Edit Image Split Feature Card -->
    <section class="section-block" aria-label="Edit Image">
      <div class="feature-card reverse motion-active">
        <div class="edit-demo-stage">
          <div class="edit-canvas-box">
            ${renderEditCapSvg(false)}
            <div class="edit-cap-after" id="edit-cap-after">${renderEditCapSvg(true)}</div>
            <div class="edit-box-overlay" aria-hidden="true"></div>
            <div class="edit-prompt-chip">
              <span style="color:var(--accent)">&#9679;</span>
              <span>make the cap navy</span>
            </div>
          </div>
        </div>
        <div class="feature-copy">
          <p class="eyebrow">PRECISION INPAINTING</p>
          <h2 class="feature-title">Edit image</h2>
          <p class="feature-desc">Only the box changes. The rest stays untouched.</p>
          <ol class="feature-steps">
            <li><span class="step-num">1</span> Pick a picture</li>
            <li><span class="step-num">2</span> Draw a box</li>
            <li><span class="step-num">3</span> Say what to change</li>
          </ol>
          <a href="#/templates?view=edit" class="btn-accent-pill">Try it</a>
        </div>
      </div>
    </section>

    <!-- Section 6: AI Avatars Horizontal Marquee -->
    <section class="section-block" aria-label="AI Avatars">
      <div class="feature-card motion-active">
        <div class="feature-copy">
          <p class="eyebrow">CONSISTENT CASTING</p>
          <h2 class="feature-title">AI avatars</h2>
          <p class="feature-desc">Build a person once. Cast them in every picture and video.</p>
          <a href="#/assets?view=avatars" class="btn-accent-pill">Build yours</a>
        </div>
        <div class="avatars-stage">
          <div style="display:flex;gap:12px;align-items:stretch">
            <a href="#/assets?view=avatars" class="avatar-card avatar-new-card">
              <span style="font-size:28px;line-height:1">+</span>
              <span>New avatar</span>
            </a>
            <div style="overflow:hidden;flex:1">
              <div class="avatars-rail is-scrolling">${avatarLoop}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 7: Video Masonry Grid -->
    <section class="section-block" aria-label="Video showcase">
      <h2 class="section-heading">Video</h2>
      <div class="masonry-grid">${videoCards}</div>
      <div class="section-cta-wrap">
        <a href="#/video" class="btn-white-pill">Open Video &#8599;</a>
      </div>
    </section>

    <!-- Section 8: Make a Film Full-Width Hero Card -->
    <section class="section-block" aria-label="Make a film">
      <a href="#/video?model=seedance-2&prompt=Luxury+car+commercial+mountain+pass+sunrise" class="film-hero-card">
        <img src="./assets/mclaren.jpg" alt="Sports car ready for commercial film generation" loading="lazy" width="1280" height="560">
        <div class="film-hero-scrim" aria-hidden="true"></div>
        <div class="film-hero-content">
          <p class="eyebrow">CINEMATIC AD BUILDER</p>
          <h2 class="film-hero-title">Make a film</h2>
          <p style="margin:0 0 20px;color:var(--ink-soft);font-size:15px">Turn a single prompt into a finished commercial shot with sound.</p>
          <span class="btn-accent-pill btn-lg">Start</span>
        </div>
      </a>
    </section>

    <!-- Section 9: Real Estate Feature Card -->
    <section class="section-block" aria-label="Real Estate listing tours">
      <div class="feature-card">
        <div class="feature-copy">
          <div class="re-steps">
            <span class="is-on">Photos</span> &rarr; <span>Order</span> &rarr; <span>Tour</span>
          </div>
          <h2 class="feature-title">Real estate</h2>
          <p class="feature-desc">Turn still listing photos into smooth cinematic property walkthrough tours in minutes.</p>
          <a href="#/storyboarding?tab=templates" class="btn-accent-pill">Try it &#8599;</a>
        </div>
        <div class="re-visual-wrap">
          ${renderRealEstateArt()}
          <span class="re-tag">Listing tour</span>
        </div>
      </div>
    </section>

    <!-- Section 10: Pictures Masonry Grid -->
    <section class="section-block" aria-label="Pictures and templates showcase">
      <h2 class="section-heading">Pictures</h2>
      <div class="masonry-grid">${pictureCards}</div>
      <div class="section-cta-wrap">
        <a href="#/templates" class="btn-white-pill">Open Templates &#8599;</a>
      </div>
    </section>

    <footer class="site-footer-mini">
      <span>Orbis Studio Clone Demo &mdash; built to inspect &amp; evaluate rebuilding <strong>studio.orbismedia.ca</strong></span>
      <div class="footer-links">
        <a href="#/studio">Studio</a>
        <a href="#/video">Video</a>
        <a href="#/templates">Templates</a>
        <a href="#/canvas">Canvas</a>
        <button type="button" data-open-submit>Submit work</button>
        <button type="button" id="footer-privacy-btn">Privacy</button>
      </div>
    </footer>
  `;
}
