import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

export const reusableImage = defineType({
  name: 'reusableImage',
  title: 'Image',
  type: 'document',
  icon: ImageIcon,
  description: 'An image and its shared metadata, reusable across ELGC content.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Internal name for finding this image in the library.',
      validation: (rule) =>
        rule
          .required()
          .custom((value) => !value || Boolean(value.trim()) || 'Enter an image title.'),
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      description: 'Upload once and reuse this document wherever the image is needed.',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describe the image for readers using assistive technology.',
      validation: (rule) =>
        rule.required().custom((value) => !value || Boolean(value.trim()) || 'Describe the image.'),
    }),
    defineField({name: 'caption', type: 'string', description: 'Optional shared caption.'}),
  ],
  preview: {select: {title: 'title', subtitle: 'alt', media: 'image'}},
})
