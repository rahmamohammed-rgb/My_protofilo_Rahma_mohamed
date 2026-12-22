import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './ui.js'
import { projects, skills, services, experience, reviews, marqueeWords, value } from './data.js'

const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (k) => k })

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('rahma-lang') === 'ar' ? 'ar' : 'en' } catch (e) { return 'en' }
  })
  useEffect(() => {
    const r = document.documentElement
    r.lang = lang
    r.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = ui[lang].title
    try { localStorage.setItem('rahma-lang', lang) } catch (e) { /* storage blocked */ }
  }, [lang])
  const t = useCallback((k) => (ui[lang][k] !== undefined ? ui[lang][k] : ui.en[k]), [lang])
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

// Picks the right language from any content written as a string or { en, ar }, at any depth.
export function resolve(v, lang) {
  if (Array.isArray(v)) return v.map((x) => resolve(x, lang))
  if (v && typeof v === 'object') {
    if ('en' in v || 'ar' in v) return v[lang] ?? v.en
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x, lang)]))
  }
  return v
}

export function Br({ text }) {
  return text.split('\n').flatMap((l, i) => (i ? [<br key={'b' + i} />, l] : [l]))
}

export function useContent() {
  const { lang } = useLang()
  return useMemo(() => resolve({ projects, skills, services, experience, reviews, value, marquee: marqueeWords }, lang), [lang])
}
