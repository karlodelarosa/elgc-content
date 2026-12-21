import assert from 'node:assert/strict'
import {test} from 'node:test'
import {parse, evaluate} from 'groq-js'
import {DEVOTIONS_BY_DATE_QUERY} from '../src/queries.ts'

test('queries resolve shared covers and rich-text images while preserving block keys', async () => {
  const shared = {
    _id: 'photo',
    _type: 'reusableImage',
    title: 'Garden',
    alt: 'A garden',
    image: {_type: 'image', asset: {_ref: 'asset'}},
    caption: 'Shared caption',
  }
  const dataset = [
    shared,
    {
      _id: 'devotion',
      _type: 'devotion',
      devotionalDate: '2026-12-22',
      coverImageReference: {_ref: 'photo'},
      content: [{_type: 'reference', _key: 'block1', _ref: 'photo'}],
    },
  ]
  const result = await (
    await evaluate(parse(DEVOTIONS_BY_DATE_QUERY), {dataset, params: {date: '2026-12-22'}})
  ).get()
  assert.equal(result[0].coverImage.alt, 'A garden')
  assert.equal(result[0].coverImage.asset._ref, 'asset')
  assert.equal(result[0].content[0]._key, 'block1')
  assert.equal(result[0].content[0].image.alt, 'A garden')
})

test('queries retain previous inline cover images', async () => {
  const coverImage = {_type: 'image', asset: {_ref: 'old-asset'}, alt: 'Previous image'}
  const dataset = [{_id: 'devotion', _type: 'devotion', devotionalDate: '2026-12-22', coverImage}]
  const result = await (
    await evaluate(parse(DEVOTIONS_BY_DATE_QUERY), {dataset, params: {date: '2026-12-22'}})
  ).get()
  assert.deepEqual(result[0].coverImage, coverImage)
})

test('queries resolve reusable images in formatted summaries', async () => {
  const dataset = [
    {
      _id: 'photo',
      _type: 'reusableImage',
      alt: 'Garden',
      image: {_type: 'image', asset: {_ref: 'asset'}},
    },
    {
      _id: 'devotion',
      _type: 'devotion',
      devotionalDate: '2026-12-22',
      summaryRichText: [{_type: 'reference', _key: 'summary-image', _ref: 'photo'}],
    },
  ]
  const result = await (
    await evaluate(parse(DEVOTIONS_BY_DATE_QUERY), {dataset, params: {date: '2026-12-22'}})
  ).get()
  assert.equal(result[0].summary[0]._key, 'summary-image')
  assert.equal(result[0].summary[0].image.alt, 'Garden')
})
