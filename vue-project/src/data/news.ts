/**
 * Alle Neuigkeiten aus src/news/*.md, neueste zuerst.
 * Eine neue Meldung ist eine neue Markdown-Datei dort; der Dateiname
 * (ohne .md) wird zur Adresse, z. B. #/news/2026-11-27-muensterhack-preis.
 */
export type NewsBild = {
  src: string
  /** Beschreibung für Screenreader. */
  bildtext: string
  /** Urheberangabe, steht sichtbar am Bild. */
  nachweis: string
}

export type NewsArtikel = {
  slug: string
  titel: string
  /** JJJJ-MM-TT */
  datum: string
  /** Kurzer Text für die Übersicht; mit Titelbild etwa fünf Sätze, ohne ein bis zwei. */
  teaser: string
  /** Titelbild, erscheint in der Übersicht und über dem Text. */
  bild?: NewsBild
  html: string
}

const dateien = import.meta.glob<Omit<NewsArtikel, 'slug'>>('../news/*.md', {
  eager: true,
  import: 'default',
})

export const news: NewsArtikel[] = Object.entries(dateien)
  .map(([pfad, inhalt]) => ({ ...inhalt, slug: pfad.replace(/^.*\/|\.md$/g, '') }))
  .sort((a, b) => b.datum.localeCompare(a.datum))

/** „27. November 2026“ */
export function datumLang(datum: string): string {
  return new Date(`${datum}T12:00:00`).toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
