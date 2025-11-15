# ER-Diagramm Lerneinheit - Anleitung

## Beschreibung
Eine interaktive Lerneinheit zur schrittweisen Erstellung eines ER-Diagramms für eine Schuldatenbank.

## Funktionen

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

## Dateien

- `index.html` - Hauptdatei mit HTML-Struktur
- `style.css` - Stylesheet für das Design
- `script.js` - JavaScript für Interaktivität und Schrittlogik

## Installation in Moodle 5.0

### Methode 1: Als Textfeld/HTML-Block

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

### Methode 2: Als externe Dateien hochladen

1. Laden Sie alle drei Dateien in den Moodle-Dateibereich hoch
2. Erstellen Sie eine "Seite" oder "Textfeld"-Aktivität
3. Binden Sie die Dateien ein:

```html
<link rel="stylesheet" href="[URL zu style.css]">
<script src="[URL zu script.js]"></script>

<!-- HTML-Struktur hier einfügen -->
```

### Methode 3: Als H5P-Content oder SCORM (erweitert)
Für fortgeschrittene Nutzer können die Dateien in ein H5P- oder SCORM-Paket verpackt werden.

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

### Farben ändern
In der `style.css` können Sie folgende CSS-Klassen anpassen:

- `.er-entity` - Farbe der Entitäts-Rechtecke
- `.er-relation` - Farbe der Beziehungs-Rauten
- `.btn-primary` - Farbe der Buttons

### Text anpassen
Im `index.html` können Sie den Informationstext und die Schritt-Beschreibungen anpassen.

### Diagramm-Layout
In der `script.js` können Sie die Positionen der Entitäten und Beziehungen über die x und y Koordinaten ändern:

```javascript
const entities = [
    { id: 'lehrkraft', name: 'Lehrkraft', x: 150, y: 200 },
    { id: 'klasse', name: 'Klasse', x: 400, y: 200 },
    { id: 'schueler', name: 'Schüler*in', x: 650, y: 200 }
];
```

### Kardinalitäten-Logik
Jede Kardinalität in `script.js` hat eine `fromText`-Eigenschaft:
- `fromText: true` - wird in Schritt 3 angezeigt (direkt aus dem Text)
- `fromText: false` - wird erst in Schritt 4 angezeigt (logisch ergänzt)

## Unterstützung
Bei Fragen oder Problemen kontaktieren Sie bitte Ihren Moodle-Administrator.

## Lizenz
Diese Lerneinheit wurde für Bildungszwecke erstellt und kann frei in Bildungseinrichtungen verwendet werden.
