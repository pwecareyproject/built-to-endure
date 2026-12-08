import { CURATED_WORKS, TERM_DEFINITIONS } from '../data/works.js';
import { initPixelFallCanvas } from './pixel-fall.js';

let activeTerm = null;

function initTermDefinitions() {
  const triggers = document.querySelectorAll('.term-trigger');
  const card = document.getElementById('term-definition-card');
  const titleEl = document.getElementById('term-definition-title');
  const bodyEl = document.getElementById('term-definition-body');
  const closeBtn = document.getElementById('term-definition-close');
  if (!triggers.length || !card) return;

  function closeCard() {
    activeTerm = null;
    card.hidden = true;
    triggers.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-expanded', 'false');
    });
  }

  function openTerm(key) {
    const entry = TERM_DEFINITIONS[key];
    if (!entry) return;
    activeTerm = key;
    titleEl.textContent = entry.term;
    bodyEl.innerHTML = entry.definition;
    card.hidden = false;
    triggers.forEach((t) => {
      const isCurrent = t.dataset.term === key;
      t.classList.toggle('is-active', isCurrent);
      t.setAttribute('aria-expanded', isCurrent ? 'true' : 'false');
    });
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.term;
      if (activeTerm === key) {
        closeCard();
        return;
      }
      openTerm(key);
    });
  });

  bodyEl.addEventListener('click', (e) => {
    const link = e.target.closest('.term-inline-link');
    if (link) openTerm(link.dataset.term);
  });

  closeBtn?.addEventListener('click', closeCard);
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = CURATED_WORKS
    .map(
      (w) => `
      <article class="plate-card" data-work-id="${w.id}" tabindex="0" role="button" aria-label="Open dossier for ${w.title}">
        <div class="plate-card__media">
          <img src="${w.image}" alt="${w.title}" loading="lazy" />
        </div>
        <div class="plate-card__body">
          <div class="plate-card__meta">
            <span>${w.plate} · ${w.category}</span>
            <span>${w.year}</span>
          </div>
          <h3 class="plate-card__title">${w.title}</h3>
          <p class="plate-card__subtitle">${w.subtitle}</p>
          <div class="plate-card__stats">
            <div>
              <span class="stat-cell__label">Stars</span>
              <span class="stat-cell__value">${w.metrics.starsLabel}</span>
            </div>
            <div>
              <span class="stat-cell__label">Citations</span>
              <span class="stat-cell__value">${w.metrics.citationsLabel}</span>
            </div>
            <div>
              <span class="stat-cell__label">Forks</span>
              <span class="stat-cell__value">${w.metrics.reproductionsLabel}</span>
            </div>
          </div>
        </div>
      </article>`
    )
    .join('');

  grid.querySelectorAll('.plate-card').forEach((card) => {
    const open = () => openDossier(card.dataset.workId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function openDossier(workId) {
  const work = CURATED_WORKS.find((w) => w.id === workId);
  if (!work) return;

  const backdrop = document.getElementById('dossier-backdrop');
  const plateLabel = document.getElementById('dossier-plate');
  const body = document.getElementById('dossier-body');

  plateLabel.textContent = `${work.plate} · ${work.category} · ${work.year}`;

  const breakdownLabels = {
    reproducibility: 'Reproducibility',
    openHardware: 'Open Hardware / Stack',
    documentation: 'Documentation',
    communityForks: 'Community Forking',
    longevityPotential: 'Longevity',
  };

  const analysisSection = work.whyItEndures
    ? `
      <div class="dossier-section">
        <h4>Notes</h4>
        <p class="dossier-prose">${work.whyItEndures}</p>
      </div>`
    : '';

  const voicesSection =
    work.communityVoices && work.communityVoices.length > 0
      ? `
      <div class="dossier-section">
        <div class="x-gallery-header">
          <h4>Community Reception</h4>
          <div class="x-gallery-nav">
            <button type="button" class="x-gallery-btn" data-x-dir="-1" aria-label="Previous posts">←</button>
            <button type="button" class="x-gallery-btn" data-x-dir="1" aria-label="Next posts">→</button>
          </div>
        </div>
        <div class="x-post-grid" id="x-post-grid">
          ${work.communityVoices
            .map((v) => {
              if (v.url) {
                const embedUrl = v.url.replace('https://x.com/', 'https://twitter.com/');
                return `
                  <div class="x-embed-slot">
                    <blockquote class="twitter-tweet" data-dnt="true" data-conversation="none">
                      <p lang="en" dir="ltr">${v.quote}</p>
                      &mdash; ${v.author || ''} (${v.handle || ''})
                      <a href="${embedUrl}">View on X</a>
                    </blockquote>
                  </div>`;
              }
              return `
                <div class="voice-entry">
                  <blockquote>“${v.quote}”</blockquote>
                  <cite>— ${v.source || ''}</cite>
                </div>`;
            })
            .join('')}
        </div>
      </div>`
      : '';

  body.innerHTML = `
    <figure class="dossier-figure">
      <img src="${work.image}" alt="${work.title}" />
      <figcaption>${work.imageCaption}</figcaption>
    </figure>

    <h2 class="dossier-title" id="dossier-title">${work.title}</h2>
    <p class="dossier-subtitle">${work.subtitle}</p>

    <div class="dossier-links">
      <a class="dossier-link" href="${work.links.code}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a class="dossier-link" href="${work.links.paper}" target="_blank" rel="noopener noreferrer">Paper ↗</a>
      <a class="dossier-link" href="${work.links.website}" target="_blank" rel="noopener noreferrer">Project Page ↗</a>
    </div>

    ${analysisSection}

    <div class="dossier-section">
      <h4>Metrics</h4>
      <div class="metric-bars">
        ${Object.entries(work.metrics.breakdown)
          .map(
            ([k, val]) => `
          <div class="metric-bar-row">
            <span>${breakdownLabels[k] || k}</span>
            <div class="metric-bar-track">
              <div class="metric-bar-fill" style="width:${val}%"></div>
            </div>
            <span style="text-align:right;">${val}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="dossier-section">
      <h4>Ecosystem</h4>
      <div class="derivative-table">
        ${work.derivatives
          .map(
            (d) => `
          <div class="derivative-row">
            <code>${d.name}</code>
            <span>${d.note}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>

    ${voicesSection}
  `;

  body.querySelectorAll('.x-gallery-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = body.querySelector('#x-post-grid');
      if (!track) return;
      const dir = Number(btn.dataset.xDir) || 1;
      track.scrollBy({ left: dir * 340, behavior: 'smooth' });
    });
  });

  const embedTrack = body.querySelector('#x-post-grid');
  if (embedTrack && window.twttr?.widgets?.load) {
    window.twttr.widgets.load(embedTrack);
  }

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDossier() {
  const backdrop = document.getElementById('dossier-backdrop');
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initDossierEvents() {
  const backdrop = document.getElementById('dossier-backdrop');
  const closeBtn = document.getElementById('dossier-close');

  closeBtn?.addEventListener('click', closeDossier);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDossier();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop?.classList.contains('is-open')) {
      closeDossier();
    }
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('[data-section]');
  const navLinks = document.querySelectorAll('[data-room]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.room === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener('DOMContentLoaded', () => {
  initPixelFallCanvas();
  initTermDefinitions();
  renderGallery();
  initDossierEvents();
  initScrollSpy();
});
