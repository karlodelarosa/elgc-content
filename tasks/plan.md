# Plan: Tagalog devotional authoring

> Superseded: devotionals now use one document with localized fields. See README.

Implementation scope confirmed 2026-12-28: deliver the CMS authoring structure
first. Defer consumer query changes and Circles/frontend language selection to a
later task. See [todo.md](todo.md) for current implementation and verification status.

## Goal and scope

Give Studio editors two clear creation options: **Devotional (English)** and
**Devotional (Tagalog)**. An editor can write an original Tagalog devotional or
create a linked Tagalog version of an English devotional. Both use the current
Details, Content, and Reflection fields and native draft workflow.

This plan covers devotional authoring in this repository. Reader language
switching in Circles and elgchurch.com is a coordinated follow-up because those
frontends are not included here. Automatic translation, translated Studio menus,
and public user submissions are outside the first release.

## Proposed design

- Use document-level localization: one devotional document per language, with
  independently reviewed and published versions. Evaluate
  `@sanity/document-internationalization` against the installed Sanity 7 version
  before adding it. Use its translation metadata references rather than a second
  custom linking system. See the [official localization guide](https://www.sanity.io/docs/studio/localization).
- Use `language: 'en' | 'tl'`, displaying English and Tagalog. Centralize these
  supported language definitions. Treat `tl` as the proposed Tagalog identifier;
  agree on a mapping if consuming apps already use Filipino (`fil`).
- Set language through creation templates and show it read-only in the editor.
  Audit all create entry points, including filtered lists and reference inputs,
  so new documents cannot accidentally omit it.
- Keep `title`, `slug`, `summaryRichText`, `content`, `reflectionQuestions`, and
  `prayerGuide` as their existing field types. Do not nest rich text under language
  objects or modify legacy summary/image fields.
- Link translations without requiring an English original. New translation
  documents receive new Sanity-generated IDs. Copy category, date, Scripture
  references, and cover references initially; subsequent edits are independent.
  A translation starts as a draft. Copied English prose is source material until
  a Tagalog editor replaces and reviews it, never proof of a finished translation.
- Preserve all existing IDs, slugs, metadata, and publication states. Initially
  interpret missing language as English in queries and Studio lists; verify that
  assumption before rollout. No bulk backfill is needed for initial compatibility.
  Handle any legacy document explicitly when an editor first links a translation.
- Retain globally unique devotional slugs for the first release, including across
  languages. Generate a new translation slug from its translated title and check
  uniqueness. Existing URLs remain stable.
- Keep categories shared initially. Reuse image assets; when Tagalog alternative
  text/captions are needed, create a separate reusable-image document referencing
  the same asset. Never overwrite shared English metadata to translate one usage.
- Keep canonical USFM Scripture IDs and current numbering. This Studio stores
  references, not Bible text. Selecting Tagalog does not choose or provide a Bible
  translation; licensed Tagalog Bible display belongs to consuming applications.

## Editor experience

1. Choose **Devotional (English)** or **Devotional (Tagalog)** from New.
2. Write the title, summary, teaching, three reflection questions, and prayer
   guide in that language using the existing tabs.
3. Optionally open a devotional's language menu to create or open its counterpart.
4. Find content under All Devotionals or By Language; list previews show language
   alongside the existing date/category information.
5. Review each version and publish through the existing explicit editorial action.
   Creating a translation never publishes either version.

## Delivery order

1. Add explicit-language creation and language-filtered navigation.
2. Add linked translation drafts and verify independence from the source.
3. Provide opt-in language-aware queries while preserving existing query contracts.
4. Update editorial guidance, verify the full flow, and prepare deployment notes.

Detailed tasks and acceptance criteria are in [todo.md](todo.md).

## Consumer compatibility

The current date/category queries would mix languages after Tagalog publication,
so consumer readiness is a release prerequisite. Preserve existing query exports
and their parameters with English-only behavior, including legacy documents.
Add explicit language-aware exports accepting `$language` for date, category, and
slug retrieval, returning language plus available published counterparts.
Tagalog-only requests return an empty result if unavailable; no silent English
fallback. Any later fallback must expose the actual returned language.

Use the published perspective for public consumers and verify that draft-only
counterparts are excluded from language-switch links. Frontend language selection,
URL conventions, Bible translations, and translated category names must be agreed
with each consumer before enabling its reader-facing Tagalog option. Deploy query
updates in consumers before publishing Tagalog content to avoid mixed lists.

## Editorial guidance

Update the English-only sentence in `docs/devotional-writing-guide.md` to honor
the selected language. Use natural, conversational Tagalog with a pastoral tone;
retain the existing depth, approximate 400–600-word body target, descriptive
headings, exactly three reflection questions, and short unscripted prayer guide.
Use “More Than an Emotion” as the structural/editorial reference when writing,
following the existing access rules. Translation should preserve biblical meaning
and sound natural rather than follow English phrasing word for word. Have a fluent
Tagalog editor review terminology and theological accuracy. AI translation can be
considered later as a separately scoped draft aid.

## Risks and rollout

- Plugin compatibility and draft/reference behavior: verify in local Studio first;
  keep bulk-publish features disabled and inspect translation deletion behavior.
- Existing content may not all be English: inspect before adopting the legacy
  default; any correction requires an explicit reviewed content change.
- Linked versions can drift: make independence clear and include counterpart
  review in the editorial checklist; no automatic overwriting or synchronization.
- Shared categories and image metadata may remain English: state that limitation
  and audit Tagalog image accessibility before release.
- No Sanity MCP tools were available during planning. If access becomes necessary,
  offer `npx sanity@latest mcp configure` and ask before running it, as AGENTS.md
  requires. Local planning needs no connection or credentials.
- Implement and validate locally first. Offer schema metadata deployment after
  implementation; obtain approval for Studio deployment and any publication or
  publication-status change. This planning task authorizes neither.

## Assumptions to confirm during review

- “People” means existing Studio editors; contributor accounts/submissions would
  require a separate permissions and workflow plan.
- Tagalog is labeled Tagalog and stored as `tl`; natural conversational Tagalog
  is the initial editorial register.
- Shared category labels and English Studio controls are acceptable initially.
