import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { Marked } from 'marked'
import type { Plugin } from 'vite'

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Wandelt die Neuigkeiten in src/news/*.md beim Bauen in HTML um.
 * Jede Datei beginnt mit einem Kopf aus `titel`, `datum` (JJJJ-MM-TT) und
 * `teaser`, eingerahmt von `---`. Fehlt etwas, bricht der Build ab.
 *
 * Bilder liegen in src/news/bilder/ und werden von Vite wie andere Assets
 * ausgeliefert. Das Titelbild steht im Kopf (`bild`, `bildtext`, `bildnachweis`),
 * weitere Bilder im Text als eigener Absatz: ![Bildtext](bilder/x.webp "Nachweis").
 * Bildtext und Nachweis sind Pflicht, damit kein Bild ohne Urheberangabe erscheint.
 */
function newsMarkdown(): Plugin {
  return {
    name: 'mm-news-markdown',
    transform(code, id) {
      if (!id.endsWith('.md') || !id.includes('/src/news/')) return
      const treffer = code.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
      if (!treffer) throw new Error(`${id}: Kopf zwischen --- fehlt`)
      const kopf: Record<string, string> = {}
      for (const zeile of treffer[1]!.split(/\r?\n/)) {
        const [, schluessel, wert] = zeile.match(/^(\w+):\s*(.*)$/) ?? []
        if (schluessel) kopf[schluessel] = wert!.trim().replace(/^"(.*)"$/, '$1')
      }
      for (const feld of ['titel', 'datum', 'teaser']) {
        if (!kopf[feld]) throw new Error(`${id}: Feld „${feld}“ fehlt im Kopf`)
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(kopf.datum!)) {
        throw new Error(`${id}: datum muss JJJJ-MM-TT sein`)
      }

      const importe: string[] = []
      /** Prüft ein Bild und liefert den Namen der Variable mit seiner Adresse. */
      const importiereBild = (pfad: string, bildtext?: string, nachweis?: string | null) => {
        if (!/^bilder\/[\w.-]+$/.test(pfad)) {
          throw new Error(`${id}: Bild „${pfad}“ muss in src/news/bilder/ liegen`)
        }
        if (!bildtext?.trim()) throw new Error(`${id}: Bildtext für „${pfad}“ fehlt`)
        if (!nachweis?.trim()) throw new Error(`${id}: Bildnachweis für „${pfad}“ fehlt`)
        const name = `bild${importe.length}`
        importe.push(`import ${name} from ${JSON.stringify(`./${pfad}`)}`)
        return name
      }

      const { titel, datum, teaser } = kopf
      let bild = 'undefined'
      if (kopf.bild) {
        const src = importiereBild(kopf.bild, kopf.bildtext, kopf.bildnachweis)
        const texte = JSON.stringify({ bildtext: kopf.bildtext, nachweis: kopf.bildnachweis })
        bild = `{ src: ${src}, ...${texte} }`
      } else if (kopf.bildtext || kopf.bildnachweis) {
        throw new Error(`${id}: Feld „bild“ fehlt im Kopf`)
      }

      // Die Adresse eines Bildes kennt erst Vite, daher Platzhalter im HTML.
      const platzhalter = (name: string) => `@@mm-${name}@@`
      const marked = new Marked({
        renderer: {
          paragraph({ tokens }) {
            const [token] = tokens
            if (tokens.length !== 1 || token?.type !== 'image') return false
            const name = importiereBild(token.href, token.text, token.title)
            return (
              `<figure><img src="${platzhalter(name)}" alt="${escapeHtml(token.text)}" loading="lazy">` +
              `<figcaption>${escapeHtml(token.title!)}</figcaption></figure>\n`
            )
          },
          image({ href }) {
            throw new Error(`${id}: Bild „${href}“ muss in einem eigenen Absatz stehen`)
          },
        },
      })
      const html = marked.parse(treffer[2]!, { async: false })
      const htmlCode = importe.reduce((ausdruck, _, i) => {
        const name = `bild${i}`
        return `${ausdruck}.replaceAll(${JSON.stringify(platzhalter(name))}, () => ${name})`
      }, JSON.stringify(html))
      const modul = `${importe.join('\n')}
export default { ...${JSON.stringify({ titel, datum, teaser })}, bild: ${bild}, html: ${htmlCode} }`
      return { code: modul, map: null }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    newsMarkdown(),
    vue({
      template: {
        compilerOptions: {
          // Web Awesome liefert Custom Elements (<wa-card>, <wa-page>, ...).
          // Ohne diese Zeile versucht Vue sie als eigene Komponenten aufzulösen.
          isCustomElement: (tag) => tag.startsWith('wa-'),
        },
      },
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
