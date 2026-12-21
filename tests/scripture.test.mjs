import assert from 'node:assert/strict'
import {test} from 'node:test'
import {books, formatReference, validateReference, dependentFields} from '../src/bible/scripture.ts'
import {manilaDate} from '../src/queries.ts'

test('all 66 books have the complete 1189 chapters and 31102 verses', () => {
  assert.equal(books.length, 66)
  assert.equal(new Set(books.map((b) => b.id)).size, 66)
  assert.equal(
    books.reduce((n, b) => n + b.verses.length, 0),
    1189,
  )
  assert.equal(
    books.flatMap((b) => b.verses).reduce((a, b) => a + b, 0),
    31102,
  )
})
test('single verses and ranges format consistently', () => {
  assert.equal(
    formatReference({book: 'JHN', chapter: 14, verseStart: 15, verseEnd: 17}),
    'John 14:15–17',
  )
  assert.equal(
    formatReference({book: 'JHN', chapter: 14, verseStart: 15, verseEnd: 15}),
    'John 14:15',
  )
})
test('validates boundaries, missing fields, unknown books and reversed ranges', () => {
  assert.equal(validateReference({book: 'PSA', chapter: 119, verseStart: 176, verseEnd: 176}), true)
  for (const ref of [
    {},
    {book: 'bad'},
    {book: 'JHN', chapter: 22, verseStart: 1},
    {book: 'JHN', chapter: 14, verseStart: 0},
    {book: 'JHN', chapter: 14, verseStart: 32},
    {book: 'JHN', chapter: 14, verseStart: 17, verseEnd: 15},
    {book: 'JHN', chapter: 1.5, verseStart: 1},
    {book: 'JHN', chapter: 14, verseStart: 1, verseEnd: 32},
  ])
    assert.notEqual(validateReference(ref), true)
  assert.equal(validateReference({book: 'JUD', chapter: 1, verseStart: 25}), true)
})
test('book and chapter changes clear dependent selections', () => {
  assert.deepEqual(dependentFields('book'), ['chapter', 'verseStart', 'verseEnd'])
  assert.deepEqual(dependentFields('chapter'), ['verseStart', 'verseEnd'])
})
test('Manila calendar date rolls over at 16:00 UTC, including year boundary', () => {
  assert.equal(manilaDate(new Date('2026-12-31T15:59:59Z')), '2026-12-31')
  assert.equal(manilaDate(new Date('2026-12-31T16:00:00Z')), '2027-01-01')
})
