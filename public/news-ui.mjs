import {escapeHTML as esc, uiIcon} from './ui-components.mjs';
import {stories} from './news/catalog.mjs';

const localized = ({en, bg}) => '<span data-kq-en="' + esc(en) + '" data-kq-bg="' + esc(bg) + '">' + esc(en) + '</span>';
const readTime = minutes => localized({en: minutes + ' min read', bg: minutes + ' мин четене'});
const arrow = uiIcon('forward');

export const newsStory = id => stories.find(story => story.id === id);
export const newsSource = (storyId, sourceId) => newsStory(storyId)?.sources.find(source => source.id === sourceId);

const lastFeaturedNewsKey = 'kq-last-featured-news';
const calendarDay = date => [
  date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0'),
].join('-');

export function selectFeaturedNews(catalogue, {now = new Date(), previousId, random = Math.random} = {}) {
  const month = now.getMonth() - 2;
  const lastDay = new Date(now.getFullYear(), month + 1, 0).getDate();
  const earliest = calendarDay(new Date(now.getFullYear(), month, Math.min(now.getDate(), lastDay)));
  const latest = calendarDay(now);
  const recent = catalogue.filter(({publishedOn}) => publishedOn >= earliest && publishedOn <= latest);
  const choices = recent.length > 1 ? recent.filter(story => story.id !== previousId) : recent;
  return choices[Math.floor(random() * choices.length)]?.id;
}

export function startNewsLaunch() {
  let previousId;
  try { previousId = globalThis.localStorage?.getItem(lastFeaturedNewsKey); } catch { /* Storage is optional. */ }
  const id = selectFeaturedNews(stories, {previousId});
  if (id) {
    try { globalThis.localStorage?.setItem(lastFeaturedNewsKey, id); } catch { /* Storage is optional. */ }
  }
  return id;
}

function artwork(story, eager = false) {
  const loading = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return '<img src="/assets/' + esc(story.art.path) + '" alt="" decoding="async" ' + loading + '>';
}

function storyCard(story, isFeatured = false) {
  const stat = story.cardStat && '<span class="news-card-stat"><strong>' + localized(story.cardStat.value) + '</strong> ' + localized(story.cardStat.label) + '</span>';
  return '<button class="news-card' + (isFeatured ? ' news-featured' : '') + '" data-action="news-story" data-id="' + esc(story.id) + '" type="button">'
    + '<span class="news-art" data-mode="' + esc(story.art.mode) + '">' + artwork(story, isFeatured)
    + (isFeatured ? '<span class="news-feature-label">Featured story</span>' : '') + '</span>'
    + '<span class="news-card-copy"><span class="news-kicker">' + localized(story.category) + '</span><strong class="news-card-title">' + localized(story.title) + '</strong>'
    + (stat || (isFeatured ? '<span class="news-card-summary">' + localized(story.summary) + '</span>' : ''))
    + '<span class="news-read-time">' + readTime(story.readMinutes) + '</span></span>' + arrow
    + '</button>';
}

export function renderOverviewNews(featuredNewsId) {
  const story = newsStory(featuredNewsId);
  if (!story) return '';
  const {cardStat: stat, coverTitle} = story;
  const title = coverTitle ? localized(coverTitle.before) + ' <em>' + localized(coverTitle.number) + '</em> ' + localized(coverTitle.after) : localized(story.title);
  return '<section class="overview-news" aria-labelledby="overview-news-title">'
    + '<header><h2 id="overview-news-title">Featured story</h2>'
    + '<button class="text-btn" type="button" data-action="overview-news">All news ' + arrow + '</button></header>'
    + '<button class="news-card overview-news-card" type="button" data-action="news-story" data-id="' + esc(story.id) + '">'
    + '<span class="news-art" data-mode="' + esc(story.art.mode) + '">' + artwork(story) + '</span>'
    + '<span class="news-card-copy"><span class="news-kicker">' + localized(story.category) + '</span>'
    + '<strong class="news-card-title">' + title + '</strong>'
    + '<span class="news-card-stat">' + (stat ? '<strong>' + localized(stat.value) + '</strong> ' + localized(stat.label) : localized(story.summary)) + '</span></span>'
    + '<span class="overview-news-footer"><strong>Read story</strong><span class="news-read-time">' + readTime(story.readMinutes) + '</span>' + arrow + '</span>'
    + '</button></section>';
}

export function renderNewsFeed(featuredNewsId) {
  const lead = newsStory(featuredNewsId);
  const more = stories.filter(story => story !== lead);
  return '<section id="biohacks-pane" class="news-feed" aria-label="Science News">'
    + (lead ? storyCard(lead, true) : '')
    + (more.length ? '<section class="news-more" aria-labelledby="news-more-heading"><h2 id="news-more-heading">More to read</h2><ul>'
      + more.map(story => '<li>' + storyCard(story) + '</li>').join('') + '</ul></section>' : '')
    + (!stories.length ? '<p class="biohacks-empty">No stories have been published yet.</p>' : '') + '</section>';
}

function metricList(items) {
  return '<dl class="news-metrics" data-count="' + items.length + '">' + items.map(item =>
    '<div><dt>' + localized(item.value) + '</dt><dd>' + localized(item.label) + '</dd></div>'
  ).join('') + '</dl>';
}

function chart({title, subtitle, max, rows}) {
  return '<figure class="news-chart"><figcaption><strong>' + localized(title) + '</strong>' + localized(subtitle) + '</figcaption>'
    + '<dl>' + rows.map(({label, value}) =>
      '<div><dt>' + localized(label) + '</dt><dd data-no-translate>+' + value + '</dd>'
      + '<span class="news-chart-track" aria-hidden="true"><i style="width:' + (value / max * 100) + '%"></i></span></div>'
    ).join('') + '</dl><div class="news-chart-axis" aria-hidden="true" data-no-translate><span>0</span><span>' + max / 2 + '</span><span>' + max + '</span></div></figure>';
}

const renderBlock = {
  text: block => '<p>' + localized(block.text) + '</p>',
  metrics: block => (block.title ? '<p class="news-results-label">' + localized(block.title) + '</p>' : '') + metricList(block.items),
  protocol: block => '<figure class="news-protocol">' + metricList(block.items) + '<figcaption>' + localized(block.caption) + '</figcaption></figure>',
  bars: chart,
};

function sourceLink(source, label, withCitation = false) {
  return '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer" data-news-source="' + esc(source.id) + '">'
    + '<span>' + localized(label) + (withCitation ? '<small data-no-translate>' + esc(source.citation) + '</small>' : '')
    + '</span>' + uiIcon('external') + '</a>';
}

function readerSection(section, story) {
  const source = newsSource(story.id, section.source);
  const title = section.title || (section.tone === 'number' && section.eyebrow);
  return '<section class="news-section news-' + esc(section.tone) + '">'
    + (section.eyebrow && section.eyebrow !== title ? '<p class="news-kicker">' + localized(section.eyebrow) + '</p>' : '')
    + (title ? '<h2' + (section.tone === 'number' ? ' class="news-kicker"' : '') + '>' + localized(title) + '</h2>' : '')
    + (section.lead ? '<div class="news-lead-metric"><strong>' + localized(section.lead.value) + '</strong>' + localized(section.lead.label) + '</div>' : '')
    + section.blocks.map(block => renderBlock[block.type](block)).join('')
    + (source ? sourceLink(source, section.sourceLabel || source.title) : '') + '</section>';
}

export function renderNewsStory(story) {
  const {coverTitle, art} = story;
  const title = coverTitle ? '<span class="news-cover-before">' + localized(coverTitle.before) + '</span> '
    + '<strong class="news-cover-number">' + localized(coverTitle.number) + '</strong> '
    + '<span class="news-cover-after">' + localized(coverTitle.after) + '</span>' : localized(story.title);
  const credit = art.credit ? '<p class="news-credit"><span>Photography by</span> '
    + (art.creditUrl ? '<a href="' + esc(art.creditUrl) + '" rel="noopener noreferrer" target="_blank" data-no-translate>' + esc(art.credit) + '</a>'
      : '<span data-no-translate>' + esc(art.credit) + '</span>') + '</p>' : '';
  return '<article class="news-reader"><header class="news-cover" data-mode="' + esc(art.mode) + '">' + artwork(story, true)
    + '<div class="news-cover-copy"><p class="news-kicker">' + localized(story.category) + ' <span aria-hidden="true">·</span> ' + readTime(story.readMinutes) + '</p>'
    + '<h1>' + title + '</h1></div></header>'
    + '<div class="news-intro"><p>' + localized(story.standfirst) + '</p><small><span data-no-translate>GeneticAge</span> · <span>Research feature</span></small></div>'
    + story.sections.map(section => readerSection(section, story)).join('')
    + '<section class="news-sources"><h2>Sources</h2><ul>' + story.sources.map(source => '<li>' + sourceLink(source, source.title, true) + '</li>').join('') + '</ul>'
    + credit + '</section></article>';
}
