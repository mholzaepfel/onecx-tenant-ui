type Locale = 'de' | 'en'

interface TenantI18n {
  page_title: string
  page_subtitle: string
}

const translations: Record<Locale, TenantI18n> = {
  de: {
    page_title: 'Mandanten',
    page_subtitle: 'Suchen und Anzeigen von Mandanten'
  },
  en: {
    page_title: 'Tenants',
    page_subtitle: 'Search and display Tenants'
  }
}

function resolveLocale(): Locale {
  const raw = (process.env.LOCALE ?? 'en').toLowerCase()
  if (raw.startsWith('en')) return 'en'
  return 'de'
}

const activeLocale = resolveLocale()

/**
 * Returns the locale-specific translation for the given key.
 * Active locale is driven by process.env.LOCALE (default: 'de-DE').
 * Throws on unknown key so typos fail at test time, not silently.
 *
 * For other MFEs: create a sibling *-i18n.ts file with the same pattern
 * and a typed interface for that MFE's strings.
 */
export function t(key: keyof TenantI18n): string {
  const value = translations[activeLocale][key]
  if (value === undefined) {
    throw new Error(`i18n: unknown key "${key}" for locale "${activeLocale}"`)
  }
  return value
}
