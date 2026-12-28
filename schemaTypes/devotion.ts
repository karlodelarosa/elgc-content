import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageTitle, supportedLanguages, validateLanguage} from '../src/languages'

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
      name: 'language',
      type: 'string',
      group: 'details',
      description:
        'Write all text in this language. Translations copy source text for editing; review and replace it before publishing. For older English devotionals, confirm English once to enable translations.',
      options: {
        list: supportedLanguages.map(({id, title}) => ({title, value: id})),
        layout: 'radio',
      },
      readOnly: ({value}) => validateLanguage(value) === true,
      validation: (rule) => rule.custom(validateLanguage),
    }),
    defineField({
      name: 'title',
      type: 'string',
      group: 'details',
      description: 'The devotional title displayed to readers.',
      validation: (rule) =>
        rule.required().custom((value) => !value || Boolean(value.trim()) || 'Enter a title.'),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'details',
      description: 'Generate a stable URL identifier from the title.',
      options: {source: 'title', documentInternationalization: {exclude: true}},
      validation: (rule) => rule.required(),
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
    defineField({
      name: 'summaryRichText',
      title: 'Summary',
      type: 'richText',
      group: 'details',
      description:
        'A short description for the link preview when this devotional is shared publicly, such as on Facebook or messaging apps.',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'summary',
      title: 'Previous summary',
      type: 'text',
      group: 'details',
      hidden: ({value}) => value === undefined,
      readOnly: true,
      deprecated: {
        reason:
          'Copy this previous text into the formatted Summary above. The original is preserved.',
      },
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
    defineField({
      name: 'coverImage',
      title: 'Previous cover image',
      type: 'image',
      readOnly: true,
      hidden: ({value}) => value === undefined,
      deprecated: {
        reason: 'Select a reusable cover image above. This previous upload is preserved.',
      },
      group: 'details',
      options: {hotspot: true},
      description: 'Optional cover for devotional cards and detail views.',
      validation: (rule) => rule.assetRequired(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'content',
      type: 'richText',
      group: 'content',
      description: 'The devotional teaching, collectively published under ELGC.',
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .custom(
            (blocks) =>
              !blocks ||
              (Array.isArray(blocks) &&
                blocks.some(
                  (block) =>
                    block._type === 'image' ||
                    (block._type === 'reference' && Boolean(block._ref)) ||
                    (Array.isArray(block.children) &&
                      block.children.some((span: {text?: string}) => span.text?.trim())),
                )) ||
              'Add devotional text or an image.',
          ),
    }),
    defineField({
      name: 'reflectionQuestions',
      type: 'array',
      group: 'reflection',
      description: 'Questions for personal reflection or Circles discussion.',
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
    defineField({
      name: 'prayerGuide',
      type: 'richText',
      group: 'reflection',
      description: 'Optional prompts to guide prayer.',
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
      language: 'language',
      media: 'coverImageReference.image',
      legacyMedia: 'coverImage',
    },
    prepare: ({title, category, date, language, media, legacyMedia}) => ({
      title: title || 'Untitled devotional',
      subtitle: [languageTitle(language), date, category].filter(Boolean).join(' · '),
      media: media || legacyMedia || DocumentTextIcon,
    }),
  },
})
