# Änderungsprotokoll

Diese Datei hält fest, was sich an „Münster Money“ ändert. Neue Einträge kommen oben unter „Unveröffentlicht“ hinzu. Sobald die Änderungen auf `main` übernommen sind, bekommt der Abschnitt eine Überschrift mit dem Datum.

Jeder Abschnitt gliedert sich in „Neu“, „Geändert“, „Behoben“ und „Entfernt“. Leere Gruppen fallen weg.

## Unveröffentlicht

Noch keine Änderungen.

## 01.12.2026

Schulden und Investitionen, Zeitreihe 2024 bis 2030, Erläuterungen je Produktgruppe.

### Neu

- Neue Seite „Schulden und Investitionen“ mit Schulden, Krediten und Investitionen aus Band 2 des Haushaltsplans. Sie steht in der Navigation unter „Entdecken“.
- Die Seite „Ein- & Ausgaben“ zeigt die Aufwandsarten und die Investitionen je Produktgruppe. Ein Tooltip erklärt, dass der Haushalt von den Stiftungen nur das Jahresergebnis als eine Summe unter „Sonstige“ enthält.
- Die Seite „Zuschüsse“ hat einen Jahresschalter. Sie zeigt außerdem indirekte Zuschüsse wie Erbbaurechte und Mieten aus dem Zuschussbericht.
- Der Überblick zeigt im Drilldown das Ergebnis der Jahre 2024 bis 2030 je Produktbereich und Produktgruppe.
- Erläuterungen und Bewirtschaftungsregeln je Produktgruppe werden aus dem Haushaltsplan übernommen. Sie erscheinen im Glossar, die Sperrvermerke zusätzlich in „Mehr oder weniger?“.
- Der Stellenplan zeigt den Anteil der Beamtinnen und Beamten als Zahl und als kleinen Balken.

### Geändert

- Der Stellenplan zeigt den Bestand als geteilte Balken. Die Treemap entfällt.
- Zeilen, Namen der Produktbereiche und Rücklagen kommen im Code jeweils aus einer einzigen Quelle. Die Namen der Produktbereiche stehen vollständig in `planspiel.json`.
- `scripts/README.md` beschreibt den Datenfluss der Datenaufbereitung an einer Stelle.

### Behoben

- „Ein- & Ausgaben“ benennt Produktbereich und Produktgruppe richtig. Begriffe und der Text zu den Investitionen sind genauer.
- Sperrvermerke nennen ihren Bezug und hängen am jeweils aktuellen Posten. Der Schlusssatz zu den Sperrvermerken auf S. 632 ist ein eigener Eintrag.
- Im Stellenplan zeigt die Kachelfläche das Verhältnis von Beamten zu Tarifbeschäftigten. Die Beschriftung richtet sich nach der Kachelgröße.
- Quelle und Fußnote der Ergebnisreihe sind genauer angegeben.

### Entfernt

- Toter Code und veraltete Kommentare, darunter die doppelte Liste der Produktbereiche in `produkte.ts`.

## Stand von `main` bis 27.11.2026

Die App entstand beim Münsterhack vom 25. bis 27.09.2026. Dieser Abschnitt fasst den Stand zusammen, ohne jeden Commit aufzuführen. Einzelheiten stehen in der Git-Historie.

### Neu

- Startseite mit Dashboard und Seiten „Überblick“ (mit echten Daten zu den Aufwendungen), „Ein- & Ausgaben“ mit Sankey-Diagramm, „Zuschüsse“ (aus dem Zuschussbericht), „Stellenplan“ mit Gesamtübersicht, „Bezirke“ mit Karte, „Planspiel“, „Jahresergebnis“ und „Glossar“.
- Seite „Was könnte man mit 1 Million Euro machen?“ (#14).
- Seite „Mehr oder weniger?“, ein Schätzspiel mit Infofenstern zu den Produktgruppen (#16).
- Quellenangaben in einer Seitenleiste.
- Kontaktmöglichkeit, Impressum und die Plakette „Made in Münsterhack“.
- Lizenzangaben für Code (GPL-3.0) und Daten (`DATA-LICENSE.md`), seit 06.10.2026.
- Veröffentlichung auf GitHub Pages bei jedem Push auf `main`.

### Geändert

- Barrierefreiheit nach WCAG 2.2 AA verbessert (#18, #19).
- Summenzeilen sehen in allen Tabellen gleich aus (#15).
- Die Seite „Zuschüsse“ ist übersichtlicher gegliedert (#11).
- Der Wasserfall auf der Seite „Jahresergebnis“ ist verständlicher und auf dem Handy lesbar (#21, 27.11.2026).

### Behoben

- Die Hundesteuer im Planspiel stammt aus dem Haushaltsplan (1,8 Mio. €, Band 1 S. 545).
- Das ordentliche Ergebnis und das Jahresergebnis sind überall korrekt benannt.
- Die Seite „Bezirke“ zeigt keine Stadtsumme und keine Anteile mehr, weil Posten mehrfach genannt werden.
