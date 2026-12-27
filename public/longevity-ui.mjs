import {escapeHTML as esc, uiIcon} from './ui-components.mjs';
import {articles, defaultLongevityCategory, featuredGuideId, longevityCategories, sources} from './longevity/catalog.mjs';
import {BIOHACKS_AMOUNT, BIOHACKS_CURRENCY} from './longevity/plan.mjs';

const topics = {
  movement: ['fitness', 'Movement & strength', 'copper'],
  food: ['leaf', 'Food choices', 'sage'],
  sleep: ['eclipse', 'Sleep routines', 'lilac'],
  'quit-smoking': ['pulse', 'Quit smoking', 'blue'],
  'vitamin-c': ['sun', '', 'copper'],
  'nad-precursors': ['bionic', '', 'lilac'],
  'green-tea': ['tea', '', 'sage'],
  resveratrol: ['diamond', '', 'lilac'],
  'vitamin-a-flu': ['shield', '', 'blue'],
  'fermented-foods': ['leaf', '', 'sage'],
  'balance-training': ['fitness', '', 'blue'],
  'creatine-strength': ['fitness', '', 'blue'],
  'earlier-dinner': ['eclipse', '', 'copper'],
  'potassium-salt': ['pulse', '', 'blue'],
  'plant-variety': ['leaf', '', 'sage'],
  'ultra-processed-foods': ['leaf', '', 'copper'],
  'cycling-immune-aging': ['fitness', '', 'blue'],
  'gum-health': ['pulse', '', 'sage'],
  'zoster-vaccine': ['shield', '', 'lilac'],
  'saline-nasal-spray': ['shield', '', 'blue'],
  'post-meal-walk': ['fitness', '', 'sage'],
  'daily-sunscreen': ['sun', '', 'copper'],
  'sauna-heart': ['pulse', '', 'copper'],
  'caffeine-and-sleep': ['eclipse', '', 'lilac'],
  'stair-exercise': ['fitness', '', 'blue'],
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
    <span class="biohacks-topic-text"><strong>${label || articleText(article, 'title')}</strong></span>
    ${uiIcon('forward')}
  </button></li>`;
}

function studyArtwork(article) {
  return `<span class="biohacks-study-art" data-artwork="${esc(article.id)}">
    <span class="biohacks-art-object">
      <img src="/assets/biohacks/${esc(article.id)}.webp" width="560" height="560" alt="" decoding="async" loading="lazy">
      <span class="biohacks-art-gloss" aria-hidden="true"></span>
    </span>
  </span>`;
}

function studyCard(article, subscribed) {
  const locked = article.locked && !subscribed;
  return `<li><button class="biohacks-story" type="button" data-action="longevity-article" data-id="${esc(article.id)}"${locked ? ' data-locked="true"' : ''}>
    <span class="biohacks-story-text"><strong>${articleText(article, 'title')}</strong>${localized(article.study.preview.summary)}</span>
    ${locked ? '<span class="sr-only">Subscription required</span>' : ''}
    ${studyArtwork(article)}
    ${uiIcon(locked ? 'lock' : 'forward')}
  </button></li>`;
}

export function longevityFeature() {
  return `<section class="longevity-feature" aria-labelledby="longevity-feature-title">
    <span class="biohacks-symbol" data-tint="sage">${uiIcon('biohacks')}</span>
    <div><h2 id="longevity-feature-title">Biohacks</h2><p>Research on aging</p></div>
    <button class="text-btn" type="button" data-action="longevity">Explore Biohacks ${uiIcon('forward')}</button>
  </section>`;
}

export function reportLongevityLink(goal) {
  if (goal === 'profile') return '<button class="text-btn longevity-report-link" type="button" data-action="longevity">Explore Biohacks</button>';
  if (!['fitness', 'functional'].includes(goal)) return '';
  return '<button class="text-btn longevity-report-link" type="button" data-action="longevity-article" data-id="movement">Explore the movement and strength guide</button>';
}

function featuredGuide(article) {
  return `<button class="biohacks-hero" type="button" data-action="longevity-article" data-id="${esc(article.id)}" data-cover="${esc(article.id)}">
    <span class="biohacks-hero-text">
      <span class="biohacks-feature-label">Featured guide</span>
      <strong>${articleText(article, 'title')}</strong>
      <span class="biohacks-hero-summary">${articleText(article, 'summary')}</span>
      <span class="biohacks-hero-action">Open guide ${uiIcon('forward')}</span>
    </span>
  </button>`;
}

function catalogue(section, subscribed) {
  const category = Object.hasOwn(longevityCategories, section) ? section : defaultLongevityCategory;
  const items = articles.filter(article => article.category === category);
  return `<header class="biohacks-heading biohacks-catalogue-heading">
    <div><h1>Biohacks</h1><p>Research on aging and immunity</p></div>
    <button class="text-btn" type="button" data-action="membership">Biohacks Plus ${uiIcon('forward')}</button>
  </header>
  <div class="biohacks-switch" role="group" aria-label="Browse Biohacks">
    ${Object.entries(longevityCategories).map(([id, {label, icon}]) =>
      `<button type="button" data-action="longevity-section" data-section="${id}" aria-pressed="${id === category}" aria-controls="biohacks-topics">${uiIcon(icon)}<span>${label}</span></button>`).join('')}
  </div>
  <section id="biohacks-topics" class="biohacks-collection" aria-label="${longevityCategories[category].label}">
    ${items.length
      ? `<ul class="biohacks-cards" data-section="research">${items.map(article => studyCard(article, subscribed)).join('')}</ul>`
      : '<p class="biohacks-empty">No studies in this category yet.</p>'}
  </section>
  <button class="text-btn biohacks-guides-link" type="button" data-action="longevity-guides"><span>Health basics</span>${uiIcon('forward')}</button>`;
}

const price = locale => new Intl.NumberFormat(locale, {style: 'currency', currency: BIOHACKS_CURRENCY.toUpperCase()}).format(BIOHACKS_AMOUNT / 100);

export function renderMembership({topic, subscribed, pending, canManage, canCheckout, signedIn, native, preview, test, creditAvailable, message}) {
  const article = longevityArticle(topic);
  return `<div class="wrap app-screen longevity-screen biohacks-membership">
    <header class="biohacks-takeaway${article ? ' biohacks-takeaway-illustrated' : ''}">
      <div class="biohacks-takeaway-copy">
        <div class="biohacks-study">${uiIcon(subscribed ? 'check' : 'lock')}${subscribed ? '<span>Active subscription</span>' : ''}</div>
        <h1>Biohacks Plus</h1>
        ${article ? `<p>${articleText(article, 'title')}</p>` : ''}
        <div class="biohacks-price"><strong>${localized({en: price('en-IE'), bg: price('bg-BG')})}</strong><span> / month</span></div>
      </div>
      ${article ? studyArtwork(article) : ''}
    </header>
    <section class="biohacks-action biohacks-plan">
      <h2>Included in your subscription</h2>
      <ul>
        <li>${uiIcon('check')}<span>Read every Biohack, including new articles as they are published.</span></li>
        <li>${uiIcon('report')}<span>Unlock one full report per paid month at no extra charge.</span></li>
      </ul>
      <p>Report credits reset each billing month. Reports you unlock stay in your account.</p>
      <p>Renews monthly until cancelled. Cancel in Manage subscription.</p>
      ${message ? `<p role="status">${esc(message)}</p>` : ''}
      ${subscribed && creditAvailable ? '<p class="biohacks-credit">1 report credit available</p>' : ''}
      ${!subscribed && !canCheckout ? `<p>${preview ? 'Checkout is unavailable in this preview.' : native ? 'Subscription purchases are unavailable in this app.' : 'Subscriptions are currently unavailable.'}</p>` : ''}
      ${test && canCheckout ? '<p>Test checkout · no real charge</p>' : ''}
      <div class="actions">
        ${subscribed && article ? `<button class="btn" type="button" data-action="longevity-article" data-id="${esc(article.id)}">Read this Biohack</button>` : ''}
        ${subscribed && creditAvailable ? '<button class="btn secondary" type="button" data-action="membership-reports">Choose a saved report</button>' : ''}
        ${!subscribed && canCheckout && !canManage ? `<button class="btn" type="button" data-action="${signedIn ? 'membership-checkout' : 'membership-signin'}">${signedIn ? pending ? 'Continue subscription checkout' : 'Subscribe monthly' : 'Sign in to subscribe'}</button>` : ''}
        ${native && !signedIn ? '<button class="btn secondary" type="button" data-action="membership-signin">Sign in to access your subscription</button>' : ''}
        ${canManage ? '<button class="btn secondary" type="button" data-action="membership-manage">Manage subscription</button>' : ''}
        ${signedIn && !native && (subscribed || canCheckout || pending || canManage) ? '<button class="text-btn" type="button" data-action="membership-refresh">Check subscription status</button>' : ''}
      </div>
    </section>
  </div>`;
}

function guideLibrary() {
  const featured = longevityArticle(featuredGuideId);
  const guides = articles.filter(article => article.section === 'guides' && article !== featured);
  return `<header class="biohacks-heading"><h1>Health basics</h1></header>
    <section class="biohacks-collection" aria-label="Health basics">
      ${featuredGuide(featured)}
      <ul class="biohacks-cards" data-section="guides">${guides.map(articleLink).join('')}</ul>
    </section>`;
}

function formatDate(value) {
  const formats = {dateStyle: 'medium', timeZone: 'UTC'};
  const date = new Date(value);
  return localized({en: new Intl.DateTimeFormat('en-GB', formats).format(date), bg: new Intl.DateTimeFormat('bg-BG', formats).format(date)});
}

function studyFindings(article) {
  return `<section class="biohacks-findings">
    <h2>What the study found</h2>
    <dl class="biohacks-measures">${article.study.measures.map(({value, label}) =>
      `<div><dt>${localized(label)}</dt><dd>${localized(value)}</dd></div>`).join('')}</dl>
    <p>${articleText(article, 'findings')}</p>
  </section>`;
}

function studyMechanism({mechanism}) {
  return `<details class="biohacks-disclosure biohacks-mechanism">
    <summary>${uiIcon('science')}<span>The science behind it</span>${uiIcon('down')}</summary>
    <div class="biohacks-mechanism-body">${mechanism.map(({title, body}) =>
      `<section><h2>${localized(title)}</h2><p>${localized(body)}</p></section>`).join('')}</div>
  </details>`;
}

function articleDetail(article) {
  const [symbol, , tint] = topics[article.id] || ['biohacks', '', 'copper'];
  const study = article.study;
  const practice = article.en.action
    ? `<section class="biohacks-action"><h2>${uiIcon('check')} What you can do</h2><p>${articleText(article, 'action')}</p></section>`
    : '';
  return `<article class="longevity-reading">
    <header class="biohacks-takeaway${study ? ' biohacks-takeaway-illustrated' : ''}" data-tint="${tint}">
      <div class="biohacks-takeaway-copy">
        <div class="biohacks-study"><span class="biohacks-symbol">${uiIcon(symbol)}</span>${study ? localized(study.preview.label) : '<span>Public health guidance</span>'}</div>
        <h1>${articleText(article, 'title')}</h1>
        <p>${articleText(article, 'summary')}</p>
      </div>
      ${study ? studyArtwork(article) : ''}
    </header>
    ${study ? studyFindings(article) : ''}
    ${study ? `<section class="biohacks-action"><h2>${uiIcon('pulse')} Why it matters</h2><p>${articleText(article, 'whyItMatters')}</p></section>` : ''}
    ${practice}
    ${study ? '' : `<section class="biohacks-safety"><h2>${uiIcon('shield')} Safety and suitability</h2><p>${articleText(article, 'safety')}</p></section>`}
    ${study ? studyMechanism(study) : ''}
    <details class="biohacks-disclosure biohacks-evidence">
      <summary>${uiIcon('report')}<span>${study ? 'Sources & safety' : 'Evidence & sources'}</span>${uiIcon('down')}</summary>
      <div class="biohacks-evidence-body">
        ${study ? '' : `<h2>What the evidence shows</h2><p>${articleText(article, 'findings')}</p>`}
        <h2>Sources</h2><ul class="source-list">${article.sourceIds.map(id => {
          const {url, label} = longevitySource(id);
          return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-longevity-source="${esc(id)}">${localized(label)} ${uiIcon('external')}</a></li>`;
        }).join('')}</ul>
        ${study ? `<h2>${article.category === 'supplements' ? 'Supplement safety' : 'Safety and suitability'}</h2><p>${articleText(article, 'safety')}</p>` : ''}
        <div class="biohacks-review">
          <p><span>Content updated</span> <time datetime="${esc(article.updatedOn)}">${formatDate(article.updatedOn)}</time></p>
          ${article.reviewedOn ? `<p><span>Clinically reviewed</span> <time datetime="${esc(article.reviewedOn)}">${formatDate(article.reviewedOn)}</time> · <span data-no-translate>${esc(article.reviewedBy)}</span></p>` : '<p>Clinical review pending</p>'}
        </div>
      </div>
    </details>
  </article>`;
}

export function renderLongevity(id, section = defaultLongevityCategory, {subscribed = false, memberArticle} = {}) {
  const card = longevityArticle(id);
  const article = card?.locked ? subscribed && memberArticle?.id === id && memberArticle : card;
  const content = article ? articleDetail(article) : section === 'guides' ? guideLibrary() : catalogue(section, subscribed);
  return `<div class="wrap app-screen longevity-screen${article ? ' biohacks-article-screen' : ''}">
    ${content}
    ${disclaimerBlock()}
  </div>`;
}
