import assert from 'node:assert/strict'
import {test} from 'node:test'
import process from 'node:process'
import {getStudioConfig} from '@sanity/cli-core'
import {
  hasValue,
  startedLanguages,
  supportedLanguages,
  validateLocalized,
} from '../src/languages.ts'

const text = (value) => [{_type: 'block', children: [{_type: 'span', text: value}]}]

test('Studio schema gives each localized field one input per language', async () => {
  const [workspace] = await getStudioConfig(process.cwd(), {resolvePlugins: true})
  const {fields} = workspace.schema._original.types.find(({name}) => name === 'devotion')
  const languages = supportedLanguages.map(({id}) => id)
  const localized = fields
    .filter((field) => field.fields?.map(({name}) => name).join() === languages.join())
    .map(({name}) => name)
  assert.deepEqual(localized, [
    'devotionalTitle',
    'slug',
    'summary',
    'content',
    'reflectionQuestions',
    'prayerGuide',
  ])
  assert.ok(!fields.some(({name}) => name === 'language'))
  assert.equal(fields.find(({name}) => name === 'title').type, 'string')
  assert.equal(workspace.templates.filter(({schemaType}) => schemaType === 'devotion').length, 1)
})

test('empty text, slugs, and rich text do not count as written', () => {
  for (const value of [undefined, ' ', [], [''], {_type: 'slug'}, text(' ')]) {
    assert.equal(hasValue(value), false)
  }
  for (const value of ['a', ['a'], {current: 'a'}, text('a'), [{_type: 'image'}]]) {
    assert.equal(hasValue(value), true)
  }
})

test('either language can stand alone, but a started language must be completed', () => {
  const tagalogOnly = {devotionalTitle: {tl: 'Pamagat'}, slug: {tl: {current: 'pamagat'}}}
  assert.deepEqual(
    startedLanguages(tagalogOnly).map(({id}) => id),
    ['tl'],
  )
  assert.equal(validateLocalized(tagalogOnly.slug, tagalogOnly, 'slug'), true)
  assert.deepEqual(validateLocalized(undefined, tagalogOnly, 'summary'), [
    {message: 'Enter the Tagalog summary.', path: ['tl']},
  ])
  const englishStarted = {...tagalogOnly, content: {en: text('Draft')}}
  assert.deepEqual(validateLocalized(tagalogOnly.slug, englishStarted, 'slug'), [
    {message: 'Enter the English slug.', path: ['en']},
  ])
  assert.equal(typeof validateLocalized(undefined, {}, 'slug'), 'string')
})

test('documents in the previous single-language shape count as not started', () => {
  const previous = {title: 'Old', slug: {_type: 'slug', current: 'old'}, content: text('Old')}
  assert.deepEqual(startedLanguages(previous), [])
})
