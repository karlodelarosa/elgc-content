# Tagalog content implementation tasks

> Superseded: devotionals now use one document with localized fields. See README.

## CMS-first status — 2026-12-28

- Implemented locally: explicit English/Tagalog templates, language field and
  previews, By Language lists, linked translation drafts through the Sanity plugin,
  and a draft-safe guard for legacy language assignment.
- Updated README and editorial guide for Tagalog authoring and review.
- Added focused language tests and a resolved-Studio template integration test.
- Verification passed: 13 tests, TypeScript, ESLint, production build, local schema
  validation (no schema issues), schema extraction, formatting, and diff whitespace.
  The build reports a tooling warning about `experimental.nativeMagicString` but
  succeeds. Node reports the repository's existing module-type warning.
- Dependency audit: 22 affected packages (20 moderate, 2 high), versus 18 on the
  original lockfile (16 moderate, 2 high). No new advisory IDs; additional affected
  packages inherit the existing Sanity dependency chain. Dependency remediation
  is outside this feature; no forced or broad upgrades were performed.
- Deferred by user: Task 3 and all Circles/frontend integration. Existing queries
  remain unchanged; keep Tagalog versions as drafts until consumers filter languages.
- The user confirmed local checking is complete and authorized commit, push, and
  CMS deployment. Editorial review of actual Tagalog content remains an ongoing
  publishing step. Planning/implementation did not publish any devotional content.

The detailed checklists below remain the release acceptance criteria; local
implementation alone does not mark live-data or browser checks complete.

## Task 1: Create devotionals in an explicit language

Add the language field, central language definitions, creation templates, and
language-aware lists/previews while retaining existing content compatibility.

**Acceptance criteria**
- [ ] Every creation entry point sets English or Tagalog; language is visible.
- [ ] Existing documents without language remain visible as legacy English.
- [ ] All Devotionals and By Category still work; By Language separates versions.

**Verification:** Add focused tests for language defaults/filters and template
configuration; run `npm test`, `npm run typecheck`, and inspect both creation flows.

**Dependencies:** None. **Scope:** Medium.
**Likely files:** `schemaTypes/devotion.ts`, `sanity.config.ts`,
`src/structure/index.ts`, new language definitions, focused tests.

## Task 2: Create linked translation drafts

Verify plugin compatibility, then add document internationalization with an
explicit draft-only translation workflow and independently editable metadata.

**Acceptance criteria**
- [ ] English-first and Tagalog-first devotionals can create/open a linked counterpart.
- [ ] The source ID, slug, content, and publication status stay unchanged; the new
  draft has a new ID, target language, and a separately generated unique slug.
- [ ] Source metadata is preserved initially, no duplicate target-language version
  is created, and copied prose is clearly treated as needing editorial review.

**Verification:** Test translation initialization/slug rules where customized;
inspect linking, repeat creation, missing-language legacy sources, draft references,
and source independence locally. Run typecheck and existing tests.

**Dependencies:** Task 1. **Scope:** Medium.
**Likely files:** `package.json`, lockfile, `sanity.config.ts`,
`schemaTypes/devotion.ts`, focused tests.

## Checkpoint: Authoring

- [ ] Both languages can be authored independently and linked without publication.
- [ ] Existing content, legacy fields, images, and Scripture data stay intact.

## Task 3: Retrieve the requested language safely

Preserve existing query interfaces with English-only results and add explicitly
language-aware queries and published-counterpart projections.

**Acceptance criteria**
- [ ] Existing query calls require no new parameter and return English, including
  documents missing language, without mixing Tagalog into results.
- [ ] New date/category/slug queries isolate `en` and `tl`, return actual language,
  and preserve current dates, rich text, images, and category projections.
- [ ] Missing Tagalog yields empty results; public counterpart links exclude drafts.

**Verification:** Test queries against controlled English/Tagalog/legacy fixtures,
including the same reading date, absent translation, and draft-only counterpart;
use a local/test dataset for runtime query checks. Run `npm test` and typecheck.

**Dependencies:** Tasks 1–2. **Scope:** Small.
**Likely files:** `src/queries.ts`, new query/language tests.

## Task 4: Document and validate the editorial release

Document language selection, direct Tagalog authoring, translation review, consumer
integration, shared metadata limitations, and rollout order.

**Acceptance criteria**
- [ ] Writing guide supports both languages while retaining the existing editorial
  reference, field mapping, preservation rules, and explicit publishing approval.
- [ ] README explains both authoring paths, language codes, queries, and the need
  to update consuming apps before Tagalog publication.
- [ ] A fluent editor's review checklist covers natural Tagalog, biblical meaning,
  three reflection questions, prayer guidance, and image alternative text.

**Verification:** Manually walk through new Tagalog content and a linked translation;
run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` after code
implementation. Review docs against the final behavior.

**Dependencies:** Tasks 1–3. **Scope:** Small.
**Likely files:** `docs/devotional-writing-guide.md`, `README.md`.

## Checkpoint: Release readiness

- [ ] Local authoring and public-query verification pass for both languages.
- [ ] Consumer owners confirm query updates and reader-language behavior.
- [ ] Deployment steps are prepared for review; no deployment or publication has
  been performed as part of planning.
