// ====================================
// Logisches Modell - JavaScript
// ====================================

// Globale Variablen
let currentStep = 0;
const totalSteps = 6;

// Schritt-Definitionen
const steps = [
    {
        title: "Ausgangssituation",
        instruction: "<h3>Schritt 0: Ausgangssituation - ER-Diagramm</h3><p>Das ER-Diagramm zeigt die Entitäten <strong>Lehrkraft</strong>, <strong>Klasse</strong> und <strong>Schüler</strong> mit ihren Beziehungen, Attributen und Kardinalitäten.</p><p>Aus Vereinfachungsgründen wurde das Schuljahr weggelassen und es existierte keine Historie. Ansonsten wären die Kardinalitäten anders zu bilden.</p><p>Im Folgenden wird dieses ER-Diagramm schrittweise in ein logisches Modell (Relationen) überführt.</p>",
        highlightEntities: [],
        highlightRelations: [],
        relations: []
    },
    {
        title: "Schritt 1: Entitätsmengen zu Relationen mit Attributen",
        instruction: "<h3>Schritt 1: Entitätsmengen werden zu Relationen mit Attributen</h3><p>Jede Entitätsmenge wird zu einer Relation (mathematische Darstellung einer Tabelle) mit ihren Attributen.</p><p><strong>Regeln:</strong></p><ul><li>Jede Entitätsmenge → eine Relation mit gleichem Namen</li><li>Die Attribute der Entitätsmenge werden als Spalten übernommen</li></ul>",
        highlightEntities: ['lehrkraft', 'klasse', 'schueler'],
        highlightRelations: [],
        relations: [
            {
                name: "Lehrkraft",
                attributes: [
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            },
            {
                name: "Klasse",
                attributes: [
                    { name: "Bezeichnung" }
                ]
            },
            {
                name: "Schueler",
                attributes: [
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            }
        ]
    },
    {
        title: "Schritt 2: Primärschlüssel festlegen",
        instruction: "<h3>Schritt 2: Primärschlüssel festlegen</h3><p>Jede Relation benötigt einen <strong>Primärschlüssel</strong> zur eindeutigen Identifikation der Datensätze.</p><p><strong>Notation:</strong> Primärschlüssel werden <u>unterstrichen</u> dargestellt.</p>Der Primärschlüssel wird entweder aus den vorhandenen Attributen ausgewählt oder als künstlicher Schlüssel hinzugefügt.</p><p><strong>Angewendet:</strong></p><ul><li>Lehrkraft → LehrkraftID (künstlich)</li><li>Klasse → KlasseID (künstlich)</li><li>Schüler → SchuelerID (künstlich)</li></ul>",
        highlightEntities: ['lehrkraft', 'klasse', 'schueler'],
        highlightRelations: [],
        relations: [
            {
                name: "Lehrkraft",
                attributes: [
                    { name: "LehrkraftID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            },
            {
                name: "Klasse",
                attributes: [
                    { name: "KlasseID", isPrimary: true },
                    { name: "Bezeichnung" }
                ]
            },
            {
                name: "Schueler",
                attributes: [
                    { name: "SchuelerID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            }
        ]
    },
    {
        title: "Schritt 3: 1:n Beziehungen",
        instruction: "<h3>Schritt 3: 1:n Beziehungen als Fremdschlüssel</h3><p><strong>Regel:</strong> Bei 1:n Beziehungen wird der Primärschlüssel der 1-Seite als Fremdschlüssel auf der n-Seite (viele-Seite) eingefügt.</p><p><strong>Merksatz:</strong> 'Der 1er ist fremd in der n'</p><p><strong>Notation:</strong> Verbindungslinien mit Kardinalitäten zeigen die Beziehung zwischen Fremdschlüssel und referenziertem Primärschlüssel. In der Relationenschreibweise werden Fremdschlüssel mit einem <strong>↑</strong> (Pfeil nach oben) markiert.</p><p><strong>Angewendet:</strong></p><ul><li>'leitet' (1:n) → ↑Klassenleitung in Klasse (n-Seite)</li><li>'besucht' (n:1) → ↑KlasseID in Schueler (n-Seite)</li></ul>",
        highlightEntities: [],
        highlightRelations: ['klassenleitung', 'besucht'],
        relations: [
            {
                name: "Lehrkraft",
                attributes: [
                    { name: "LehrkraftID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            },
            {
                name: "Klasse",
                attributes: [
                    { name: "KlasseID", isPrimary: true },
                    { name: "Bezeichnung" },
                    { name: "Klassenleitung", isForeign: true, references: "Lehrkraft" }
                ]
            },
            {
                name: "Schueler",
                attributes: [
                    { name: "SchuelerID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" },
                    { name: "KlasseID", isForeign: true, references: "Klasse" }
                ]
            }
        ]
    },
    {
        title: "Schritt 4: 1:1 Beziehungen",
        instruction: "<h3>Schritt 4: 1:1 Beziehungen als Fremdschlüssel</h3><p><strong>Regel:</strong> Bei 1:1 Beziehungen wird der Fremdschlüssel auf einer Seite eingefügt. Er wird in der Regel in der Relation aufgenommen in der weniger leere Zelleneinträge entstehen.</p><p><strong>Notation:</strong> Fremdschlüssel werden mit einem <strong>↑</strong> (Pfeil nach oben) markiert.</p><p><strong>Angewendet:</strong></p><ul><li>'ist Klassensprecher' (1:1) → ↑Klassensprecherin in Klasse</li></ul>",
        highlightEntities: [],
        highlightRelations: ['klassensprecher'],
        relations: [
            {
                name: "Lehrkraft",
                attributes: [
                    { name: "LehrkraftID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            },
            {
                name: "Klasse",
                attributes: [
                    { name: "KlasseID", isPrimary: true },
                    { name: "Bezeichnung" },
                    { name: "Klassenleitung", isForeign: true, references: "Lehrkraft" },
                    { name: "Klassensprecherin", isForeign: true, references: "Schueler" }
                ]
            },
            {
                name: "Schueler",
                attributes: [
                    { name: "SchuelerID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" },
                    { name: "KlasseID", isForeign: true, references: "Klasse" }
                ]
            }
        ]
    },
    {
        title: "Schritt 5: n:m Beziehung",
        instruction: "<h3>Schritt 5: n:m Beziehung als neue Relation</h3><p><strong>Regel:</strong> n:m Beziehungen werden durch eine neue Relation (Zwischentabelle) dargestellt.</p><p>Die Beziehung <strong>'unterrichtet'</strong> (n:n) zwischen Lehrkraft und Klasse wird zur neuen Relation <strong>unterrichtet</strong>.</p><p><strong>Primärschlüssel:</strong> Hier wird eine <strong>künstliche ID</strong> (UnterrichtID) als Primärschlüssel verwendet. Alternativ wäre auch ein <strong>zusammengesetzter Schlüssel</strong> aus LehrkraftID + KlasseID + Fach möglich.</p><p>Die Attribute der Beziehung (hier: Fach) werden ebenfalls in die neue Relation übernommen.</p>",
        highlightEntities: [],
        highlightRelations: ['unterrichtet'],
        relations: [
            {
                name: "Lehrkraft",
                attributes: [
                    { name: "LehrkraftID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            },
            {
                name: "Klasse",
                attributes: [
                    { name: "KlasseID", isPrimary: true },
                    { name: "Bezeichnung" },
                    { name: "Klassenleitung", isForeign: true, references: "Lehrkraft" },
                    { name: "Klassensprecherin", isForeign: true, references: "Schueler" }
                ]
            },
            {
                name: "Schueler",
                attributes: [
                    { name: "SchuelerID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" },
                    { name: "KlasseID", isForeign: true, references: "Klasse" }
                ]
            },
            {
                name: "unterrichtet",
                attributes: [
                    { name: "UnterrichtID", isPrimary: true },
                    { name: "LehrkraftID", isForeign: true, references: "Lehrkraft" },
                    { name: "KlasseID", isForeign: true, references: "Klasse" },
                    { name: "Fach" }
                ],
                isNew: true
            }
        ]
    },
    {
        title: "Schritt 6: Vollständiges Modell",
        instruction: "<h3>Schritt 6: Vollständiges logisches Modell</h3><p>Das logische Modell ist nun vollständig. Es enthält:</p><ul><li><strong>3 Basisrelationen</strong> aus den Entitäten</li><li><strong>1 Beziehungsrelation</strong> für die n:n Beziehung mit künstlicher ID</li><li><strong>Primärschlüssel</strong> (unterstrichen) in jeder Relation</li><li><strong>Fremdschlüssel</strong> (mit ↑) zur Darstellung der Beziehungen</li><li><strong>Verbindungslinien</strong> mit Kardinalitäten zeigen die Beziehungen zwischen den Relationen</li></ul><p>Dieses Modell kann nun in ein physisches Datenbankschema (SQL) überführt werden.</p>",
        highlightEntities: [],
        highlightRelations: [],
        relations: [
            {
                name: "Lehrkraft",
                attributes: [
                    { name: "LehrkraftID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" }
                ]
            },
            {
                name: "Klasse",
                attributes: [
                    { name: "KlasseID", isPrimary: true },
                    { name: "Bezeichnung" },
                    { name: "Klassenleitung", isForeign: true, references: "Lehrkraft" },
                    { name: "Klassensprecherin", isForeign: true, references: "Schueler" }
                ]
            },
            {
                name: "Schueler",
                attributes: [
                    { name: "SchuelerID", isPrimary: true },
                    { name: "Name" },
                    { name: "Vorname" },
                    { name: "KlasseID", isForeign: true, references: "Klasse" }
                ]
            },
            {
                name: "unterrichtet",
                attributes: [
                    { name: "UnterrichtID", isPrimary: true },
                    { name: "LehrkraftID", isForeign: true, references: "Lehrkraft" },
                    { name: "KlasseID", isForeign: true, references: "Klasse" },
                    { name: "Fach" }
                ]
            }
        ]
    }
];

// ER-Diagramm Definitionen (vollständige Version)
// Alle Entitäten auf gleicher horizontaler Linie (y=140 für kompakte Darstellung)
const entities = [
    {
        id: 'lehrkraft',
        name: 'Lehrkraft',
        x: 100,
        y: 140,
        attributes: [
            { name: 'Name', angle: 220 },
            { name: 'Vorname', angle: 135 }  // links unten
        ]
    },
    {
        id: 'klasse',
        name: 'Klasse',
        x: 275,
        y: 140,
        attributes: [
            { name: 'Bezeichnung', angle: 145 }  // links oben
        ]
    },
    {
        id: 'schueler',
        name: 'Schüler',
        x: 450,
        y: 140,
        attributes: [
            { name: 'Name', angle: 320 },
            { name: 'Vorname', angle: 45 }  // rechts oben
        ]
    }
];

// Beziehungen mit 90-Grad Verbindungen
const relations = [
    {
        id: 'unterrichtet',
        name: 'unterrichtet',
        from: 'lehrkraft',
        to: 'klasse',
        x: 187.5,  // Mittig zwischen Lehrkraft und Klasse
        y: 50,     // Oben (kompakt)
        toOffsetX: -15,  // Links versetzt bei Klasse
        cardinalityFrom: 'm',
        cardinalityTo: 'n',
        cardinalityFromPos: { x: 100, y: 75 },
        cardinalityToPos: { x: 260, y: 75 },
        attributes: [
            { name: 'Fach', angle: 220, distance: 65 }  // Attribut oben an der Raute
        ]
    },
    {
        id: 'klassenleitung',
        name: 'leitet',
        from: 'lehrkraft',
        to: 'klasse',
        x: 187.5,  // Mittig zwischen Lehrkraft und Klasse
        y: 230,    // Unten (kompakt)
        toOffsetX: -15,  // Links versetzt bei Klasse
        cardinalityFrom: '1',
        cardinalityTo: 'n',
        cardinalityFromPos: { x: 100, y: 205 },
        cardinalityToPos: { x: 260, y: 205 }
    },
    {
        id: 'besucht',
        name: 'besucht',
        from: 'schueler',
        to: 'klasse',
        x: 362.5,  // Mittig zwischen Schüler und Klasse
        y: 230,    // Unten (kompakt)
        toOffsetX: 15,  // Rechts versetzt bei Klasse
        cardinalityFrom: 'n',
        cardinalityTo: '1',
        cardinalityFromPos: { x: 450, y: 205 },
        cardinalityToPos: { x: 290, y: 205 }
    },
    {
        id: 'klassensprecher',
        name: 'ist\nKlassenspr.*in',
        from: 'schueler',
        to: 'klasse',
        x: 362.5,  // Mittig zwischen Schüler und Klasse
        y: 50,     // Oben (kompakt)
        toOffsetX: 15,  // Rechts versetzt bei Klasse
        cardinalityFrom: '1',
        cardinalityTo: '1',
        cardinalityFromPos: { x: 450, y: 75 },
        cardinalityToPos: { x: 290, y: 75 }
    }
];

// Initialisierung
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    updateStepDisplay();
    updateButtons();
    updateProgressBar();
    drawERDiagram();
    updateTablesDisplay();
    updateRelationsDisplay();
}

function setupEventListeners() {
    document.getElementById('nextBtn').addEventListener('click', nextStep);
    document.getElementById('prevBtn').addEventListener('click', prevStep);
    document.getElementById('resetBtn').addEventListener('click', resetSimulation);
}

// Navigation
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateStepDisplay();
        updateButtons();
        updateProgressBar();
        drawERDiagram();
        updateTablesDisplay();
        updateRelationsDisplay();
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        updateStepDisplay();
        updateButtons();
        updateProgressBar();
        drawERDiagram();
        updateTablesDisplay();
        updateRelationsDisplay();
    }
}

function resetSimulation() {
    currentStep = 0;
    updateStepDisplay();
    updateButtons();
    updateProgressBar();
    drawERDiagram();
    updateTablesDisplay();
    updateRelationsDisplay();
}

// UI Updates
function updateStepDisplay() {
    document.getElementById('currentStep').textContent = currentStep;

    const step = steps[currentStep];
    document.getElementById('stepInstruction').innerHTML = step.instruction;
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = currentStep === 0;

    if (currentStep === 0) {
        nextBtn.textContent = 'Start';
        nextBtn.disabled = false;
    } else if (currentStep === totalSteps) {
        nextBtn.textContent = 'Fertig';
        nextBtn.disabled = true;
    } else {
        nextBtn.textContent = 'Weiter';
        nextBtn.disabled = false;
    }
}

function updateProgressBar() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

// ER-Diagramm Zeichnung (immer vollständig)
function drawERDiagram() {
    const step = steps[currentStep];
    const svg = document.getElementById('erDiagramSvg');

    // SVG leeren
    svg.innerHTML = '';

    // Beziehungen zuerst zeichnen (damit sie unter den Entitäten sind)
    relations.forEach(relation => {
        drawRelation(svg, relation, step);
    });

    // Entitäten zeichnen
    entities.forEach(entity => {
        drawEntity(svg, entity, step);
    });
}

function drawEntity(svg, entity, step) {
    const isHighlighted = step.highlightEntities && step.highlightEntities.includes(entity.id);
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.classList.add('fade-in');

    // Rechteck
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', entity.x - 60);
    rect.setAttribute('y', entity.y - 25);
    rect.setAttribute('width', 120);
    rect.setAttribute('height', 50);
    rect.setAttribute('class', isHighlighted ? 'er-entity highlight' : 'er-entity');

    // Text
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', entity.x);
    text.setAttribute('y', entity.y + 5);
    text.setAttribute('class', 'er-entity-text');
    text.textContent = entity.name;

    group.appendChild(rect);
    group.appendChild(text);

    // Attribute zeichnen (immer anzeigen)
    if (entity.attributes) {
        entity.attributes.forEach((attr) => {
            drawAttributeAtAngle(group, entity.x, entity.y, attr.name, attr.angle, attr.distance);
        });
    }

    svg.appendChild(group);
}

function drawAttributeAtAngle(group, entityX, entityY, attrName, angleDegrees, customDistance) {
    // Winkel in Radians umrechnen
    const angleRadians = (angleDegrees * Math.PI) / 180;

    // Abstand vom Zentrum der Entität (Standard: 80, oder benutzerdefiniert)
    const distance = customDistance || 80;

    // Position des Attributs
    const attrX = entityX + distance * Math.cos(angleRadians);
    const attrY = entityY + distance * Math.sin(angleRadians);

    // Verbindungspunkt am Rand der Entität (näher am Zentrum)
    const connectionDistance = Math.min(40, distance * 0.5);
    const connectionX = entityX + connectionDistance * Math.cos(angleRadians);
    const connectionY = entityY + connectionDistance * Math.sin(angleRadians);

    // Linie vom Attribut zur Entität
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', attrX);
    line.setAttribute('y1', attrY);
    line.setAttribute('x2', connectionX);
    line.setAttribute('y2', connectionY);
    line.setAttribute('class', 'er-line');

    // Ellipse für Attribut
    const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse.setAttribute('cx', attrX);
    ellipse.setAttribute('cy', attrY);
    ellipse.setAttribute('rx', 45);
    ellipse.setAttribute('ry', 18);
    ellipse.setAttribute('class', 'er-attribute');

    // Text
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', attrX);
    text.setAttribute('y', attrY + 4);
    text.setAttribute('class', 'er-attribute-text');
    text.textContent = attrName;

    group.appendChild(line);
    group.appendChild(ellipse);
    group.appendChild(text);
}

function drawRelation(svg, relation, step) {
    const fromEntity = entities.find(e => e.id === relation.from);
    const toEntity = entities.find(e => e.id === relation.to);
    const isHighlighted = step.highlightRelations && step.highlightRelations.includes(relation.id);

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.classList.add('fade-in');

    const diamondSize = 35;
    const entityHeight = 50;

    // Rauten-Verbindungspunkte (links und rechts)
    const diamondLeft = { x: relation.x - diamondSize, y: relation.y };
    const diamondRight = { x: relation.x + diamondSize, y: relation.y };

    // Verbindungspunkt an fromEntity (oben oder unten am Rechteck)
    let fromConnectionY;
    if (relation.y < fromEntity.y) {
        // Beziehung ist oben -> Verbindung am oberen Rand
        fromConnectionY = fromEntity.y - entityHeight / 2;
    } else {
        // Beziehung ist unten -> Verbindung am unteren Rand
        fromConnectionY = fromEntity.y + entityHeight / 2;
    }

    // Verbindungspunkt an toEntity (oben oder unten am Rechteck)
    let toConnectionY;
    if (relation.y < toEntity.y) {
        // Beziehung ist oben -> Verbindung am oberen Rand
        toConnectionY = toEntity.y - entityHeight / 2;
    } else {
        // Beziehung ist unten -> Verbindung am unteren Rand
        toConnectionY = toEntity.y + entityHeight / 2;
    }

    // X-Offset für toEntity (falls definiert)
    const toEntityX = toEntity.x + (relation.toOffsetX || 0);

    // Polyline: Entität -> vertikal -> Raute (links)
    const polyline1 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    const points1 = `${fromEntity.x},${fromConnectionY} ${fromEntity.x},${relation.y} ${diamondLeft.x},${diamondLeft.y}`;
    polyline1.setAttribute('points', points1);
    polyline1.setAttribute('class', 'er-line');
    group.appendChild(polyline1);

    // Polyline: Raute (rechts) -> vertikal -> Entität
    const polyline2 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    const points2 = `${diamondRight.x},${diamondRight.y} ${toEntityX},${relation.y} ${toEntityX},${toConnectionY}`;
    polyline2.setAttribute('points', points2);
    polyline2.setAttribute('class', 'er-line');
    group.appendChild(polyline2);

    // Raute für Beziehung
    const diamond = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    const points = `
        ${relation.x},${relation.y - diamondSize}
        ${relation.x + diamondSize},${relation.y}
        ${relation.x},${relation.y + diamondSize}
        ${relation.x - diamondSize},${relation.y}
    `;
    diamond.setAttribute('points', points);
    diamond.setAttribute('class', 'er-relation');
    if (isHighlighted) {
        diamond.setAttribute('fill', '#cce5ff');
        diamond.setAttribute('stroke-width', '3');
    }

    // Text für Beziehung
    const relationText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    relationText.setAttribute('x', relation.x);
    relationText.setAttribute('class', 'er-relation-text');

    // Mehrzeiligen Text behandeln
    if (relation.name.includes('\n')) {
        const lines = relation.name.split('\n');
        // Y-Position so setzen, dass der mehrzeilige Text zentriert ist
        relationText.setAttribute('y', relation.y - 5);
        lines.forEach((line, index) => {
            const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
            tspan.setAttribute('x', relation.x);
            tspan.setAttribute('dy', index === 0 ? '0em' : '1.2em');
            tspan.textContent = line;
            relationText.appendChild(tspan);
        });
    } else {
        relationText.setAttribute('y', relation.y + 4);
        relationText.textContent = relation.name;
    }

    group.appendChild(diamond);
    group.appendChild(relationText);

    // Kardinalitäten (immer anzeigen)
    const card1 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    card1.setAttribute('x', relation.cardinalityFromPos.x);
    card1.setAttribute('y', relation.cardinalityFromPos.y);
    card1.setAttribute('class', 'er-cardinality');
    card1.textContent = relation.cardinalityFrom;

    const card2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    card2.setAttribute('x', relation.cardinalityToPos.x);
    card2.setAttribute('y', relation.cardinalityToPos.y);
    card2.setAttribute('class', 'er-cardinality');
    card2.textContent = relation.cardinalityTo;

    group.appendChild(card1);
    group.appendChild(card2);

    // Attribute an Beziehung zeichnen (falls vorhanden)
    if (relation.attributes) {
        relation.attributes.forEach((attr) => {
            drawAttributeAtAngle(group, relation.x, relation.y, attr.name, attr.angle, attr.distance);
        });
    }

    svg.appendChild(group);
}

// Tabellen Anzeige (Grafisch)
function updateTablesDisplay() {
    const step = steps[currentStep];
    const container = document.getElementById('tablesContainer');

    // Container leeren
    container.innerHTML = '';

    if (step.relations.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">Das logische Modell wird hier schrittweise aufgebaut...</p>';
        // SVG auch leeren
        document.getElementById('relationshipLines').innerHTML = '';
        return;
    }

    // Tabellen anzeigen
    step.relations.forEach(relation => {
        const tableDiv = createTableElement(relation);
        container.appendChild(tableDiv);
    });

    // Verbindungslinien zeichnen (nach DOM-Rendering)
    drawRelationshipLines();
}

function createTableElement(relation) {
    const div = document.createElement('div');
    div.className = 'table-schema';
    if (relation.isNew) {
        div.classList.add('new');
    }

    // Tabellenname
    const nameDiv = document.createElement('div');
    nameDiv.className = 'table-name';
    nameDiv.textContent = relation.name;
    div.appendChild(nameDiv);

    // Attribute als Liste
    if (relation.attributes && relation.attributes.length > 0) {
        const ul = document.createElement('ul');
        ul.className = 'table-attributes';

        relation.attributes.forEach(attr => {
            const li = document.createElement('li');
            li.className = 'table-attribute';

            // Klassen für Primär- und Fremdschlüssel
            if (attr.isPrimary) {
                li.classList.add('primary');
            }
            if (attr.isForeign) {
                li.classList.add('foreign');
            }

            // Attributname (unterstrichen wenn Primärschlüssel)
            const nameSpan = document.createElement('span');
            nameSpan.textContent = attr.name;
            if (attr.isPrimary) {
                nameSpan.style.textDecoration = 'underline';
                nameSpan.style.fontWeight = 'bold';
            }
            li.appendChild(nameSpan);

            ul.appendChild(li);
        });

        div.appendChild(ul);
    }

    return div;
}

// Relationen Anzeige (Text-Notation)
function updateRelationsDisplay() {
    const step = steps[currentStep];
    const container = document.getElementById('relationsContainer');

    // Container leeren
    container.innerHTML = '';

    if (step.relations.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">Relationenschreibweise...</p>';
        return;
    }

    // Relationen anzeigen
    step.relations.forEach(relation => {
        const relationDiv = createRelationElement(relation);
        container.appendChild(relationDiv);
    });
}

function createRelationElement(relation) {
    const div = document.createElement('div');
    div.className = 'relation-item';
    if (relation.isNew) {
        div.classList.add('new');
    }

    // Relationname
    const nameSpan = document.createElement('span');
    nameSpan.className = 'relation-name';
    nameSpan.textContent = relation.name;

    // Attribute
    const attributesSpan = document.createElement('span');
    attributesSpan.className = 'relation-attributes';

    if (relation.attributes && relation.attributes.length > 0) {
        attributesSpan.textContent = '(';

        relation.attributes.forEach((attr, index) => {
            if (index > 0) {
                attributesSpan.appendChild(document.createTextNode(', '));
            }

            const attrSpan = document.createElement('span');

            // Primärschlüssel und Fremdschlüssel gleichzeitig
            if (attr.isPrimary && attr.isForeign) {
                attrSpan.className = 'primary-key foreign-key';
                attrSpan.textContent = '↑' + attr.name;
            }
            // Nur Primärschlüssel
            else if (attr.isPrimary) {
                attrSpan.className = 'primary-key';
                attrSpan.textContent = attr.name;
            }
            // Nur Fremdschlüssel
            else if (attr.isForeign) {
                attrSpan.className = 'foreign-key';
                attrSpan.textContent = '↑' + attr.name;
            }
            // Normale Attribute
            else {
                attrSpan.textContent = attr.name;
            }

            attributesSpan.appendChild(attrSpan);
        });

        attributesSpan.appendChild(document.createTextNode(')'));
    } else {
        attributesSpan.textContent = '()';
    }

    div.appendChild(nameSpan);
    div.appendChild(attributesSpan);

    return div;
}

// FK->PK Verbindungslinien mit Kardinalitäten zeichnen
function drawRelationshipLines() {
    const step = steps[currentStep];
    const svg = document.getElementById('relationshipLines');

    // SVG leeren
    svg.innerHTML = '';

    if (step.relations.length === 0) {
        return;
    }

    // Doppeltes requestAnimationFrame für sicheres Rendering
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            const wrapper = document.getElementById('tablesWrapper');
            const container = document.getElementById('tablesContainer');
            const tables = container.querySelectorAll('.table-schema');

            // Setze SVG Größe basierend auf Wrapper
            const wrapperRect = wrapper.getBoundingClientRect();
            svg.setAttribute('width', wrapperRect.width);
            svg.setAttribute('height', wrapperRect.height);
            svg.style.width = wrapperRect.width + 'px';
            svg.style.height = wrapperRect.height + 'px';

            // Durchsuche alle Relationen nach Fremdschlüsseln
            step.relations.forEach((relation, relationIndex) => {
                if (!relation.attributes) return;

                const sourceTable = tables[relationIndex];
                if (!sourceTable) return;

                relation.attributes.forEach((attr, attrIndex) => {
                    if (attr.isForeign && attr.references) {
                        // Finde referenzierte Tabelle (PK-Tabelle)
                        const pkRelationIndex = step.relations.findIndex(r => r.name === attr.references);
                        const pkTable = tables[pkRelationIndex];

                        if (!pkTable) return;

                        // FK ist in der aktuellen Tabelle
                        const fkAttrs = sourceTable.querySelectorAll('.table-attribute');
                        const fkAttrIndex = relation.attributes.indexOf(attr);
                        const fkElement = fkAttrs[fkAttrIndex];

                        // PK in der referenzierten Tabelle
                        const pkElement = pkTable.querySelector('.table-attribute.primary');

                        if (!fkElement || !pkElement) return;

                        // Berechne Positionen relativ zum Wrapper
                        const fkRect = fkElement.getBoundingClientRect();
                        const pkRect = pkElement.getBoundingClientRect();
                        const fkTableRect = sourceTable.getBoundingClientRect();
                        const pkTableRect = pkTable.getBoundingClientRect();
                        const wrapperOffset = wrapper.getBoundingClientRect();

                        // Bestimme Kardinalitäten (am PK-Ende und am FK-Ende)
                        const cardinalityInfo = getCardinalityInfo(relation.name, attr.name);

                        // Zeichne Linie vom PK zum FK (horizontal)
                        let x1, y1, x2, y2, points;
                        let pkLabelX, pkLabelY, fkLabelX, fkLabelY;

                        // Verbindung Lehrkraft (PK) -> Klasse (FK Klassenleitung), direkt
                        if (relation.name === 'Klasse' && attr.name === 'Klassenleitung') {
                            // Von rechter Seite von Lehrkraft zur linken Seite von Klasse
                            x1 = pkTableRect.right - wrapperOffset.left;
                            y1 = pkRect.top - wrapperOffset.top + pkRect.height / 2;
                            x2 = fkTableRect.left - wrapperOffset.left;
                            y2 = fkRect.top - wrapperOffset.top + fkRect.height / 2;

                            // Direkte Linie
                            points = `${x1},${y1} ${x2},${y2}`;

                            // Kardinalitäten unter der Linie (y-Offset nach unten)
                            pkLabelX = x1 + 15;
                            pkLabelY = y1 + 20;
                            fkLabelX = x2 - 15;
                            fkLabelY = y2 + 20;
                        }
                        // Verbindung Schueler (PK) -> Klasse (FK Klassensprecherin), direkt
                        else if (relation.name === 'Klasse' && attr.name === 'Klassensprecherin') {
                            x1 = pkTableRect.left - wrapperOffset.left;
                            y1 = pkRect.top - wrapperOffset.top + pkRect.height / 2;
                            x2 = fkTableRect.right - wrapperOffset.left;
                            y2 = fkRect.top - wrapperOffset.top + fkRect.height / 2;

                            // Direkte Linie
                            points = `${x1},${y1} ${x2},${y2}`;

                            // Kardinalitäten an den Enden
                            pkLabelX = x1 - 15;
                            pkLabelY = y1 - 5;
                            fkLabelX = x2 + 15;
                            fkLabelY = y2 - 5;
                        }
                        // Verbindung Klasse (PK) -> Schueler (FK KlasseID), direkt
                        else if (relation.name === 'Schueler' && attr.name === 'KlasseID') {
                            x1 = pkTableRect.right - wrapperOffset.left;
                            y1 = pkRect.top - wrapperOffset.top + pkRect.height / 2;
                            x2 = fkTableRect.left - wrapperOffset.left;
                            y2 = fkRect.top - wrapperOffset.top + fkRect.height / 2;

                            // Direkte Linie
                            points = `${x1},${y1} ${x2},${y2}`;

                            // Kardinalitäten an den Enden
                            pkLabelX = x1 + 15;
                            pkLabelY = y1 + 5;
                            fkLabelX = x2 - 15;
                            fkLabelY = y2 + 5;
                        }
                        // Verbindung von unterrichtet zu Lehrkraft/Klasse
                        else if (relation.name === 'unterrichtet') {
                            if (pkRect.left < fkRect.left) {
                                // PK ist links von FK
                                x1 = pkTableRect.right - wrapperOffset.left;
                                x2 = fkTableRect.left - wrapperOffset.left;
                            } else {
                                // PK ist rechts von FK
                                x1 = pkTableRect.left - wrapperOffset.left;
                                x2 = fkTableRect.right - wrapperOffset.left;
                            }
                            y1 = pkRect.top - wrapperOffset.top + pkRect.height / 2;
                            y2 = fkRect.top - wrapperOffset.top + fkRect.height / 2;
                            const midX = (x1 + x2) / 2;
                            points = `${x1},${y1} ${midX},${y1} ${midX},${y2} ${x2},${y2}`;

                            // Kardinalitäten
                            pkLabelX = x1 + (x1 < x2 ? 10 : -10);
                            pkLabelY = y1;
                            fkLabelX = x2 + (x1 < x2 ? -10 : 10);
                            fkLabelY = y2;
                        }
                        // Standardrouting
                        else {
                            if (pkRect.left < fkRect.left) {
                                x1 = pkTableRect.right - wrapperOffset.left;
                                x2 = fkTableRect.left - wrapperOffset.left;
                            } else {
                                x1 = pkTableRect.left - wrapperOffset.left;
                                x2 = fkTableRect.right - wrapperOffset.left;
                            }
                            y1 = pkRect.top - wrapperOffset.top + pkRect.height / 2;
                            y2 = fkRect.top - wrapperOffset.top + fkRect.height / 2;
                            const midX = (x1 + x2) / 2;
                            points = `${x1},${y1} ${midX},${y1} ${midX},${y2} ${x2},${y2}`;

                            pkLabelX = x1 + 10;
                            pkLabelY = y1;
                            fkLabelX = x2 - 10;
                            fkLabelY = y2;
                        }

                        const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
                        polyline.setAttribute('points', points);
                        polyline.setAttribute('stroke', '#ff8c00');
                        polyline.setAttribute('stroke-width', '2');
                        polyline.setAttribute('fill', 'none');
                        polyline.setAttribute('opacity', '1');

                        svg.appendChild(polyline);

                        if (cardinalityInfo) {
                            // Kardinalität beim PK
                            const pkCardText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                            pkCardText.setAttribute('x', pkLabelX);
                            pkCardText.setAttribute('y', pkLabelY);
                            pkCardText.setAttribute('fill', '#ff8c00');
                            pkCardText.setAttribute('font-size', '24px');
                            pkCardText.setAttribute('font-weight', 'bold');
                            pkCardText.setAttribute('text-anchor', 'middle');
                            pkCardText.textContent = cardinalityInfo.pkCard;

                            svg.appendChild(pkCardText);

                            // Kardinalität beim FK
                            const fkCardText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                            fkCardText.setAttribute('x', fkLabelX);
                            fkCardText.setAttribute('y', fkLabelY);
                            fkCardText.setAttribute('fill', '#ff8c00');
                            fkCardText.setAttribute('font-size', '24px');
                            fkCardText.setAttribute('font-weight', 'bold');
                            fkCardText.setAttribute('text-anchor', 'middle');
                            fkCardText.textContent = cardinalityInfo.fkCard;

                            svg.appendChild(fkCardText);
                        }
                    }
                });
            });
        });
    });
}

// Bestimme Kardinalitäten (am PK-Ende und FK-Ende)
function getCardinalityInfo(tableName, fkName) {
    // 1:n Beziehung "leitet" (Klassenleitung)
    // Lehrkraft (PK) -> Klasse (FK)
    if (tableName === 'Klasse' && fkName === 'Klassenleitung') {
        return { pkCard: '1', fkCard: 'n' };
    }
    // 1:1 Beziehung "ist Klassensprecher"
    // Schueler (PK) -> Klasse (FK)
    if (tableName === 'Klasse' && fkName === 'Klassensprecherin') {
        return { pkCard: '1', fkCard: '1' };
    }
    // n:1 Beziehung "besucht"
    // Klasse (PK) -> Schueler (FK)
    if (tableName === 'Schueler' && fkName === 'KlasseID') {
        return { pkCard: '1', fkCard: 'n' };
    }
    // n:n Beziehung "unterrichtet"
    if (tableName === 'unterrichtet') {
        if (fkName === 'LehrkraftID') {
            return { pkCard: '1', fkCard: 'n' };
        } else if (fkName === 'KlasseID') {
            return { pkCard: '1', fkCard: 'n' };
        }
    }
    return null;
}

// Initialer Zustand
drawERDiagram();
