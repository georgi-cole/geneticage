import assert from 'node:assert/strict';
import {test} from 'node:test';
import {articles, featuredArticleId, sources} from '../public/longevity/catalog.mjs';

test('longevity articles have stable IDs, bilingual copy, valid citations and truthful review metadata', () => {
  const ids = new Set(articles.map(article => article.id));
  assert.equal(ids.size, articles.length);
  assert.equal(articles.find(article => article.id === featuredArticleId)?.section, 'guides');

  for (const article of articles) {
    assert.match(article.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(['guides', 'research'].includes(article.section), article.id);
    assert.ok(['guideline', 'preclinical', 'human', 'observational', 'safety'].includes(article.evidence), article.id);
    if (article.section === 'guides') assert.equal(article.evidence, 'guideline', article.id);
    assert.match(article.updatedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(article.updatedOn).toISOString().slice(0, 10), article.updatedOn);
    assert.equal(Boolean(article.reviewedBy?.trim()), Boolean(article.reviewedOn), article.id);
    if (article.reviewedOn) {
      assert.equal(new Date(article.reviewedOn).toISOString().slice(0, 10), article.reviewedOn);
      assert.ok(article.reviewedOn >= article.updatedOn, article.id);
    }

    for (const field of ['title', 'summary', 'findings', 'action', 'safety']) {
      assert.match(article.en[field], /[a-z]/i, `${article.id}.en.${field}`);
      assert.match(article.bg[field], /[а-я]/i, `${article.id}.bg.${field}`);
    }
    assert.ok(article.sourceIds.length, article.id);
    for (const id of article.sourceIds) assert.ok(Object.hasOwn(sources, id), `${article.id}: missing source ${id}`);
  }
  for (const {url, label} of Object.values(sources)) {
    const parsed = new URL(url);
    assert.equal(parsed.protocol, 'https:');
    assert.ok(!parsed.username && !parsed.password);
    assert.match(label.en, /[a-z]/i);
    assert.match(label.bg, /[а-я]/i);
  }
});
