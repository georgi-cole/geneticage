import {escapeHTML as esc, uiIcon} from './ui-components.mjs';
import {articles, featuredArticleId, sources} from './longevity/catalog.mjs';

const evidenceLabels = {
  guideline: 'Public health guidance',
  preclinical: 'Animal research · Preprint',
  human: 'Human trials',
  observational: 'Observational human research',
  safety: 'Flu guidance and safety',
};

const topics = {
  movement: ['fitness', 'Movement & strength', 'copper'],
  food: ['leaf', 'Food choices', 'sage'],
  sleep: ['eclipse', 'Sleep routines', 'lilac'],
  'quit-smoking': ['pulse', 'Quit smoking', 'blue'],
  'vitamin-c': ['sun', 'Vitamin C & immune cells', 'copper'],
  'nad-precursors': ['bionic', 'NAD⁺ precursors', 'lilac'],
  'green-tea': ['tea', 'Green tea & extracts', 'sage'],
  resveratrol: ['diamond', 'Resveratrol', 'lilac'],
  'vitamin-a-flu': ['shield', 'Vitamin A & flu', 'blue'],
};

const disclaimer = {
  en: 'This library summarizes research for general education. Benefits and risks vary with your health and medicines. Ask a licensed healthcare professional or pharmacist before starting a supplement or changing treatment. For guidance based on genetic results, speak with a clinical geneticist or a clinician trained in pharmacogenomics.',
  bg: 'Библиотеката обобщава научни изследвания с образователна цел. Ползите и рисковете зависят от здравето ви и лекарствата, които приемате. Консултирайте се с лицензиран медицински специалист или фармацевт, преди да започнете прием на добавка или да промените лечението си. За насоки въз основа на генетични резултати се обърнете към клиничен генетик или лекар с подготовка по фармакогеномика.',
};

const localized = ({en, bg}) => `<span data-kq-en="${esc(en)}" data-kq-bg="${esc(bg)}">${esc(en)}</span>`;
const articleText = (article, field) => localized({en: article.en[field], bg: article.bg[field]});
export const longevityArticle = id => articles.find(article => article.id === id);
export const longevitySource = id => Object.hasOwn(sources, id) ? sources[id] : undefined;

function disclaimerBlock() {
  return `<details class="biohacks-disclosure longevity-disclaimer">
    <summary>${uiIcon('spark')}<span>About this guidance</span>${uiIcon('down')}</summary>
    <p>${localized(disclaimer)}</p>
  </details>`;
}

function articleLink(article) {
  const [symbol, label, tint] = topics[article.id] || ['biohacks', '', 'copper'];
  return `<li><button class="biohacks-topic" type="button" data-action="longevity-article" data-id="${esc(article.id)}" data-tint="${tint}">
    <span class="biohacks-symbol">${uiIcon(symbol)}</span>
    <span class="biohacks-topic-text"><strong>${label || articleText(article, 'title')}</strong>${article.section === 'research' ? `<span>${evidenceLabels[article.evidence]}</span>` : ''}</span>
    ${uiIcon('forward')}
  </button></li>`;
}

export function longevityFeature() {
  return `<section class="longevity-feature" aria-labelledby="longevity-feature-title">
    <span class="biohacks-symbol" data-tint="sage">${uiIcon('biohacks')}</span>
    <div><h2 id="longevity-feature-title">Biohacks</h2><p>Healthy aging guides</p></div>
    <button class="text-btn" type="button" data-action="longevity">Explore Biohacks ${uiIcon('forward')}</button>
  </section>`;
}

export function reportLongevityLink(goal) {
  if (goal === 'profile') return '<button class="text-btn longevity-report-link" type="button" data-action="longevity">Explore healthy aging guides</button>';
  if (!['fitness', 'functional'].includes(goal)) return '';
  return '<button class="text-btn longevity-report-link" type="button" data-action="longevity-article" data-id="movement">Explore the movement and strength guide</button>';
}

function featuredGuide(article) {
  return `<button class="biohacks-hero" type="button" data-action="longevity-article" data-id="${esc(article.id)}">
    <span class="biohacks-hero-text">
      <span class="biohacks-feature-label">Featured guide</span>
      <strong>${articleText(article, 'title')}</strong>
      <span class="biohacks-hero-summary">${articleText(article, 'summary')}</span>
      <span class="biohacks-hero-action">Open guide ${uiIcon('forward')}</span>
    </span>
  </button>`;
}

function catalogue(section) {
  const isGuides = section === 'guides';
  const featured = longevityArticle(featuredArticleId);
  const items = articles.filter(article => article.section === section && (!isGuides || article !== featured));
  return `<header class="biohacks-heading">
    <h1>Biohacks</h1>
    <p>Everyday habits and the science behind healthy aging.</p>
  </header>
  <div class="biohacks-switch" role="group" aria-label="Browse Biohacks">
    <button type="button" data-action="longevity-section" data-section="guides" aria-pressed="${isGuides}" aria-controls="biohacks-topics">${uiIcon('leaf')}<span>Everyday habits</span></button>
    <button type="button" data-action="longevity-section" data-section="research" aria-pressed="${!isGuides}" aria-controls="biohacks-topics">${uiIcon('biohacks')}<span>Research notes</span></button>
  </div>
  <section id="biohacks-topics" class="biohacks-collection" aria-label="${isGuides?'Everyday habits':'Research notes'}">
    ${isGuides ? featuredGuide(featured) : '<p class="biohacks-research-intro">See what studies measured and what’s still uncertain.</p>'}
    ${items.length ? `<ul class="biohacks-cards" data-section="${section}">${items.map(articleLink).join('')}</ul>` : ''}
  </section>`;
}

function formatDate(value) {
  const formats = {dateStyle: 'medium', timeZone: 'UTC'};
  const date = new Date(value);
  return localized({en: new Intl.DateTimeFormat('en-GB', formats).format(date), bg: new Intl.DateTimeFormat('bg-BG', formats).format(date)});
}

function articleDetail(article) {
  const [symbol, , tint] = topics[article.id] || ['biohacks', '', 'copper'];
  return `<article class="longevity-reading">
    <header class="biohacks-takeaway" data-tint="${tint}">
      <div class="biohacks-study"><span class="biohacks-symbol">${uiIcon(symbol)}</span><span>${evidenceLabels[article.evidence]}</span></div>
      <h1>${articleText(article, 'title')}</h1>
      <p>${articleText(article, 'summary')}</p>
    </header>
    <section class="biohacks-action"><h2>${uiIcon('check')} What you can do</h2><p>${articleText(article, 'action')}</p></section>
    <section class="biohacks-safety"><h2>${uiIcon('shield')} Safety and suitability</h2><p>${articleText(article, 'safety')}</p></section>
    <details class="biohacks-disclosure biohacks-evidence">
      <summary>${uiIcon('report')}<span>Evidence & sources</span>${uiIcon('down')}</summary>
      <div class="biohacks-evidence-body">
        <h2>What the evidence shows</h2><p>${articleText(article, 'findings')}</p>
        <h2>Sources</h2><ul class="source-list">${article.sourceIds.map(id => {
          const {url, label} = longevitySource(id);
          return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-longevity-source="${esc(id)}">${localized(label)} ${uiIcon('external')}</a></li>`;
        }).join('')}</ul>
        <div class="biohacks-review">
          <p><span>Content updated</span> <time datetime="${esc(article.updatedOn)}">${formatDate(article.updatedOn)}</time></p>
          ${article.reviewedOn ? `<p><span>Clinically reviewed</span> <time datetime="${esc(article.reviewedOn)}">${formatDate(article.reviewedOn)}</time> · <span data-no-translate>${esc(article.reviewedBy)}</span></p>` : '<p>Clinical review pending</p>'}
        </div>
      </div>
    </details>
  </article>`;
}

export function renderLongevity(id, section = 'guides') {
  const article = longevityArticle(id);
  return `<div class="wrap app-screen longevity-screen${article ? ' biohacks-article-screen' : ''}">
    ${article ? articleDetail(article) : catalogue(section)}
    ${disclaimerBlock()}
  </div>`;
}
