import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {stories} from '../public/news/catalog.mjs';
import {newsSource, selectFeaturedNews} from '../public/news-ui.mjs';
import {renderLongevity} from '../public/longevity-ui.mjs';

const read = async name => JSON.parse(await readFile(new URL('../content/news/' + name + '.json', import.meta.url), 'utf8'));

test('the public news catalogue matches the published feed and omits unlisted stories', async () => {
  const manifest = await read('feed');
  assert.deepEqual(stories, await Promise.all(manifest.articles.map(async id => ({id, ...await read(id)}))));
});

test('each launch draws from recent news and skips the last pick when possible', () => {
  const catalogue = [
    {id: 'stale', publishedOn: '2026-10-28'},
    {id: 'boundary', publishedOn: '2026-10-29'},
    {id: 'today', publishedOn: '2026-12-29'},
    {id: 'future', publishedOn: '2026-12-30'},
  ];
  const now = new Date(2026, 11, 29);
  assert.equal(selectFeaturedNews(catalogue, {now, random: () => 0}), 'boundary');
  assert.equal(selectFeaturedNews(catalogue, {now, random: () => 0.99}), 'today');
  assert.equal(selectFeaturedNews(catalogue, {now, previousId: 'boundary', random: () => 0}), 'today');
  assert.equal(selectFeaturedNews([catalogue[2]], {now, previousId: 'today'}), 'today');
  assert.equal(selectFeaturedNews(catalogue, {now: new Date(2027, 2, 1)}), undefined);
});

test('a calendar-month window clamps to the last day of a shorter month', () => {
  const catalogue = [
    {id: 'feb-28', publishedOn: '2028-02-28'},
    {id: 'feb-29', publishedOn: '2028-02-29'},
    {id: 'stale', publishedOn: '2026-11-29'},
    {id: 'new-year-cutoff', publishedOn: '2026-11-30'},
  ];
  assert.equal(selectFeaturedNews(catalogue, {now: new Date(2028, 3, 30), random: () => 0}), 'feb-29');
  assert.equal(selectFeaturedNews(catalogue, {now: new Date(2027, 0, 31), random: () => 0}), 'new-year-cutoff');
});

test('the featured story appears only once and every reader keeps its sources', () => {
  const featuredNewsId = stories[0].id;
  const feed = renderLongevity(undefined, 'news', {featuredNewsId});
  assert.match(feed, /data-pane="news" aria-pressed="true"/);
  assert.ok(feed.includes('news-card news-featured" data-action="news-story" data-id="' + featuredNewsId + '"'));
  assert.doesNotMatch(renderLongevity(undefined, 'news'), /class="news-card news-featured"/);
  assert.ok(renderLongevity(undefined, 'news').includes('data-id="' + featuredNewsId + '"'));
  for (const story of stories) {
    const opener = new RegExp('data-action="news-story" data-id="' + story.id + '"', 'g');
    assert.equal([...feed.matchAll(opener)].length, 1, story.id);
    const reader = renderLongevity(undefined, 'news', {newsId: story.id});
    assert.match(reader, /<article class="news-reader">/);
    for (const source of story.sources) {
      assert.equal(newsSource(story.id, source.id), source);
      assert.ok(reader.includes('data-news-source="' + source.id + '"'), source.id);
    }
  }
});
