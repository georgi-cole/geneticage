import assert from 'node:assert/strict';
import {test} from 'node:test';
import {articles, featuredArticleIds, sources} from '../public/longevity/catalog.mjs';

test('longevity articles have stable IDs, bilingual copy, valid citations and truthful review metadata', () => {
  const ids = new Set(articles.map(article => article.id));
  assert.equal(ids.size, articles.length);
  for (const [section, id] of Object.entries(featuredArticleIds)) {
    assert.equal(articles.find(article => article.id === id)?.section, section);
  }

  for (const article of articles) {
    assert.match(article.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(['guides', 'research'].includes(article.section), article.id);
    assert.ok(['guideline', 'primate', 'human', 'safety'].includes(article.evidence), article.id);
    if (article.section === 'guides') assert.equal(article.evidence, 'guideline', article.id);
    assert.equal(Boolean(article.study), article.section === 'research', article.id);
    assert.match(article.updatedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(article.updatedOn).toISOString().slice(0, 10), article.updatedOn);
    assert.equal(Boolean(article.reviewedBy?.trim()), Boolean(article.reviewedOn), article.id);
    if (article.reviewedOn) {
      assert.equal(new Date(article.reviewedOn).toISOString().slice(0, 10), article.reviewedOn);
      assert.ok(article.reviewedOn >= article.updatedOn, article.id);
    }

    for (const field of ['title', 'summary', 'findings', article.study ? 'whyItMatters' : 'action', 'safety']) {
      assert.match(article.en[field], /[a-z]/i, `${article.id}.en.${field}`);
      assert.match(article.bg[field], /[а-я]/i, `${article.id}.bg.${field}`);
    }
    if (article.study) {
      for (const field of ['label', 'summary']) {
        assert.ok(article.study.preview[field].en.trim() && article.study.preview[field].bg.trim(), article.id);
      }
      if (article.study.findingsTitle) {
        assert.ok(article.study.findingsTitle.en.trim() && article.study.findingsTitle.bg.trim(), article.id);
      }
      assert.ok(article.study.measures.length && article.study.mechanism.length, article.id);
      for (const {value, label} of article.study.measures) {
        assert.ok(value.en.trim() && value.bg.trim() && label.en.trim() && label.bg.trim(), article.id);
      }
      for (const {title, body} of article.study.mechanism) {
        assert.ok(title.en.trim() && title.bg.trim() && body.en.trim() && body.bg.trim(), article.id);
      }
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
