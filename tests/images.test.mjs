import assert from 'node:assert/strict'
import {test} from 'node:test'
import {parse, evaluate} from 'groq-js'
import {
  DEVOTION_BY_SLUG_QUERY,
  DEVOTIONS_BY_CATEGORY_QUERY,
  DEVOTIONS_BY_DATE_QUERY,
} from '../src/queries.ts'

const imageBlock = (key) => [{_type: 'reference', _key: key, _ref: 'photo'}]
const dataset = [
  {
    _id: 'photo',
    _type: 'reusableImage',
    title: 'Garden',
    alt: 'A garden',
    image: {_type: 'image', asset: {_ref: 'asset'}},
  },
  {_id: 'worship', _type: 'devotionCategory', name: 'Worship', slug: {current: 'worship'}},
  {
    _id: 'both',
    _type: 'devotion',
    title: 'Internal name',
    devotionalTitle: {en: 'Fruit', tl: 'Bunga'},
    slug: {en: {current: 'fruit'}, tl: {current: 'bunga'}},
    summary: {en: imageBlock('summary-en')},
    content: {en: imageBlock('content-en'), tl: imageBlock('content-tl')},
    reflectionQuestions: {en: ['Why?'], tl: ['Bakit?']},
    category: {_ref: 'worship'},
    devotionalDate: '2026-12-22',
    coverImageReference: {_ref: 'photo'},
  },
  {
    _id: 'english-only',
    _type: 'devotion',
    devotionalTitle: {en: 'Zeal'},
    slug: {en: {current: 'zeal'}},
    category: {_ref: 'worship'},
    devotionalDate: '2026-12-22',
  },
  {
    _id: 'previous-shape',
    _type: 'devotion',
    title: 'Old',
    slug: {current: 'old'},
    category: {_ref: 'worship'},
    devotionalDate: '2026-12-22',
  },
]
const run = async (query, params) =>
  (await evaluate(parse(query, {params}), {dataset, params})).get()

test('queries resolve shared covers and rich-text images while preserving block keys', async () => {
  const [result] = await run(DEVOTIONS_BY_DATE_QUERY, {date: '2026-12-22', language: 'en'})
  assert.equal(result.coverImage.alt, 'A garden')
  assert.equal(result.coverImage.asset._ref, 'asset')
  assert.equal(result.content[0]._key, 'content-en')
  assert.equal(result.content[0].image.alt, 'A garden')
  assert.equal(result.summary[0]._key, 'summary-en')
  assert.equal(result.summary[0].image.alt, 'A garden')
})

test('queries return only the requested language and never the internal title', async () => {
  const [result] = await run(DEVOTIONS_BY_DATE_QUERY, {date: '2026-12-22', language: 'tl'})
  assert.equal(result.title, 'Bunga')
  assert.equal(result.slug.current, 'bunga')
  assert.equal(result.content[0]._key, 'content-tl')
  assert.deepEqual(result.reflectionQuestions, ['Bakit?'])
  assert.ok(!JSON.stringify(result).includes('Internal name'))
})

test('queries leave out devotionals missing the requested language', async () => {
  for (const [language, expected] of [
    ['en', ['both', 'english-only']],
    ['tl', ['both']],
  ]) {
    const ids = (results) => results.map(({_id}) => _id)
    const date = '2026-12-22'
    assert.deepEqual(ids(await run(DEVOTIONS_BY_DATE_QUERY, {date, language})), expected)
    assert.deepEqual(
      ids(await run(DEVOTIONS_BY_CATEGORY_QUERY, {date, language, categorySlug: 'worship'})),
      expected,
    )
  }
  assert.equal((await run(DEVOTION_BY_SLUG_QUERY, {slug: 'bunga', language: 'tl'}))._id, 'both')
  assert.equal(await run(DEVOTION_BY_SLUG_QUERY, {slug: 'fruit', language: 'tl'}), null)
})
