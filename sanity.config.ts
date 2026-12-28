import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {documentInternationalization} from '@sanity/document-internationalization'
import {structure} from './src/structure'
import {schemaTypes} from './schemaTypes'
import {devotionLanguageTemplates, supportedLanguages} from './src/languages'
import {createElement, lazy, Suspense} from 'react'

const DevotionalTranslations = lazy(() =>
  import('./src/components/DevotionalTranslations').then((module) => ({
    default: module.DevotionalTranslations,
  })),
)

export default defineConfig({
  name: 'default',
  title: 'ELGC Content Studio',

  projectId: '7nvpldws',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    visionTool(),
    documentInternationalization({
      supportedLanguages,
      schemaTypes: ['devotion'],
      addTemplates: false,
      bulkPublish: false,
      hideLanguageFilter: true,
      apiVersion: '2026-12-28',
    }),
  ],

  document: {
    newDocumentOptions: (prev) => prev.filter(({templateId}) => templateId !== 'devotion'),
    unstable_languageFilter: (prev, {schemaType, documentId}) =>
      schemaType === 'devotion' && documentId
        ? [
            ...prev,
            (props) =>
              createElement(
                Suspense,
                {fallback: null},
                createElement(DevotionalTranslations, {...props, documentId}),
              ),
          ]
        : prev,
  },

  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev.filter(({schemaType}) => !['devotion', 'translation.metadata'].includes(schemaType)),
      ...devotionLanguageTemplates,
    ],
  },
})
