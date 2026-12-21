# Bible metadata

`books.ts` contains only book IDs, English names and per-chapter verse counts.
No Bible text is stored or fetched. All picker operations work offline.

- Canon: 66 Protestant Bible books.
- IDs: standard three-character USFM identifiers (for example `GEN`, `JHN`, `1CO`).
- Versification: English/KJV, 1,189 chapters and 31,102 verses. Other translations
  can number verses differently; references consistently use this scheme.
- Counts derived from the `eng.json` resource in
  [tuxr/bible-data](https://github.com/tuxr/bible-data/blob/main/Sources/BibleFormat/Resources/versification/eng.json),
  whose source is `eng-kjv_usfx.xml`. Only the count arrays were retained.
- The upstream MIT license is included in `LICENSE`.

The test suite checks canon totals and representative chapter boundaries.
