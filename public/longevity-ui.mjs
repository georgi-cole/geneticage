import {escapeHTML as esc, uiIcon} from './ui-components.mjs';
import {articles, defaultLongevityCategory, longevityCategories, sources} from './longevity/catalog.mjs';
import {BIOHACKS_AMOUNT, BIOHACKS_CURRENCY} from './longevity/plan.mjs';
import {newsStory, renderNewsFeed, renderNewsStory} from './news-ui.mjs';

const topics = {
  movement: ['fitness', 'copper'],
  food: ['leaf', 'sage'],
  sleep: ['eclipse', 'lilac'],
  'quit-smoking': ['pulse', 'blue'],
  alcohol: ['drop', 'copper'],
  recovery: ['fitness', 'lilac'],
  glucose: ['metabolic', 'copper'],
  radiation: ['shield', 'blue'],
  pollution: ['leaf', 'sage'],
  microplastics: ['science', 'blue'],
  'vitamin-c': ['sun', 'copper'],
  'nad-precursors': ['bionic', 'lilac'],
  'green-tea': ['tea', 'sage'],
  resveratrol: ['diamond', 'lilac'],
  'vitamin-a-flu': ['shield', 'blue'],
  'fermented-foods': ['leaf', 'sage'],
  'balance-training': ['fitness', 'blue'],
  'creatine-strength': ['fitness', 'blue'],
  'earlier-dinner': ['eclipse', 'copper'],
  'potassium-salt': ['pulse', 'blue'],
  'plant-variety': ['leaf', 'sage'],
  'ultra-processed-foods': ['leaf', 'copper'],
  'cycling-immune-aging': ['fitness', 'blue'],
  'gum-health': ['pulse', 'sage'],
  'zoster-vaccine': ['shield', 'lilac'],
  'saline-nasal-spray': ['shield', 'blue'],
  'post-meal-walk': ['fitness', 'sage'],
  'daily-sunscreen': ['sun', 'copper'],
  'sauna-heart': ['pulse', 'copper'],
  'caffeine-and-sleep': ['eclipse', 'lilac'],
  'stair-exercise': ['fitness', 'blue'],
};

const disclaimer = {
  en: 'This library summarizes research for general education. Benefits and risks vary with your health and medicines. Ask a licensed healthcare professional or pharmacist before starting a supplement or changing treatment. For guidance based on genetic results, speak with a clinical geneticist or a clinician trained in pharmacogenomics.',
  bg: 'Библиотеката обобщава научни изследвания с образователна цел. Ползите и рисковете зависят от здравето ви и лекарствата, които приемате. Консултирайте се с лицензиран медицински специалист или фармацевт, преди да започнете прием на добавка или да промените лечението си. За насоки въз основа на генетични резултати се обърнете към клиничен генетик или лекар с подготовка по фармакогеномика.',
};

const localized = ({en, bg}) => `<span data-kq-en="${esc(en)}" data-kq-bg="${esc(bg)}">${esc(en)}</span>`;
const articleText = (article, field) => localized({en: article.en[field], bg: article.bg[field]});
export const longevityArticle = id => articles.find(article => article.id === id);
export const longevitySource = id => Object.hasOwn(sources, id) ? sources[id] : undefined;

function articleSource(id) {
  const {url, label} = longevitySource(id);
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-longevity-source="${esc(id)}">${localized(label)} ${uiIcon('external')}</a>`;
}

function disclaimerBlock() {
  return `<details class="biohacks-disclosure longevity-disclaimer">
    <summary>${uiIcon('spark')}<span>About this guidance</span>${uiIcon('down')}</summary>
    <p>${localized(disclaimer)}</p>
  </details>`;
}

function studyArtwork(article) {
  return `<span class="biohacks-study-art" data-artwork="${esc(article.id)}">
    <span class="biohacks-art-object">
      <img src="/assets/biohacks/${esc(article.artwork ?? article.id)}.webp" width="560" height="560" alt="" decoding="async" loading="lazy">
      <span class="biohacks-art-gloss" aria-hidden="true"></span>
    </span>
  </span>`;
}

function articleCard(article, subscribed) {
  const locked = article.locked && !subscribed;
  return `<li><button class="biohacks-story" type="button" data-action="longevity-article" data-id="${esc(article.id)}"${locked ? ' data-locked="true"' : ''}>
    <span class="biohacks-story-text"><strong>${articleText(article, 'title')}</strong>${article.study ? localized(article.study.preview.summary) : articleText(article, 'summary')}</span>
    ${locked ? '<span class="sr-only">Subscription required</span>' : ''}
    ${studyArtwork(article)}
    ${uiIcon(locked ? 'lock' : 'forward')}
  </button></li>`;
}

export function longevityFeature() {
  return `<section class="longevity-feature" aria-labelledby="longevity-feature-title">
    <span class="biohacks-symbol" data-tint="sage">${uiIcon('biohacks')}</span>
    <div><h2 id="longevity-feature-title">Biohacks</h2><p>Research on aging</p></div>
    <div class="longevity-feature-actions">
      <button class="text-btn" type="button" data-action="longevity">Explore Biohacks ${uiIcon('forward')}</button>
      <button class="text-btn" type="button" data-action="longevity-guides">Health basics ${uiIcon('forward')}</button>
    </div>
  </section>`;
}

export function reportLongevityLink(goal) {
  if (goal === 'profile') return '<button class="text-btn longevity-report-link" type="button" data-action="longevity">Explore Biohacks</button>';
  if (!['fitness', 'functional'].includes(goal)) return '';
  return '<button class="text-btn longevity-report-link" type="button" data-action="longevity-article" data-id="movement">Explore the movement and strength guide</button>';
}

function catalogue(section, subscribed) {
  const category = Object.hasOwn(longevityCategories, section) ? section : defaultLongevityCategory;
  const items = articles.filter(article => article.category === category);
  return `<div id="biohacks-pane" class="biohacks-library-pane"><button class="biohacks-basics-entry" type="button" data-action="longevity-guides">
    <span class="biohacks-basics-copy"><strong>Health basics</strong><span>Free guides on food, sleep and everyday risks</span></span>
    ${studyArtwork(longevityArticle('food'))}
    ${uiIcon('forward')}
  </button>
  <div class="biohacks-switch" role="group" aria-label="Browse Biohacks">
    ${Object.entries(longevityCategories).map(([id, {label, icon}]) =>
      `<button type="button" data-action="longevity-section" data-section="${id}" aria-pressed="${id === category}" aria-controls="biohacks-topics">${uiIcon(icon)}<span>${label}</span></button>`).join('')}
  </div>
  <section id="biohacks-topics" class="biohacks-collection" aria-label="${longevityCategories[category].label}">
    ${items.length
      ? `<ul class="biohacks-cards">${items.map(article => articleCard(article, subscribed)).join('')}</ul>`
      : '<p class="biohacks-empty">No studies in this category yet.</p>'}
  </section></div>`;
}

function biohacksHeader(pane) {
  const panes = [['news', 'News'], ['library', 'Library'], ['guides', 'Health basics']];
  return `<header class="biohacks-heading biohacks-catalogue-heading">
    <div><h1>${pane === 'guides' ? 'Health basics' : 'Biohacks'}</h1><p>${pane === 'news' ? 'Science for healthier aging' : pane === 'guides' ? 'Evidence-based guides for daily life' : 'Research on aging and immunity'}</p></div>
    <button class="text-btn biohacks-membership-link" type="button" data-action="membership">Biohacks Plus ${uiIcon('forward')}</button>
  </header>
  <div class="biohacks-pane-switch" role="group" aria-label="Browse Biohacks sections">
    ${panes.map(([id, label]) => `<button type="button" data-action="longevity-pane" data-pane="${id}" aria-pressed="${id === pane}" aria-controls="biohacks-pane">${label}</button>`).join('')}
  </div>`;
}

const price = locale => new Intl.NumberFormat(locale, {style: 'currency', currency: BIOHACKS_CURRENCY.toUpperCase()}).format(BIOHACKS_AMOUNT / 100);

export function renderMembership({topic, subscribed, pending, canManage, canCheckout, signedIn, native, nativePrice, canRestore, preview, test, creditAvailable, message}) {
  const article = longevityArticle(topic);
  return `<div class="wrap app-screen longevity-screen biohacks-membership">
    <header class="biohacks-takeaway${article ? ' biohacks-takeaway-illustrated' : ''}">
      <div class="biohacks-takeaway-copy">
        <div class="biohacks-study">${uiIcon(subscribed ? 'check' : 'lock')}${subscribed ? '<span>Active subscription</span>' : ''}</div>
        <h1>Biohacks Plus</h1>
        ${article ? `<p>${articleText(article, 'title')}</p>` : ''}
        ${!native||nativePrice ? `<div class="biohacks-price"><strong>${native?esc(nativePrice):localized({en: price('en-IE'), bg: price('bg-BG')})}</strong><span> / month</span></div>` : ''}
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
        ${signedIn && (native ? canRestore || canManage : subscribed || canCheckout || pending || canManage) ? '<button class="text-btn" type="button" data-action="membership-refresh">Check subscription status</button>' : ''}
      </div>
    </section>
  </div>`;
}

function guideLibrary() {
  const groups = [['daily','Food, sleep & movement'], ['substances','Smoking & alcohol'], ['exposures','Everyday exposures']];
  return `<div id="biohacks-pane" class="biohacks-library-pane">
    ${groups.map(([group, label]) => `<section class="biohacks-collection" aria-labelledby="basics-${group}">
      <h2 class="biohacks-guide-group" id="basics-${group}">${label}</h2>
      <ul class="biohacks-cards">${articles.filter(article => article.guide?.group === group).map(article => articleCard(article)).join('')}</ul>
    </section>`).join('')}</div>`;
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

function researchProtocol(article) {
  if (!article.researchProtocol?.length) return '';
  return `<section class="biohacks-findings biohacks-protocol">
    <h2>Amounts and routines studied</h2>
    ${article.category === 'supplements'
      ? '<p class="biohacks-protocol-note">Study doses are for information. Ask your healthcare provider which supplement and dose, if any, are appropriate for you.</p>'
      : ''}
    ${article.researchProtocol.map(({title, body, sourceIds}) => `<div class="biohacks-protocol-entry">
      <h3>${localized(title)}</h3>
      <p>${localized(body)}</p>
      <ul class="source-list">${sourceIds.map(id => `<li>${articleSource(id)}</li>`).join('')}</ul>
    </div>`).join('')}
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
  const [symbol, tint] = topics[article.id] || ['biohacks', 'copper'];
  const study = article.study;
  const guide = article.guide;
  const practice = article.en.action
    ? `<section class="biohacks-action"><h2>${uiIcon('check')} ${article.category === 'supplements' ? 'What to ask your healthcare provider' : 'What you can do'}</h2><p>${articleText(article, 'action')}</p>
        ${guide ? `<dl class="biohacks-guide-steps">${guide.steps.map(({title, body}) =>
          `<div><dt>${localized(title)}</dt><dd>${localized(body)}</dd></div>`).join('')}</dl>` : ''}
      </section>`
    : '';
  return `<article class="longevity-reading">
    <header class="biohacks-takeaway biohacks-takeaway-illustrated" data-tint="${tint}">
      <div class="biohacks-takeaway-copy">
        <div class="biohacks-study"><span class="biohacks-symbol">${uiIcon(symbol)}</span>${study ? localized(study.preview.label) : '<span>Health basics</span>'}</div>
        <h1>${articleText(article, 'title')}</h1>
        <p>${articleText(article, 'summary')}</p>
      </div>
      ${studyArtwork(article)}
    </header>
    ${study ? studyFindings(article) : ''}
    ${study ? `<section class="biohacks-action"><h2>${uiIcon('pulse')} Why it matters for healthy aging</h2><p>${articleText(article, 'whyItMatters')}</p></section>`
      : `<section class="biohacks-findings"><h2>What the evidence shows</h2><p>${articleText(article, 'findings')}</p></section>`}
    ${researchProtocol(article)}
    ${practice}
    ${studyMechanism(study || guide)}
    <details class="biohacks-disclosure biohacks-evidence">
      <summary>${uiIcon('report')}<span>Sources & safety</span>${uiIcon('down')}</summary>
      <div class="biohacks-evidence-body">
        <h2>Sources</h2><ul class="source-list">${article.sourceIds.map(id => `<li>${articleSource(id)}</li>`).join('')}</ul>
        <h2>${article.category === 'supplements' ? 'Supplement safety' : 'Safety and suitability'}</h2><p>${articleText(article, 'safety')}</p>
        <div class="biohacks-review">
          <p><span>Content updated</span> <time datetime="${esc(article.updatedOn)}">${formatDate(article.updatedOn)}</time></p>
          ${article.reviewedOn ? `<p><span>Clinically reviewed</span> <time datetime="${esc(article.reviewedOn)}">${formatDate(article.reviewedOn)}</time> · <span data-no-translate>${esc(article.reviewedBy)}</span></p>` : '<p>Clinical review pending</p>'}
        </div>
      </div>
    </details>
  </article>`;
}

export function renderLongevity(id, section = defaultLongevityCategory, {subscribed = false, memberArticle, newsId, featuredNewsId} = {}) {
  const story = newsStory(newsId);
  if (story) return `<div class="wrap app-screen news-reader-screen">${renderNewsStory(story)}</div>`;
  const card = longevityArticle(id);
  const article = card?.locked ? subscribed && memberArticle?.id === id && memberArticle : card;
  const pane = ['news', 'guides'].includes(section) ? section : 'library';
  const content = article ? articleDetail(article)
    : biohacksHeader(pane) + (pane === 'news' ? renderNewsFeed(featuredNewsId) : pane === 'guides' ? guideLibrary() : catalogue(section, subscribed));
  return `<div class="wrap app-screen longevity-screen${article ? ' biohacks-article-screen' : ''}">
    ${content}
    ${article || pane !== 'news' ? disclaimerBlock() : ''}
  </div>`;
}
