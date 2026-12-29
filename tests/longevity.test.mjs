import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';
import {articles, freeBiohacks, longevityCategories, sources} from '../content/biohacks/catalog.mjs';
import {articles as publicArticles} from '../public/longevity/catalog.mjs';

test('longevity articles have stable IDs, bilingual copy, valid citations and truthful review metadata', () => {
  const ids = new Set(articles.map(article => article.id));
  assert.equal(ids.size, articles.length);
  const usedCovers = new Map();

  for (const article of articles) {
    assert.match(article.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(['guides', 'research'].includes(article.section), article.id);
    assert.ok(['guideline', 'primate', 'human', 'lab', 'observational', 'natural-experiment'].includes(article.evidence), article.id);
    if (article.section === 'guides') {
      assert.equal(article.evidence, 'guideline', article.id);
      assert.ok(['daily','substances','exposures'].includes(article.guide.group), article.id);
      for (const entries of [article.guide.steps, article.guide.mechanism]) {
        assert.ok(entries.length, article.id);
        for (const {title, body} of entries) {
          assert.match(title.en + body.en, /[a-z]/i, article.id);
          assert.match(title.bg + body.bg, /[а-я]/i, article.id);
        }
      }
    }
    assert.equal(Boolean(article.study), article.section === 'research', article.id);
    if (article.study) assert.ok(Object.hasOwn(longevityCategories, article.category), article.id);
    assert.match(article.updatedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(article.updatedOn).toISOString().slice(0, 10), article.updatedOn);
    assert.equal(Boolean(article.reviewedBy?.trim()), Boolean(article.reviewedOn), article.id);
    if (article.reviewedOn) {
      assert.equal(new Date(article.reviewedOn).toISOString().slice(0, 10), article.reviewedOn);
      assert.ok(article.reviewedOn >= article.updatedOn, article.id);
    }

    const fields = ['title', 'summary', 'findings', article.study ? 'whyItMatters' : 'action', 'safety'];
    if (article.study && (article.en.action || article.bg.action)) fields.push('action');
    for (const field of fields) {
      assert.match(article.en[field], /[a-z]/i, `${article.id}.en.${field}`);
      assert.match(article.bg[field], /[а-я]/i, `${article.id}.bg.${field}`);
    }
    const artwork = article.artwork ?? article.id;
    assert.match(artwork, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    const cover = new URL(`../public/assets/biohacks/${artwork}.webp`, import.meta.url);
    assert.ok(existsSync(cover), `${article.id}: missing cover artwork`);
    const fingerprint = createHash('sha256').update(readFileSync(cover)).digest('hex');
    assert.ok(!usedCovers.has(fingerprint), `${article.id}: cover artwork is already used by ${usedCovers.get(fingerprint)}`);
    usedCovers.set(fingerprint, article.id);
    if (article.study) {
      for (const field of ['label', 'summary']) {
        assert.ok(article.study.preview[field].en.trim() && article.study.preview[field].bg.trim(), article.id);
      }
      assert.ok(article.study.measures.length && article.study.mechanism.length, article.id);
      for (const {value, label} of article.study.measures) {
        assert.ok(value.en.trim() && value.bg.trim() && label.en.trim() && label.bg.trim(), article.id);
      }
      for (const {title, body} of article.study.mechanism) {
        assert.ok(title.en.trim() && title.bg.trim() && body.en.trim() && body.bg.trim(), article.id);
      }
      assert.ok(article.researchProtocol.length, article.id);
      for (const {title, body, sourceIds} of article.researchProtocol) {
        assert.match(title.en + body.en, /[a-z]/i, article.id);
        assert.match(title.bg + body.bg, /[а-я]/i, article.id);
        assert.ok(sourceIds.length, article.id);
        assert.ok(sourceIds.every(id => article.sourceIds.includes(id)), article.id);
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

test('nine free studies have full public text and each locked card exposes only its teaser', () => {
  for (const category of Object.keys(longevityCategories)) {
    const cards = publicArticles.filter(item => item.category === category);
    assert.ok(cards.length >= 10, category);
    assert.deepEqual(cards.map(item => Boolean(item.locked)), cards.map((_, index) => index >= 3), category);
    for (const card of cards) {
      if (card.locked) {
        assert.deepEqual(Object.keys(card.study), ['preview'], card.id);
        assert.deepEqual(Object.keys(card.en), ['title'], card.id);
        assert.deepEqual(Object.keys(card.bg), ['title'], card.id);
        assert.equal(card.artwork, articles.find(article => article.id === card.id).artwork, card.id);
        assert.equal(card.sourceIds, undefined, card.id);
        assert.equal(card.researchProtocol, undefined, card.id);
      } else {
        assert.ok(freeBiohacks.has(card.id));
        assert.ok(card.study.mechanism.length);
        assert.ok(card.researchProtocol.length);
      }
    }
  }
});
