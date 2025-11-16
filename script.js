// ====================================
// ER-Diagramm Lerneinheit - JavaScript
// ====================================

// Globale Variablen
let currentStep = 0;
const totalSteps = 6;

// Schritt-Definitionen
const steps = [
    {
        title: "Schritt 1: Entitätsmengen identifizieren",
        instruction: "Ermitteln Sie alle Entitätsmengen im Text. Diese werden unterstrichen und als Rechtecke im ER-Diagramm dargestellt. Entitätsmengen sind: Lehrkraft, Klasse und Schüler*in.",
        highlightEntities: true,
        highlightRelations: false,
        highlightCardinalities: false,
        drawEntities: true,
        drawRelations: false,
        drawCardinalities: false,
        drawEntityAttributes: false,
        drawRelationAttributes: false
    },
    {
        title: "Schritt 2: Beziehungen identifizieren",
        instruction: "Ermitteln Sie alle Beziehungen zwischen den Entitätsmengen. Diese werden in einer anderen Farbe unterstrichen, als Rauten dargestellt und mit den Entitätsmengen verbunden. Beziehungen sind: unterrichtet, Klassenleitung, besuchen und ist Klassensprecher*in.",
        highlightEntities: true,
        highlightRelations: true,
        highlightCardinalities: false,
        drawEntities: true,
        drawRelations: true,
        drawCardinalities: false,
        drawEntityAttributes: false,
        drawRelationAttributes: false
    },
    {
        title: "Schritt 3: Kardinalitäten aus dem Text ermitteln",
        instruction: "Ermitteln Sie die Kardinalitäten, die direkt aus dem Text herauslesbar sind (mehrere, eine, keine). Diese werden erneut unterstrichen und im Diagramm dargestellt.",
        highlightEntities: true,
        highlightRelations: true,
        highlightCardinalities: true,
        drawEntities: true,
        drawRelations: true,
        drawCardinalities: true,
        partialCardinalities: true,
        drawEntityAttributes: false,
        drawRelationAttributes: false
    },
    {
        title: "Schritt 4: Sinnvolle Kardinalitäten vergeben",
        instruction: "Vergeben Sie andere sinnvolle Kardinalitäten, die sich logisch aus dem Schulkontext ergeben. Vervollständigen Sie damit das ER-Diagramm.",
        highlightEntities: true,
        highlightRelations: true,
        highlightCardinalities: true,
        drawEntities: true,
        drawRelations: true,
        drawCardinalities: true,
        partialCardinalities: false,
        drawEntityAttributes: false,
        drawRelationAttributes: false
    },
    {
        title: "Schritt 5: Attribute zu Entitäten hinzufügen",
        instruction: "Im Text sind keine direkten Attribute herauslesbar. Das ER-Diagramm kann allerdings auch Attribute erhalten. Zum Beispiel Vorname und Nachname bei Lehrkraft, eine Bezeichnung bei der Klasse und Vor- und Nachname bei Schüler*in.",
        highlightEntities: true,
        highlightRelations: true,
        highlightCardinalities: true,
        drawEntities: true,
        drawRelations: true,
        drawCardinalities: true,
        partialCardinalities: false,
        drawEntityAttributes: true,
        drawRelationAttributes: false
    },
    {
        title: "Schritt 6: Attribute zu Beziehungen hinzufügen",
        instruction: "Bei n:m Beziehungen können sogar Beziehungen Attribute haben. So zum Beispiel das Attribut 'Fach' bei der Beziehung 'unterrichtet'.",
        highlightEntities: true,
        highlightRelations: true,
        highlightCardinalities: true,
        drawEntities: true,
        drawRelations: true,
        drawCardinalities: true,
        partialCardinalities: false,
        drawEntityAttributes: true,
        drawRelationAttributes: true
    }
];

// Entitäten und Beziehungen Definition
// Layout: Zeile 1 = Beziehungen oben, Zeile 2 = Entitäten (horizontal), Zeile 3 = Beziehungen unten
// Chen-Notation: nur 1, n, m (keine Min-Max Notation)
const entities = [
    { id: 'lehrkraft', name: 'Lehrkraft', x: 150, y: 200 },
    { id: 'klasse', name: 'Klasse', x: 400, y: 200 },
    { id: 'schueler', name: 'Schüler*in', x: 650, y: 200 }
];

// Attribut-Definitionen für Entitäten
// Attribute werden als Ovale dargestellt und mit der Entität verbunden
const entityAttributes = [
    // Lehrkraft Attribute (links außen mit größerem Abstand)
    { entityId: 'lehrkraft', name: 'Vorname', x: 15, y: 145, connectToCorner: 'top-left' },
    { entityId: 'lehrkraft', name: 'Nachname', x: 15, y: 255, connectToCorner: 'bottom-left' },
    // Klasse Attribute (weiter oben mit größerem Abstand)
    { entityId: 'klasse', name: 'Bezeichnung', x: 400, y: 50 },
    // Schüler Attribute (rechts außen mit größerem Abstand)
    { entityId: 'schueler', name: 'Vorname', x: 785, y: 145, connectToCorner: 'top-right' },
    { entityId: 'schueler', name: 'Nachname', x: 785, y: 255, connectToCorner: 'bottom-right' }
];

// Attribut-Definitionen für Beziehungen
// n:m Beziehungen können Attribute haben
const relationAttributes = [
    { relationId: 'unterrichtet', name: 'Fach', x: 275, y: 10, connectToCorner: true }
];

const relations = [
    // Zeile 1: Beziehungen über den Entitäten (gleiche Höhe)
    {
        id: 'unterrichtet',
        name: 'unterrichtet',
        from: 'lehrkraft',
        to: 'klasse',
        x: 275,
        y: 85,
        classeConnectionX: 370,  // Verbindungspunkt links an Klasse
        cardinalityFrom: { text: 'm', x: 180, y: 145, fromText: false },  // nicht im Text
        cardinalityTo: { text: 'n', x: 345, y: 145, fromText: true }      // "mehrere Klassen"
    },
    {
        id: 'klassensprecher',
        name: 'ist Klassen- sprecher*in von',
        from: 'schueler',
        to: 'klasse',
        x: 525,
        y: 85,
        classeConnectionX: 430,  // Verbindungspunkt rechts an Klasse
        cardinalityFrom: { text: '1', x: 620, y: 145, fromText: true },   // "der 1. Klassensprecher*in"
        cardinalityTo: { text: '1', x: 455, y: 145, fromText: true }      // "der Klasse"
    },
    // Zeile 3: Beziehungen unter den Entitäten (gleiche Höhe)
    {
        id: 'klassenleitung',
        name: 'leitet',
        from: 'lehrkraft',
        to: 'klasse',
        x: 275,
        y: 315,
        classeConnectionX: 370,  // Verbindungspunkt links an Klasse
        cardinalityFrom: { text: '1', x: 180, y: 255, fromText: false },  // nicht im Text (wird in Schritt 4 ergänzt)
        cardinalityTo: { text: 'n', x: 345, y: 255, fromText: true }      // "mehreren Klassen"
    },
    {
        id: 'besucht',
        name: 'besucht',
        from: 'schueler',
        to: 'klasse',
        x: 525,
        y: 315,
        classeConnectionX: 430,  // Verbindungspunkt rechts an Klasse
        cardinalityFrom: { text: 'n', x: 620, y: 255, fromText: true },   // "Mehrere Schüler*innen"
        cardinalityTo: { text: '1', x: 455, y: 255, fromText: false }     // nicht direkt im Text, wird in Schritt 4 ergänzt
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
}

function setupEventListeners() {
    document.getElementById('nextBtn').addEventListener('click', nextStep);
    document.getElementById('prevBtn').addEventListener('click', prevStep);
    document.getElementById('resetBtn').addEventListener('click', resetDiagram);
}

// Navigation
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateStepDisplay();
        updateButtons();
        updateProgressBar();
        updateTextHighlighting();
        drawDiagram();
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        updateStepDisplay();
        updateButtons();
        updateProgressBar();
        updateTextHighlighting();
        drawDiagram();
    }
}

function resetDiagram() {
    currentStep = 0;
    updateStepDisplay();
    updateButtons();
    updateProgressBar();
    clearTextHighlighting();
    clearDiagram();
}

// UI Updates
function updateStepDisplay() {
    document.getElementById('currentStep').textContent = currentStep;
    
    if (currentStep === 0) {
        document.getElementById('stepInstruction').innerHTML = 
            '<p>Klicken Sie auf "Start", um mit der Erstellung des ER-Diagramms zu beginnen.</p>';
    } else {
        const step = steps[currentStep - 1];
        document.getElementById('stepInstruction').innerHTML = 
            `<h5>${step.title}</h5><p>${step.instruction}</p>`;
    }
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

// Text Highlighting
function updateTextHighlighting() {
    clearTextHighlighting();

    if (currentStep === 0) return;

    const step = steps[currentStep - 1];

    if (step.highlightEntities) {
        document.querySelectorAll('.entity-highlight').forEach(el => {
            el.classList.add('active');
        });
    }

    if (step.highlightRelations) {
        document.querySelectorAll('.relation-highlight').forEach(el => {
            el.classList.add('active');
        });
    }

    if (step.highlightCardinalities) {
        document.querySelectorAll('.cardinality-highlight').forEach(el => {
            el.classList.add('active');
        });
    }
}

function clearTextHighlighting() {
    document.querySelectorAll('.entity-highlight, .relation-highlight, .cardinality-highlight').forEach(el => {
        el.classList.remove('active');
    });
}

// Diagramm Zeichnung
function drawDiagram() {
    if (currentStep === 0) {
        clearDiagram();
        return;
    }

    const step = steps[currentStep - 1];
    const svg = document.getElementById('diagramSvg');

    // SVG leeren
    svg.innerHTML = '';

    // Entitäten zeichnen
    if (step.drawEntities) {
        entities.forEach(entity => {
            drawEntity(svg, entity);
        });
    }

    // Beziehungen zeichnen
    if (step.drawRelations) {
        relations.forEach(relation => {
            drawRelation(svg, relation, step.drawCardinalities, step.partialCardinalities);
        });
    }

    // Entitäts-Attribute zeichnen
    if (step.drawEntityAttributes) {
        entityAttributes.forEach(attribute => {
            drawEntityAttribute(svg, attribute);
        });
    }

    // Beziehungs-Attribute zeichnen
    if (step.drawRelationAttributes) {
        relationAttributes.forEach(attribute => {
            drawRelationAttribute(svg, attribute);
        });
    }
}

function clearDiagram() {
    const svg = document.getElementById('diagramSvg');
    svg.innerHTML = '';
}

function drawEntity(svg, entity) {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.classList.add('fade-in');
    
    // Rechteck
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', entity.x - 80);
    rect.setAttribute('y', entity.y - 30);
    rect.setAttribute('width', 160);
    rect.setAttribute('height', 60);
    rect.setAttribute('class', 'er-entity');
    
    // Text
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', entity.x);
    text.setAttribute('y', entity.y + 5);
    text.setAttribute('class', 'er-entity-text');
    text.textContent = entity.name;
    
    group.appendChild(rect);
    group.appendChild(text);
    svg.appendChild(group);
}

// Hilfsfunktion: Berechnet den Verbindungspunkt am Rand einer Entität (oben oder unten)
function getEntityEdgePoint(entity, targetY) {
    const rectHeight = 60;

    // Ziel ist unter der Entität (Linie geht nach unten)
    if (targetY > entity.y) {
        return { x: entity.x, y: entity.y + rectHeight / 2 };
    }
    // Ziel ist über der Entität (Linie geht nach oben)
    else {
        return { x: entity.x, y: entity.y - rectHeight / 2 };
    }
}

// Hilfsfunktion: Gibt die Koordinaten einer bestimmten Ecke eines Rechtecks zurück
function getRectangleCorner(rectX, rectY, rectWidth, rectHeight, corner) {
    const halfWidth = rectWidth / 2;
    const halfHeight = rectHeight / 2;

    switch (corner) {
        case 'top-left':
            return { x: rectX - halfWidth, y: rectY - halfHeight };
        case 'top-right':
            return { x: rectX + halfWidth, y: rectY - halfHeight };
        case 'bottom-left':
            return { x: rectX - halfWidth, y: rectY + halfHeight };
        case 'bottom-right':
            return { x: rectX + halfWidth, y: rectY + halfHeight };
        default:
            return { x: rectX, y: rectY };
    }
}

// Hilfsfunktion: Berechnet den Schnittpunkt einer Linie mit einem Rechteck
function getRectangleIntersection(rectX, rectY, rectWidth, rectHeight, fromX, fromY) {
    const dx = rectX - fromX;
    const dy = rectY - fromY;

    // Berechne den Winkel der Linie
    const angle = Math.atan2(dy, dx);

    // Halbierte Dimensionen
    const halfWidth = rectWidth / 2;
    const halfHeight = rectHeight / 2;

    // Berechne Schnittpunkt basierend auf dem Winkel
    const absTanAngle = Math.abs(Math.tan(angle));

    if (absTanAngle <= halfHeight / halfWidth) {
        // Schneidet linke oder rechte Seite
        const x = rectX + (dx > 0 ? -halfWidth : halfWidth);
        const y = rectY - (x - rectX) * Math.tan(angle);
        return { x, y };
    } else {
        // Schneidet obere oder untere Seite
        const y = rectY + (dy > 0 ? -halfHeight : halfHeight);
        const x = rectX - (y - rectY) / Math.tan(angle);
        return { x, y };
    }
}

// Hilfsfunktion: Berechnet den Schnittpunkt einer Linie mit einer Raute
function getDiamondIntersection(diamondX, diamondY, diamondSize, fromX, fromY) {
    const dx = fromX - diamondX;
    const dy = fromY - diamondY;

    // Normalisiere die Richtung
    const length = Math.sqrt(dx * dx + dy * dy);
    if (length === 0) return { x: diamondX, y: diamondY };

    const normalizedDx = dx / length;
    const normalizedDy = dy / length;

    // Berechne Schnittpunkt mit der Raute
    // Eine Raute hat 4 Seiten, wir müssen prüfen welche Seite geschnitten wird
    const absDx = Math.abs(normalizedDx);
    const absDy = Math.abs(normalizedDy);

    // Skalierungsfaktor basierend auf der Richtung
    const scale = diamondSize / (absDx + absDy);

    return {
        x: diamondX + normalizedDx * scale,
        y: diamondY + normalizedDy * scale
    };
}

function drawRelation(svg, relation, drawCardinalities, partialCardinalities) {
    const fromEntity = entities.find(e => e.id === relation.from);
    const toEntity = entities.find(e => e.id === relation.to);

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.classList.add('fade-in');

    const diamondSize = 50;

    // Verbindungspunkte an Entitäten (oben oder unten)
    const fromEntityPoint = getEntityEdgePoint(fromEntity, relation.y);
    let toEntityPoint = getEntityEdgePoint(toEntity, relation.y);

    // Spezielle Behandlung für Klasse-Entität: nutze benutzerdefinierten x-Wert
    if (relation.classeConnectionX && toEntity.id === 'klasse') {
        toEntityPoint.x = relation.classeConnectionX;
    }

    // Rauten-Ecken: links und rechts
    const leftDiamondPoint = { x: relation.x - diamondSize, y: relation.y };
    const rightDiamondPoint = { x: relation.x + diamondSize, y: relation.y };

    // Entscheiden welche Entität links und welche rechts ist
    const fromIsLeft = fromEntity.x < toEntity.x;
    const fromDiamondPoint = fromIsLeft ? leftDiamondPoint : rightDiamondPoint;
    const toDiamondPoint = fromIsLeft ? rightDiamondPoint : leftDiamondPoint;

    // Polyline von erster Entität zur Raute (mit 90° Winkel)
    const polyline1 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    const points1 = `${fromEntityPoint.x},${fromEntityPoint.y} ${fromEntityPoint.x},${relation.y} ${fromDiamondPoint.x},${fromDiamondPoint.y}`;
    polyline1.setAttribute('points', points1);
    polyline1.setAttribute('class', 'er-line');

    // Polyline von Raute zur zweiten Entität (mit 90° Winkel)
    const polyline2 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    const points2 = `${toDiamondPoint.x},${toDiamondPoint.y} ${toEntityPoint.x},${relation.y} ${toEntityPoint.x},${toEntityPoint.y}`;
    polyline2.setAttribute('points', points2);
    polyline2.setAttribute('class', 'er-line');

    group.appendChild(polyline1);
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
    
    // Text für Beziehung (mehrzeilig wenn nötig)
    const relationText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    relationText.setAttribute('x', relation.x);
    relationText.setAttribute('y', relation.y + 5);
    relationText.setAttribute('class', 'er-relation-text');
    
    // Text umbrechen wenn zu lang
    const words = relation.name.split(' ');
    if (words.length > 2) {
        const tspan1 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        tspan1.setAttribute('x', relation.x);
        tspan1.setAttribute('dy', '-0.3em');
        tspan1.textContent = words.slice(0, 2).join(' ');
        
        const tspan2 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        tspan2.setAttribute('x', relation.x);
        tspan2.setAttribute('dy', '1.2em');
        tspan2.textContent = words.slice(2).join(' ');
        
        relationText.appendChild(tspan1);
        relationText.appendChild(tspan2);
    } else {
        relationText.textContent = relation.name;
    }
    
    group.appendChild(diamond);
    group.appendChild(relationText);
    
    // Kardinalitäten
    if (drawCardinalities) {
        if (partialCardinalities) {
            // In Schritt 3: nur Kardinalitäten die direkt aus dem Text ablesbar sind
            if (relation.cardinalityFrom.fromText) {
                addCardinality(group, relation.cardinalityFrom);
            }
            if (relation.cardinalityTo.fromText) {
                addCardinality(group, relation.cardinalityTo);
            }
        } else {
            // In Schritt 4: alle Kardinalitäten
            addCardinality(group, relation.cardinalityFrom);
            addCardinality(group, relation.cardinalityTo);
        }
    }
    
    svg.appendChild(group);
}

function addCardinality(group, cardinality) {
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', cardinality.x);
    text.setAttribute('y', cardinality.y);
    text.setAttribute('class', 'er-cardinality');
    text.textContent = cardinality.text;
    group.appendChild(text);
}

// Attribut für Entität zeichnen
function drawEntityAttribute(svg, attribute) {
    const entity = entities.find(e => e.id === attribute.entityId);
    if (!entity) return;

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.classList.add('fade-in');

    const rectWidth = 160;
    const rectHeight = 60;
    let entityEdgePoint;

    // Wenn connectToCorner gesetzt ist, verbinde mit der spezifischen Ecke
    if (attribute.connectToCorner) {
        entityEdgePoint = getRectangleCorner(
            entity.x,
            entity.y,
            rectWidth,
            rectHeight,
            attribute.connectToCorner
        );
    } else {
        // Berechne Schnittpunkt am Rand der Entität
        entityEdgePoint = getRectangleIntersection(
            entity.x,
            entity.y,
            rectWidth,
            rectHeight,
            attribute.x,
            attribute.y
        );
    }

    // Linie von Attribut zur Entität (endet am Rand oder Ecke)
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', attribute.x);
    line.setAttribute('y1', attribute.y);
    line.setAttribute('x2', entityEdgePoint.x);
    line.setAttribute('y2', entityEdgePoint.y);
    line.setAttribute('class', 'er-line');

    // Oval für Attribut
    const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse.setAttribute('cx', attribute.x);
    ellipse.setAttribute('cy', attribute.y);
    ellipse.setAttribute('rx', 50);
    ellipse.setAttribute('ry', 20);
    ellipse.setAttribute('class', 'er-attribute');

    // Text für Attribut
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', attribute.x);
    text.setAttribute('y', attribute.y + 5);
    text.setAttribute('class', 'er-attribute-text');
    text.textContent = attribute.name;

    group.appendChild(line);
    group.appendChild(ellipse);
    group.appendChild(text);
    svg.appendChild(group);
}

// Attribut für Beziehung zeichnen
function drawRelationAttribute(svg, attribute) {
    const relation = relations.find(r => r.id === attribute.relationId);
    if (!relation) return;

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.classList.add('fade-in');

    const diamondSize = 50;
    let relationEdgePoint;

    // Wenn connectToCorner true ist, verbinde direkt mit der Ecke
    if (attribute.connectToCorner) {
        // Bestimme welche Ecke basierend auf der Position des Attributs
        const dx = attribute.x - relation.x;
        const dy = attribute.y - relation.y;

        // Prüfe welche Ecke am nächsten ist
        if (Math.abs(dy) > Math.abs(dx)) {
            // Oben oder unten
            if (dy < 0) {
                // Obere Ecke
                relationEdgePoint = { x: relation.x, y: relation.y - diamondSize };
            } else {
                // Untere Ecke
                relationEdgePoint = { x: relation.x, y: relation.y + diamondSize };
            }
        } else {
            // Links oder rechts
            if (dx < 0) {
                // Linke Ecke
                relationEdgePoint = { x: relation.x - diamondSize, y: relation.y };
            } else {
                // Rechte Ecke
                relationEdgePoint = { x: relation.x + diamondSize, y: relation.y };
            }
        }
    } else {
        // Berechne Schnittpunkt am Rand der Raute
        relationEdgePoint = getDiamondIntersection(
            relation.x,
            relation.y,
            diamondSize,
            attribute.x,
            attribute.y
        );
    }

    // Linie von Attribut zur Beziehung (endet am Rand oder Ecke)
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', attribute.x);
    line.setAttribute('y1', attribute.y);
    line.setAttribute('x2', relationEdgePoint.x);
    line.setAttribute('y2', relationEdgePoint.y);
    line.setAttribute('class', 'er-line');

    // Oval für Attribut
    const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse.setAttribute('cx', attribute.x);
    ellipse.setAttribute('cy', attribute.y);
    ellipse.setAttribute('rx', 40);
    ellipse.setAttribute('ry', 18);
    ellipse.setAttribute('class', 'er-attribute');

    // Text für Attribut
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', attribute.x);
    text.setAttribute('y', attribute.y + 5);
    text.setAttribute('class', 'er-attribute-text');
    text.textContent = attribute.name;

    group.appendChild(line);
    group.appendChild(ellipse);
    group.appendChild(text);
    svg.appendChild(group);
}

// Initialer Zustand
clearDiagram();