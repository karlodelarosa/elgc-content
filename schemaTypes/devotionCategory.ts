import {TagIcon} from '@sanity/icons/Tag'
import {defineField, defineType} from 'sanity'

export const devotionCategory = defineType({
  name: 'devotionCategory',
  title: 'Devotional Category',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'The category name shown to readers.',
      validation: (rule) =>
        rule
          .required()
          .custom((value) => !value || Boolean(value.trim()) || 'Enter a category name.'),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'Generate a stable URL identifier from the name.',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      description: 'Explain the theme of this category.',
    }),
    defineField({
      name: 'coverImageReference',
      title: 'Cover image',
      type: 'reference',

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
      options: {hotspot: true},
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
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
      media: 'coverImageReference.image',
      legacyMedia: 'coverImage',
    },
    prepare: ({title, subtitle, media, legacyMedia}) => ({
      title,
      subtitle,
      media: media || legacyMedia || TagIcon,
    }),
  },
})
