import {books} from './books.ts'
export {books}

export interface ScriptureReference {
  _type?: string
  _key?: string
  book?: string
  chapter?: number
  verseStart?: number
  verseEnd?: number
}

export function dependentFields(field: 'book' | 'chapter') {
  return field === 'book' ? ['chapter', 'verseStart', 'verseEnd'] : ['verseStart', 'verseEnd']
}

export function validateReference(value?: ScriptureReference): true | string {
  if (!value) return true // Requiredness belongs to the containing field.
  const book = books.find((item) => item.id === value.book)
  if (!book) return 'Select a Bible book.'
  const chapter = value.chapter ?? 0
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > book.verses.length)
    return `Select a chapter from 1 to ${book.verses.length}.`
  const max = book.verses[chapter - 1]
  const start = value.verseStart ?? 0
  if (!Number.isInteger(start) || start < 1 || start > max)
    return `Select a starting verse from 1 to ${max}.`
  if (
    value.verseEnd !== undefined &&
    (!Number.isInteger(value.verseEnd) || value.verseEnd < start || value.verseEnd > max)
  )
    return `The ending verse must be from ${start} to ${max}.`
  return true
}

export function formatReference(value?: ScriptureReference): string {
  if (!value || validateReference(value) !== true) return 'Select a scripture reference'
  const book = books.find((item) => item.id === value.book)!
  const end = value.verseEnd && value.verseEnd !== value.verseStart ? `–${value.verseEnd}` : ''
  return `${book.name} ${value.chapter}:${value.verseStart}${end}`
}
