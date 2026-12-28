/** Add a locale here to give every localized devotional field another input. */
export const supportedLanguages = [
  {id: 'en', title: 'English'},
  {id: 'tl', title: 'Tagalog'},
]

export const localizedFieldNames = [
  'devotionalTitle',
  'slug',
  'summary',
  'content',
  'reflectionQuestions',
  'prayerGuide',
]

type LocalizedDocument = Record<string, unknown> | undefined

function localeValue(field: unknown, language: string): unknown {
  return field && typeof field === 'object' && !Array.isArray(field)
    ? (field as Record<string, unknown>)[language]
    : undefined
}

/** True when a string, slug, string list, or rich text value has something in it. */
export function hasValue(value: unknown): boolean {
  if (typeof value === 'string') return Boolean(value.trim())
  if (Array.isArray(value)) return value.some(hasItem)
  if (value && typeof value === 'object') return hasValue((value as {current?: unknown}).current)
  return false
}

function hasItem(item: unknown): boolean {
  if (typeof item === 'string') return Boolean(item.trim())
  const block = item as {_type?: string; _ref?: string; children?: {text?: string}[]} | null
  if (block?._type === 'image') return true
  if (block?._type === 'reference') return Boolean(block._ref)
  return Boolean(block?.children?.some(({text}) => text?.trim()))
}

/** Languages in which an editor has written any localized field. */
export function startedLanguages(document: LocalizedDocument) {
  return supportedLanguages.filter(({id}) =>
    localizedFieldNames.some((name) => hasValue(localeValue(document?.[name], id))),
  )
}

/** A language may be left out entirely, but once started its required fields must be filled. */
export function validateLocalized(value: unknown, document: LocalizedDocument, label: string) {
  const started = startedLanguages(document)
  if (!started.length) return `Enter the ${label} in at least one language.`
  const missing = started.filter(({id}) => !hasValue(localeValue(value, id)))
  return missing.length
    ? missing.map(({id, title}) => ({message: `Enter the ${title} ${label}.`, path: [id]}))
    : true
}
