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
- **Devotionals → By Language** separates English and Tagalog, with a creation
  option for the selected language. Older documents without a language appear
  under English and are labeled **English (legacy)**; their stored data is unchanged.
- **Devotional Categories** manages the shared taxonomy; there are no seeded categories.
- Devotional fields are grouped under **Details**, **Content**, and **Reflection**.
- Generate slugs from the title/name. Required fields and scripture ranges are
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
  Previous inline covers are preserved as read-only fields; select a shared cover
  to replace them. Inline rich-text uploads remain supported.
- Content is collectively published under ELGC, with no author model.

## English and Tagalog authoring

Choose **Devotional (English)** or **Devotional (Tagalog)** from the New document
menu. Both use the same Details, Content, and Reflection tabs. Language is shown
in Details and locked once set. English uses `en`; Tagalog uses `tl`.

To make a translation, open the existing devotional and use its **Translations**
menu to choose the other language. For an older devotional without a language,
first confirm its actual language in Details. This makes a draft change; it does
not publish the existing document. Language must be confirmed before the next
publication or creating a translation. There is no bulk
migration or automatic language assignment for stored content.

The translation plugin creates a linked draft with a new ID and copies the source
text, category, reading date, Scripture references, and images. It does not
translate the prose automatically. Translate all reader-facing text, then generate
a new globally unique slug from the translated title. The source slug stays intact.
Use the translation menu to reopen the counterpart rather than making a duplicate.
Each version is edited and published independently; changes do not synchronize.
Bulk publication is disabled.

Follow [the devotional writing guide](docs/devotional-writing-guide.md), including
a fluent Tagalog editor's review of natural wording, biblical meaning, three
reflection questions, prayer guidance, and image alternative text. Categories and
Studio controls remain shared/English. To localize image alternative text/captions,
create another image document reusing the asset instead of changing shared metadata.
Scripture references retain canonical book IDs and numbering; this change does
not add a Tagalog Bible-text provider.

**CMS-first rollout:** Circles, elgchurch.com, and `src/queries.ts` are unchanged.
The current queries do not filter by language. Keep Tagalog versions as drafts
until those consumers support language selection and filtering; otherwise published
Tagalog devotionals can appear alongside English in existing reading lists.
Local tests/builds do not deploy schemas or the hosted Studio and do not publish
content. Schema metadata and Studio deployment are separate release steps.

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
})
```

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
rich-text editor with headings, lists, links, and images. Summary is stored as
`summaryRichText`; existing plain-text summaries remain visible as read-only
**Previous summary** fields for copying into the formatted editor. GROQ returns
the formatted summary with a fallback to older plain text for compatibility.
