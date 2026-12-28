import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {
  defineArrayMember,
  defineField,
  defineType,
  type FieldDefinition,
  type SanityDocument,
} from 'sanity'
import {startedLanguages, supportedLanguages, validateLocalized} from '../src/languages'

type LocaleField = Omit<FieldDefinition, 'name' | 'title'>

/** One field containing an input for every supported language. */
function localizedField(options: {
  name: string
  title: string
  group: string
  description: string
  /** Lowercase label for validation messages; omit for optional fields. */
  requiredLabel?: string
  locale: (language: string) => LocaleField
}) {
  const {name, title, group, description, requiredLabel, locale} = options
  return defineField({
    name,
    title,
    type: 'object',
    group,
    description,
    options: {collapsible: true, collapsed: false},
    fields: supportedLanguages.map(
      (language) =>
        ({...locale(language.id), name: language.id, title: language.title}) as FieldDefinition,
    ),
    validation: requiredLabel
      ? (rule) =>
          rule.custom((value, {document}) => validateLocalized(value, document, requiredLabel))
      : undefined,
  })
}

export const devotion = defineType({
  name: 'devotion',
  title: 'Devotional',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'details', title: 'Details', default: true},
    {name: 'content', title: 'Content'},
    {name: 'reflection', title: 'Reflection'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title (internal)',
      type: 'string',
      group: 'details',
      description: 'For finding this devotional in the CMS. Readers never see it.',
      validation: (rule) =>
        rule.required().custom((value) => !value || Boolean(value.trim()) || 'Enter a title.'),
    }),
    localizedField({
      name: 'devotionalTitle',
      title: 'Devotional title',
      group: 'details',
      description: 'The title displayed to readers.',
      requiredLabel: 'devotional title',
      locale: () => ({type: 'string'}),
    }),
    localizedField({
      name: 'slug',
      title: 'Slug',
      group: 'details',
      description: 'Generate a stable URL identifier from the devotional title in each language.',
      requiredLabel: 'slug',
      locale: (language) => ({
        type: 'slug',
        options: {
          source: (document: SanityDocument) =>
            (document.devotionalTitle as Record<string, string> | undefined)?.[language] ?? '',
        },
      }),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      group: 'details',
      to: [{type: 'devotionCategory'}],
      description: 'Choose a shared devotional category.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'devotionalDate',
      type: 'date',
      group: 'details',
      description:
        'Reading date in Asia/Manila. Publishing uses Sanity’s native publish action; this date does not schedule publication.',
      options: {dateFormat: 'YYYY-MM-DD'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainScripture',
      type: 'scriptureReference',
      group: 'details',
      description: 'Choose the main passage for this devotional.',
      validation: (rule) => rule.required(),
    }),
    localizedField({
      name: 'summary',
      title: 'Summary',
      group: 'details',
      description:
        'A short description for the link preview when this devotional is shared publicly, such as on Facebook or messaging apps.',
      requiredLabel: 'summary',
      locale: () => ({type: 'richText'}),
    }),
    defineField({
      name: 'coverImageReference',
      title: 'Cover image',
      type: 'reference',
      group: 'details',
      to: [{type: 'reusableImage'}],
      description:
        'Select or create a reusable image. Shared image updates apply everywhere it is used.',
    }),
    localizedField({
      name: 'content',
      title: 'Content',
      group: 'content',
      description: 'The devotional teaching, collectively published under ELGC.',
      requiredLabel: 'content',
      locale: () => ({type: 'richText'}),
    }),
    localizedField({
      name: 'reflectionQuestions',
      title: 'Reflection questions',
      group: 'reflection',
      description: 'Questions for personal reflection or Circles discussion.',
      locale: () => ({
        type: 'array',
        of: [
          defineArrayMember({
            type: 'string',
            validation: (rule) =>
              rule
                .required()
                .custom((value) => !value || Boolean(value.trim()) || 'Enter a question.'),
          }),
        ],
      }),
    }),
    localizedField({
      name: 'prayerGuide',
      title: 'Prayer guide',
      group: 'reflection',
      description: 'Optional prompts to guide prayer.',
      locale: () => ({type: 'richText'}),
    }),
    defineField({
      name: 'companionScriptures',
      type: 'array',
      group: 'reflection',
      description: 'Additional passages to read alongside the main scripture.',
      of: [defineArrayMember({type: 'scriptureReference'})],
    }),
  ],
  orderings: [
    {
      title: 'Reading date, newest first',
      name: 'dateDesc',
      by: [{field: 'devotionalDate', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category.name',
      date: 'devotionalDate',
      devotionalTitle: 'devotionalTitle',
      media: 'coverImageReference.image',
    },
    prepare: ({title, category, date, devotionalTitle, media}) => ({
      title: title || 'Untitled devotional',
      subtitle: [
        startedLanguages({devotionalTitle})
          .map((language) => language.title)
          .join(', '),
        date,
        category,
      ]
        .filter(Boolean)
        .join(' · '),
      media: media || DocumentTextIcon,
    }),
  },
})
