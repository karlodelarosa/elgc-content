import assert from 'node:assert/strict'
import {test} from 'node:test'
import {evaluate, parse} from 'groq-js'
import {
  canTranslateDevotional,
  devotionLanguageFilter,
  devotionLanguageTemplates,
  languageTitle,
  supportedLanguages,
  validateLanguage,
} from '../src/languages.ts'

test('creation templates offer English and Tagalog originals with explicit language', () => {
  assert.deepEqual(
    supportedLanguages.map(({id}) => id),
    ['en', 'tl'],
  )
  assert.deepEqual(
    devotionLanguageTemplates.map(({value}) => value.language),
    ['en', 'tl'],
  )
  assert.ok(devotionLanguageTemplates.every(({schemaType}) => schemaType === 'devotion'))
  assert.equal(new Set(devotionLanguageTemplates.map(({id}) => id)).size, 2)
})

test('translation menu requires a saved language and favors the active draft or release', () => {
  assert.equal(canTranslateDevotional({}), false)
  assert.equal(canTranslateDevotional({published: {_id: 'original'}}), false)
  assert.equal(canTranslateDevotional({published: {language: 'en'}}), true)
  assert.equal(canTranslateDevotional({published: {}, draft: {language: 'en'}}), true)
  assert.equal(canTranslateDevotional({published: {language: 'en'}, draft: {}}), false)
  assert.equal(canTranslateDevotional({draft: {language: 'en'}, version: {language: 'tl'}}), true)
  assert.equal(canTranslateDevotional({draft: {language: 'en'}, version: {language: 'fr'}}), false)
})

test('language lists include unmodified legacy documents only under English', async () => {
  const dataset = [
    {_id: 'legacy', _type: 'devotion'},
    {_id: 'english', _type: 'devotion', language: 'en'},
    {_id: 'tagalog', _type: 'devotion', language: 'tl'},
    {_id: 'category', _type: 'devotionCategory'},
  ]
  const query = parse(`*[${devotionLanguageFilter}] | order(_id asc)._id`)
  for (const [language, expected] of [
    ['en', ['english', 'legacy']],
    ['tl', ['tagalog']],
  ]) {
    assert.deepEqual(await (await evaluate(query, {dataset, params: {language}})).get(), expected)
  }
})

test('legacy language is explicit in previews and unsupported languages are rejected', () => {
  assert.equal(languageTitle(undefined), 'English (legacy)')
  assert.equal(languageTitle('tl'), 'Tagalog')
  assert.equal(validateLanguage('en'), true)
  assert.equal(validateLanguage('tl'), true)
  assert.notEqual(validateLanguage('fil'), true)
  assert.notEqual(validateLanguage(undefined), true)
})
