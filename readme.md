# Datenbank-Modellierung Lerneinheiten - Anleitung

## Beschreibung
Interaktive Lerneinheiten zur Datenbank-Modellierung für eine Schuldatenbank:
1. **ER-Diagramm erstellen** - Schrittweise Erstellung eines ER-Diagramms
2. **Logisches Modell** - Transformation vom ER-Diagramm zum logischen Modell (Relationen)

## Funktionen

### Lerneinheit 1: ER-Diagramm erstellen

**Schritt 1: Entitätsmengen identifizieren**
- Identifikation der Entitätsmengen: Lehrkraft, Klasse, Schüler*in
- Darstellung als Rechtecke im ER-Diagramm

**Schritt 2: Beziehungen identifizieren**
- Beziehungen: unterrichtet, Klassenleitung, besucht, ist Klassensprecher*in
- Darstellung als Rauten und Verbindung mit Entitäten

**Schritt 3: Kardinalitäten aus dem Text ermitteln**
- Nur die **direkt aus dem Text ersichtlichen** Kardinalitäten werden angezeigt
- Beispiele: "mehrere Klassen" → n, "der Klassensprecher*in der Klasse" → 1:1
- Unterscheidung zwischen expliziten und impliziten Kardinalitäten

**Schritt 4: Vollständige Kardinalitäten vergeben**
- Alle fehlenden Kardinalitäten werden logisch ergänzt
- Vervollständigung des ER-Diagramms

### Lerneinheit 2: Logisches Modell (Transformation)

**Schritt 0: Ausgangssituation**
- Anzeige des vollständigen ER-Diagramms als Basis

**Schritt 1: Entitätsmengen zu Relationen mit Attributen**
- Jede Entitätsmenge wird zu einer Relation
- Attribute der Entitätsmengen werden übernommen
- z.B. Lehrkraft(Name, Vorname)

**Schritt 2: Primärschlüssel festlegen**
- Jede Relation erhält einen Primärschlüssel (unterstrichen)
- z.B. Lehrkraft(<u>LehrkraftID</u>, Name, Vorname)
- **Grafische Darstellung:** Primärschlüssel werden unterstrichen angezeigt

**Schritt 3: 1:n und 1:1 Beziehungen als Fremdschlüssel**
- "leitet" (1:n) → Fremdschlüssel in Klasse
- "besucht" (n:1) → Fremdschlüssel in Schueler
- "ist Klassensprecher" (1:1) → Fremdschlüssel in Klasse
- Fremdschlüssel werden mit ↑ markiert
- **Grafische Darstellung:** Verbindungslinien zwischen Fremdschlüssel und referenziertem Primärschlüssel mit Kardinalitäten (z.B. 1:n, 1:1, n:1)

**Schritt 4: n:m Beziehung als neue Relation**
- "unterrichtet" (m:n) → neue Relation: Lehrkraft_unterrichtet_Klasse
- Zusammengesetzter Primärschlüssel aus beiden Fremdschlüsseln

**Schritt 5: Vollständiges logisches Modell**
- Übersicht über das fertige logische Modell
- Bereit für die Überführung in ein physisches Datenbankschema

## Dateien

### Lerneinheit 1: ER-Diagramm
- `index.html` - Hauptdatei für ER-Diagramm-Erstellung
- `style.css` - Stylesheet für das ER-Diagramm
- `script.js` - JavaScript für ER-Diagramm Interaktivität

### Lerneinheit 2: Logisches Modell
- `logisches_modell.html` - Hauptdatei für logisches Modell
- `logisches_modell_style.css` - Stylesheet für logisches Modell
- `logisches_modell_script.js` - JavaScript für Transformation zum logischen Modell

## Installation in Moodle 5.0

Beide Lerneinheiten können separat oder nacheinander in Moodle eingebunden werden.

### Methode 1: Als Textfeld/HTML-Block

**Für ER-Diagramm:**
1. Öffnen Sie Ihren Moodle-Kurs
2. Aktivieren Sie "Bearbeiten einschalten"
3. Fügen Sie eine neue Aktivität "Textfeld" oder "HTML" hinzu
4. Kopieren Sie den Inhalt der drei Dateien wie folgt:

```html
<!-- Fügen Sie im HTML-Editor ein: -->

<!-- CSS einbinden -->
<style>
[Inhalt von style.css hier einfügen]
</style>

<!-- HTML-Struktur -->
[Inhalt des <body>-Tags aus index.html hier einfügen]

<!-- JavaScript einbinden -->
<script>
[Inhalt von script.js hier einfügen]
</script>
```

**Für Logisches Modell:**
Wiederholen Sie die Schritte mit den entsprechenden Dateien:
- `logisches_modell_style.css`
- `logisches_modell.html`
- `logisches_modell_script.js`

### Methode 2: Als externe Dateien hochladen

**Für jede Lerneinheit:**
1. Laden Sie die entsprechenden Dateien in den Moodle-Dateibereich hoch
2. Erstellen Sie eine "Seite" oder "Textfeld"-Aktivität
3. Binden Sie die Dateien ein

**Beispiel für ER-Diagramm:**
```html
<link rel="stylesheet" href="[URL zu style.css]">
<script src="[URL zu script.js]"></script>

<!-- HTML-Struktur hier einfügen -->
```

**Beispiel für Logisches Modell:**
```html
<link rel="stylesheet" href="[URL zu logisches_modell_style.css]">
<script src="[URL zu logisches_modell_script.js]"></script>

<!-- HTML-Struktur hier einfügen -->
```

### Methode 3: Als H5P-Content oder SCORM (erweitert)
Für fortgeschrittene Nutzer können die Dateien in ein H5P- oder SCORM-Paket verpackt werden.

### Empfohlene Reihenfolge
1. Zuerst: ER-Diagramm Lerneinheit (`index.html`)
2. Danach: Logisches Modell Lerneinheit (`logisches_modell.html`)

Die zweite Lerneinheit baut auf dem Verständnis der ersten auf.

## Technische Details

### Browser-Kompatibilität

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

### Responsive Design
Die Anwendung ist vollständig responsiv und funktioniert auf:

- Desktop-PCs
- Tablets
- Smartphones

### Barrierefreiheit

- Semantisches HTML5
- Ausreichende Farbkontraste
- Klare Schriftgrößen

## Anpassungen

### Anpassungen ER-Diagramm (index.html, style.css, script.js)

**Farben ändern**
In der `style.css` können Sie folgende CSS-Klassen anpassen:

- `.er-entity` - Farbe der Entitäts-Rechtecke
- `.er-relation` - Farbe der Beziehungs-Rauten
- `.btn-primary` - Farbe der Buttons

**Text anpassen**
Im `index.html` können Sie den Informationstext und die Schritt-Beschreibungen anpassen.

**Diagramm-Layout**
In der `script.js` können Sie die Positionen der Entitäten und Beziehungen über die x und y Koordinaten ändern:

```javascript
const entities = [
    { id: 'lehrkraft', name: 'Lehrkraft', x: 150, y: 200 },
    { id: 'klasse', name: 'Klasse', x: 400, y: 200 },
    { id: 'schueler', name: 'Schüler*in', x: 650, y: 200 }
];
```

**Kardinalitäten-Logik**
Jede Kardinalität in `script.js` hat eine `fromText`-Eigenschaft:
- `fromText: true` - wird in Schritt 3 angezeigt (direkt aus dem Text)
- `fromText: false` - wird erst in Schritt 4 angezeigt (logisch ergänzt)

### Anpassungen Logisches Modell (logisches_modell_*.*)

**Farben und Darstellung ändern**
In der `logisches_modell_style.css` können Sie anpassen:

- `.relation-item` - Darstellung der Relationen (Text-Notation)
- `.table-schema` - Darstellung der Tabellen (Grafische Notation)
- `.primary-key` - Farbe und Stil der Primärschlüssel (unterstrichen)
- `.foreign-key` - Farbe und Stil der Fremdschlüssel (mit ↑ Pfeil)

**Schritte und Transformationen anpassen**
In der `logisches_modell_script.js` im `steps`-Array können Sie:

- Schritt-Beschreibungen ändern
- Relationen und Attribute anpassen
- Erklärungstexte hinzufügen

**Beispiel für eine Relation:**
```javascript
{
    name: "Lehrkraft",
    attributes: [
        { name: "LehrkraftID", isPrimary: true },
        { name: "Name" },
        { name: "Vorname" }
    ],
    explanation: "aus Entität 'Lehrkraft'"
}
```

## Unterstützung
Bei Fragen oder Problemen kontaktieren Sie bitte Ihren Moodle-Administrator.

## Lizenz
Diese Lerneinheit wurde für Bildungszwecke erstellt und kann frei in Bildungseinrichtungen verwendet werden.
