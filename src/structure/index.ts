import {ImageIcon} from '@sanity/icons/Image'
import {BookIcon} from '@sanity/icons/Book'
import {TagIcon} from '@sanity/icons/Tag'
import type {StructureResolver} from 'sanity/structure'
import {devotionLanguageFilter, supportedLanguages} from '../languages'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('ELGC Content')
    .items([
      S.listItem()
        .title('Devotionals')
        .icon(BookIcon)
        .child(
          S.list()
            .title('Devotionals')
            .items([
              S.documentTypeListItem('devotion').title('All Devotionals'),
              S.listItem()
                .title('By Language')
                .icon(BookIcon)
                .child(
                  S.list()
                    .title('By Language')
                    .items(
                      supportedLanguages.map(({id, title}) =>
                        S.listItem()
                          .id(`devotions-${id}`)
                          .title(title)
                          .child(
                            S.documentList()
                              .id(`devotions-${id}`)
                              .title(`${title} Devotionals`)
                              .schemaType('devotion')
                              .filter(devotionLanguageFilter)
                              .params({language: id})
                              .initialValueTemplates([S.initialValueTemplateItem(`devotion-${id}`)])
                              .defaultOrdering([{field: 'devotionalDate', direction: 'desc'}]),
                          ),
                      ),
                    ),
                ),
              S.listItem()
                .title('By Category')
                .icon(TagIcon)
                .child(
                  S.documentTypeList('devotionCategory')
                    .title('By Category')
                    .child((categoryId) =>
                      S.documentList()
                        .title('Devotionals')
                        .schemaType('devotion')
                        .filter('_type == "devotion" && category._ref == $categoryId')
                        .params({categoryId: categoryId.replace(/^drafts\./, '')})
                        .defaultOrdering([{field: 'devotionalDate', direction: 'desc'}]),
                    ),
                ),
            ]),
        ),
      S.documentTypeListItem('devotionCategory').title('Devotional Categories'),
      S.documentTypeListItem('reusableImage').title('Images').icon(ImageIcon),
    ])
