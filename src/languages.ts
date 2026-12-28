export const supportedLanguages = [
  {id: 'en', title: 'English'},
  {id: 'tl', title: 'Tagalog'},
]

export const devotionLanguageTemplates = supportedLanguages.map(({id, title}) => ({
  id: `devotion-${id}`,
  title: `Devotional (${title})`,
  schemaType: 'devotion',
  value: {language: id},
}))

export const devotionLanguageFilter = '_type == "devotion" && coalesce(language, "en") == $language'

export function languageTitle(language?: string): string {
  if (!language) return 'English (legacy)'
  return supportedLanguages.find(({id}) => id === language)?.title ?? 'Unknown language'
}

export function validateLanguage(language?: unknown): true | string {
  return supportedLanguages.some(({id}) => id === language)
    ? true
    : 'Choose English or Tagalog. For an existing English devotional, confirm English once before creating a translation.'
}

export function canTranslateDevotional(state: {
  draft?: Record<string, unknown> | null
  published?: Record<string, unknown> | null
  version?: Record<string, unknown> | null
}): boolean {
  const source = state.version || state.draft || state.published
  return validateLanguage(source?.language) === true
}
