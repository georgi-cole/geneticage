import {escapeHTML as esc, uiIcon} from './ui-components.mjs';
import {articles, featuredArticleId, sources} from './longevity/catalog.mjs';

const evidenceLabels = {
  guideline: 'Public health guidance',
  preclinical: 'Animal research · Preprint',
  human: 'Human trials',
  observational: 'Observational human research',
  safety: 'Flu guidance and safety',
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
  return `<aside class="longevity-disclaimer"><h2>Before acting on this information</h2><p>${localized(disclaimer)}</p></aside>`;
}

function articleLink(article) {
  return `<li><button class="longevity-card" type="button" data-action="longevity-article" data-id="${esc(article.id)}">
    <span><span class="longevity-evidence">${evidenceLabels[article.evidence]}</span><strong>${articleText(article, 'title')}</strong><span class="longevity-deck">${articleText(article, 'summary')}</span></span>
    ${uiIcon('forward')}
  </button></li>`;
}

export function longevityFeature() {
  const article = longevityArticle(featuredArticleId);
  return `<section class="longevity-feature" aria-labelledby="longevity-feature-title">
    <div><h2 id="longevity-feature-title">Longevity</h2><button class="text-btn longevity-feature-article" type="button" data-action="longevity-article" data-id="${esc(article.id)}">${articleText(article, 'title')} ${uiIcon('forward')}</button></div>
    <button class="text-btn" type="button" data-action="longevity">Browse Longevity ${uiIcon('forward')}</button>
  </section>`;
}

export function reportLongevityLink(goal) {
  if (goal === 'profile') return '<button class="text-btn longevity-report-link" type="button" data-action="longevity">Explore healthy aging guides</button>';
  if (!['fitness', 'functional'].includes(goal)) return '';
  return '<button class="text-btn longevity-report-link" type="button" data-action="longevity-article" data-id="movement">Explore the movement and strength guide</button>';
}

function catalogueSection(section, heading, introduction) {
  return `<section class="longevity-section" aria-labelledby="longevity-${section}">
    <h2 id="longevity-${section}">${heading}</h2><p>${introduction}</p>
    <ul class="longevity-list">${articles.filter(article => article.section === section).map(articleLink).join('')}</ul>
  </section>`;
}

function formatDate(value) {
  const formats = {dateStyle: 'medium', timeZone: 'UTC'};
  const date = new Date(value);
  return localized({en: new Intl.DateTimeFormat('en-GB', formats).format(date), bg: new Intl.DateTimeFormat('bg-BG', formats).format(date)});
}

function articleDetail(article) {
  return `<article class="longevity-reading">
    <header>
      <p class="longevity-evidence">${evidenceLabels[article.evidence]}</p>
      <h1>${articleText(article, 'title')}</h1>
      <p class="longevity-intro">${articleText(article, 'summary')}</p>
    </header>
    <section><h2>What the evidence shows</h2><p>${articleText(article, 'findings')}</p></section>
    <section><h2>What you can do</h2><p>${articleText(article, 'action')}</p></section>
    <section class="longevity-safety"><h2>Safety and suitability</h2><p>${articleText(article, 'safety')}</p></section>
    <section><h2>Sources</h2><ul class="source-list">${article.sourceIds.map(id => {
      const {url, label} = longevitySource(id);
      return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-longevity-source="${esc(id)}">${localized(label)} ${uiIcon('external')}</a></li>`;
    }).join('')}</ul></section>
    <p class="longevity-meta"><span>Content updated</span> <time datetime="${esc(article.updatedOn)}">${formatDate(article.updatedOn)}</time></p>
    ${article.reviewedOn ? `<p class="longevity-meta"><span>Clinically reviewed</span> <time datetime="${esc(article.reviewedOn)}">${formatDate(article.reviewedOn)}</time> · <span data-no-translate>${esc(article.reviewedBy)}</span></p>` : '<p class="longevity-meta">Clinical review pending</p>'}
  </article>`;
}

export function renderLongevity(id) {
  const article = longevityArticle(id);
  return `<div class="wrap app-screen longevity-screen">
    ${article ? articleDetail(article) : `<header class="longevity-heading"><h1>Longevity</h1><p>Practical guidance and research on healthy aging.</p></header>
      ${catalogueSection('guides', 'Start here', 'Everyday actions grounded in public health guidance.')}
      ${catalogueSection('research', 'What research says', 'See what researchers measured and which questions remain open.')}`}
    ${disclaimerBlock()}
  </div>`;
}
