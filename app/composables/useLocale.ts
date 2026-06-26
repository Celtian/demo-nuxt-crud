import cs from '~/locales/cs.json'
import en from '~/locales/en.json'

type Locale = 'cs' | 'en'
type TranslationValue = string | { [key: string]: TranslationValue }

const defaultLocale: Locale = 'cs'
const storageKey = 'demo-nuxt-crud-locale'
const maxAge = 60 * 60 * 24 * 365
const dictionaries: Record<Locale, Record<string, TranslationValue>> = {
  cs,
  en
}
const supportedLocales = Object.keys(dictionaries) as Locale[]

function isLocale(value: string | null): value is Locale {
  return supportedLocales.includes(value as Locale)
}

function readPath(dictionary: Record<string, TranslationValue>, key: string) {
  return key
    .split('.')
    .reduce<TranslationValue | undefined>((value, segment) => {
      if (typeof value !== 'object' || value === null) {
        return undefined
      }

      return value[segment]
    }, dictionary)
}

function interpolate(value: string, params: Record<string, string | number>) {
  return Object.entries(params).reduce(
    (message, [key, paramValue]) =>
      message.replaceAll(`{${key}}`, String(paramValue)),
    value
  )
}

export function useLocale() {
  const localeCookie = useCookie<Locale>(storageKey, {
    maxAge,
    sameSite: 'lax'
  })
  const locale = useState<Locale>('locale', () =>
    isLocale(localeCookie.value) ? localeCookie.value : defaultLocale
  )

  function setLocale(value: Locale) {
    locale.value = value
    localeCookie.value = value

    if (import.meta.client) {
      localStorage.setItem(storageKey, value)
    }
  }

  function t(key: string, params: Record<string, string | number> = {}) {
    const translatedValue =
      readPath(dictionaries[locale.value], key) ??
      readPath(dictionaries[defaultLocale], key)

    if (typeof translatedValue !== 'string') {
      return key
    }

    return interpolate(translatedValue, params)
  }

  if (import.meta.client) {
    onMounted(() => {
      const storedLocale = localStorage.getItem(storageKey)

      if (isLocale(storedLocale)) {
        setLocale(storedLocale)
        return
      }

      localStorage.setItem(storageKey, locale.value)
    })
  }

  return {
    locale: readonly(locale),
    locales: supportedLocales,
    setLocale,
    t
  }
}
