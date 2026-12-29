import {access, readFile, writeFile} from 'node:fs/promises';
import {z} from 'zod';

const directory = new URL('../content/news/', import.meta.url);
const assets = new URL('../public/assets/', import.meta.url);
const output = new URL('../public/news/catalog.mjs', import.meta.url);
const text = z.string().trim().min(1);
const copy = z.strictObject({en: text, bg: text});
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const https = z.url({protocol: /^https$/}).refine(value => {
  const {username, password} = new URL(value);
  return !username && !password;
}, {message: 'Use a public HTTPS URL without embedded credentials'});
const metric = z.strictObject({value: copy, label: copy});
const block = z.discriminatedUnion('type', [
  z.strictObject({type: z.literal('text'), text: copy}),
  z.strictObject({type: z.literal('metrics'), title: copy.optional(), items: z.array(metric).min(2).max(3)}),
  z.strictObject({type: z.literal('protocol'), items: z.tuple([metric, metric]), caption: copy}),
  z.strictObject({
    type: z.literal('bars'), title: copy, subtitle: copy, max: z.number().positive(),
    rows: z.array(z.strictObject({label: copy, value: z.number().nonnegative()})).min(2).max(4),
  }).refine(chart => chart.rows.every(row => row.value <= chart.max), {message: 'Bar values must fit the chart scale'}),
]);
const section = z.strictObject({
  tone: z.enum(['number', 'prose', 'trial', 'healthspan', 'practice']),
  eyebrow: copy.optional(), title: copy.optional(), lead: metric.optional(),
  blocks: z.array(block).min(1), source: slug.optional(), sourceLabel: copy.optional(),
}).refine(value => !value.sourceLabel || value.source, {message: 'A source label needs a source ID'});
const story = z.strictObject({
  category: copy, readMinutes: z.number().int().positive(),
  title: copy, summary: copy, standfirst: copy, cardStat: metric.optional(),
  coverTitle: z.strictObject({before: copy, number: copy, after: copy}).optional(),
  art: z.strictObject({
    path: z.string().regex(/^(?:[a-z0-9-]+\/)+[a-z0-9-]+\.(?:webp|jpg|avif|png)$/),
    mode: z.enum(['photo', 'object']), credit: text.optional(), creditUrl: https.optional(),
  }).refine(art => !art.creditUrl || art.credit, {message: 'An artwork credit URL needs a credit'}),
  sections: z.array(section).min(1),
  sources: z.array(z.strictObject({id: slug, url: https, title: copy, citation: text})).min(1),
});
const feed = z.strictObject({featured: slug.nullable(), articles: z.array(slug)}).superRefine((value, ctx) => {
  if (new Set(value.articles).size !== value.articles.length) {
    ctx.addIssue({code: 'custom', message: 'Story IDs must be unique', path: ['articles']});
  }
  if (value.featured && !value.articles.includes(value.featured)) {
    ctx.addIssue({code: 'custom', message: 'The featured story must be in articles', path: ['featured']});
  }
});

async function parse(name, schema) {
  try {
    return schema.parse(JSON.parse(await readFile(new URL(name, directory), 'utf8')));
  } catch (error) {
    throw new Error('content/news/' + name + ': ' + error.message, {cause: error});
  }
}

const args = process.argv.slice(2);
if (args.length > 1 || args.some(arg => arg !== '--check')) throw Error('Use no arguments to build or --check to verify.');
const manifest = await parse('feed.json', feed);
const articles = await Promise.all(manifest.articles.map(async id => {
  const entry = await parse(id + '.json', story);
  await access(new URL(entry.art.path, assets));
  const sources = new Set(entry.sources.map(source => source.id));
  if (sources.size !== entry.sources.length) throw Error(id + ': Source IDs must be unique.');
  for (const section of entry.sections) {
    if (section.source && !sources.has(section.source)) throw Error(id + ': Unknown source ' + section.source);
  }
  return {id, ...entry};
}));
const generated = '// Generated from content/news. Run npm run news:build.\n'
  + 'export const featured = ' + JSON.stringify(manifest.featured) + ';\n'
  + 'export const stories = ' + JSON.stringify(articles, null, 2) + ';\n';
if (args.length) {
  const existing = await readFile(output, 'utf8');
  if (existing.replace(/\r\n/g, '\n') !== generated) throw Error('News catalogue is out of date. Run npm run news:build.');
  console.log('Verified ' + articles.length + ' Science News stories.');
} else {
  await writeFile(output, generated);
  console.log('Built ' + articles.length + ' Science News stories.');
}
