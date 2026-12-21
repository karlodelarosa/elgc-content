import {BookIcon} from '@sanity/icons/Book'
import {defineField, defineType} from 'sanity'
import {ScriptureInput} from '../src/components/ScriptureInput'
import {books, formatReference, validateReference} from '../src/bible/scripture'

export const scriptureReference = defineType({
  name: 'scriptureReference',
  type: 'object',
  icon: BookIcon,
  description:
    'A verse or range within one chapter, using English/KJV verse numbering. Stores references only.',
  components: {input: ScriptureInput},
  fields: [
    defineField({
      name: 'book',
      type: 'string',
      description: 'Standard USFM Bible book ID.',
      options: {list: books.map((book) => ({title: book.name, value: book.id}))},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'chapter',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'verseStart',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'verseEnd',
      type: 'number',
      description: 'Leave blank for a single verse.',
      validation: (rule) => rule.integer().min(1),
    }),
  ],
  validation: (rule) => rule.custom(validateReference),
  preview: {
    select: {book: 'book', chapter: 'chapter', verseStart: 'verseStart', verseEnd: 'verseEnd'},
    prepare: (value) => ({title: formatReference(value), media: BookIcon}),
  },
})
