import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {featured, stories} from '../public/news/catalog.mjs';
import {newsSource} from '../public/news-ui.mjs';
import {renderLongevity} from '../public/longevity-ui.mjs';

const read = async name => JSON.parse(await readFile(new URL('../content/news/' + name + '.json', import.meta.url), 'utf8'));

test('the public news catalogue matches the published feed and omits unlisted stories', async () => {
  const manifest = await read('feed');
  assert.equal(featured, manifest.featured);
  assert.deepEqual(stories, await Promise.all(manifest.articles.map(async id => ({id, ...await read(id)}))));
});

test('the featured story appears only once and every reader keeps its sources', () => {
  const feed = renderLongevity(undefined, 'news');
  assert.match(feed, /data-pane="news" aria-pressed="true"/);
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
