# ELGC Content Studio

Sanity Studio for ELGC devotionals. The existing project `7nvpldws` uses only
`production`. Content uses native Sanity drafts and publishing; no sample content
or additional datasets are created.

## Development

```sh
npm install
npm run dev
npm run typecheck
npm test
npm run lint
npm run build
```

Tests use Node's built-in test runner and TypeScript stripping (Node 22.18+ or 24+).

## Editing

- **Devotionals → All Devotionals** opens the complete reading list.
- **Devotionals → By Category** lists categories dynamically from Sanity.
- **Devotional Categories** manages the shared taxonomy; there are no seeded categories.
- Devotional fields are grouped under **Details**, **Content**, and **Reflection**.
- **Title (internal)** is for finding devotionals in the CMS and is never shown to
  readers; **Devotional title** is the reader-facing title.
- Generate slugs from the devotional title/category name. Required fields and scripture ranges are
  validated before publishing.
- The shared scripture picker searches all 66 books and stores only
  `{_type: 'scriptureReference', book, chapter, verseStart, verseEnd?}`.
  Changing books clears the chapter and verses; changing chapters clears verses.
  Leave the ending verse blank for a single verse. Ranges stay within one chapter.
- Rich text supports headings, paragraphs, bold, italic, lists, blockquotes, links,
  and images with required alternative text.
- **Images** manages reusable image documents with a title, image, alternative text,
  and optional caption. Publish the image, then select it as a cover or insert a
  **Reusable image** in rich text. Updating its metadata updates every reference.
  Previous inline category covers are preserved as read-only fields; select a shared
  cover to replace them. Inline rich-text uploads remain supported.
- Content is collectively published under ELGC, with no author model.

## English and Tagalog authoring

Each devotional is one document. These fields contain one input per language,
stored as `{en, tl}`: **Devotional title**, **Slug**, **Summary**, **Content**,
**Reflection questions**, and **Prayer guide**. Everything else is shared,
including the category, reading date, Scripture references, and cover image.

A devotional can be published in one language or both. Once any field is written
in a language, its title, slug, summary, and content are required to publish.
Slugs are generated from, and unique within, their own language.

To add a language, add it to `supportedLanguages` in `src/languages.ts`.

Follow [the devotional writing guide](docs/devotional-writing-guide.md), including
a fluent Tagalog editor's review. Category names and image alternative text are
shared and not localized. Scripture references retain canonical book IDs and
numbering; there is no Tagalog Bible-text provider.

**Older devotionals:** documents created before this structure hold plain values
in the localized fields. Studio reports them as invalid, and the queries below
leave them out until they are recreated. Consuming apps must adopt the new field
shapes; schema metadata and Studio deployment are separate release steps.

See [Bible metadata](src/bible/METADATA.md) for numbering conventions and provenance.

## Reusing content in Circles and elgchurch.com

`src/queries.ts` exports GROQ queries for date, category, and slug retrieval and a
`manilaDate()` helper. Use an existing Sanity client configured with project
`7nvpldws`, dataset `production`, an explicit API version, and
`perspective: 'published'` for public consumption. No frontend or API is included.

```ts
import {DEVOTIONS_BY_DATE_QUERY, manilaDate} from './src/queries'

const devotionals = await client.fetch(DEVOTIONS_BY_DATE_QUERY, {
  date: manilaDate(),
  language: 'tl',
})
```

Every query requires `$language` (`en` or `tl`). Results contain that language's
values directly, with `title` holding the devotional title. Devotionals without a
slug in that language are left out; there is no fallback to another language.

`devotionalDate` is a calendar date in **Asia/Manila**, not a UTC timestamp. The
category query accepts `$categorySlug` and `$date` and excludes future reading
dates. Slug lookup is an explicit detail lookup with no date restriction.
Date queries return arrays because multiple devotionals may share a date.
Queries preserve structured scripture references, Portable Text keys, image
assets, and link annotations so each consumer can render them appropriately.

A reading date does not schedule publication: editors publish through Sanity.
Deploy schema metadata when ready with `npx sanity schemas deploy`; publish the
Studio separately with `npm run deploy`. Neither deployment is part of local builds.

Shared cover references are resolved to image objects by the queries. Rich-text
reference blocks retain `_key` and expose a resolved `image` object; consumers
should render those alongside inline `_type: "image"` blocks.

Use **Summary** in the Details tab for a short introduction for lists and sharing,
and **Content** in the Content tab for the full devotional. Both use the shared
rich-text editor with headings, lists, links, and images.
