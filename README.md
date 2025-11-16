# AEuP11 Simulation ERD

Interactive learning tool for creating and understanding Entity Relationship Diagrams (ERD) and their transformation into logical relational models.

## Overview

This project provides two interactive simulations for database design education:

1. **ER Diagram Creation** - Step-by-step guide for building an ER diagram from a text description
2. **Logical Model Transformation** - Interactive demonstration of converting an ER diagram into a relational database schema

## Features

### ER Diagram Creation ([index.html](index.html))
- Interactive step-by-step tutorial for creating ER diagrams
- Real-world school management scenario (teachers, classes, students)
- Visual highlighting of entities, relationships, and cardinalities in the text
- Progress tracking with step-by-step guidance
- SVG-based diagram rendering
- Bootstrap-based responsive design

### Logical Model Transformation ([logisches_modell.html](logisches_modell.html))
- Converts ER diagrams into relational table schemas
- Visual representation of tables with primary and foreign keys
- Text notation for database relations
- Step-by-step transformation process
- Interactive controls for navigating through the conversion steps

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server installation required - runs entirely in the browser

### Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/AEuP11_Simulation_ERD.git
   ```

2. Navigate to the project directory:
   ```bash
   cd AEuP11_Simulation_ERD
   ```

3. Open the HTML files in your browser:
   - For ER Diagram creation: Open `index.html`
   - For Logical Model transformation: Open `logisches_modell.html`

## Project Structure

```
AEuP11_Simulation_ERD/
│
├── index.html                      # ER diagram creation interface
├── script.js                       # ER diagram logic
├── style.css                       # ER diagram styles
│
├── logisches_modell.html          # Logical model transformation interface
├── logisches_modell_script.js     # Logical model logic
├── logisches_modell_style.css     # Logical model styles
│
└── README.md                       # This file
```

## Usage

### Creating an ER Diagram
1. Open [index.html](index.html) in your browser
2. Read the information text describing the school management scenario
3. Click "Start" to begin the step-by-step process
4. Follow the instructions for each step
5. Watch as the ER diagram is built progressively
6. Use "Zurück" (Back) and navigation buttons to review steps

### Transforming to Logical Model
1. Open [logisches_modell.html](logisches_modell.html) in your browser
2. Review the ER diagram shown
3. Click "Start" to begin the transformation process
4. Follow the step-by-step conversion to relational tables
5. Observe both graphical and text notation formats

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- Bootstrap 5.3.0
- SVG for diagram rendering

## Educational Context

This project is designed for database design courses, specifically:
- Understanding ER modeling concepts
- Identifying entities, relationships, and cardinalities from text
- Converting conceptual ER diagrams to logical relational schemas
- Learning database normalization principles

## Key Concepts Covered

- **Entities**: Lehrkraft (Teacher), Klasse (Class), Schüler (Student)
- **Relationships**: unterrichtet (teaches), Klassenleitung (class leadership), besucht (attends), Klassensprecher (class representative)
- **Cardinalities**: 1:1, 1:n, n:m relationships
- **Attributes**: Primary keys, foreign keys
- **Relational Schema Notation**: Underlining for primary keys, arrows for foreign keys

## License

This project is part of the AEuP11 course materials.

## Contributing

This is an educational project. For suggestions or improvements, please contact the course instructors.

## Author

Created for AEuP11 Database Design course

---

## German Version / Deutsche Version

# AEuP11 Simulation ERD

Interaktives Lerntool zur Erstellung und zum Verständnis von Entity-Relationship-Diagrammen (ERD) und deren Transformation in logische relationale Modelle.

## Verwendung

### ER-Diagramm erstellen
1. Öffnen Sie [index.html](index.html) im Browser
2. Lesen Sie den Informationstext zum Schul-Szenario
3. Klicken Sie auf "Start", um den schrittweisen Prozess zu beginnen
4. Folgen Sie den Anweisungen für jeden Schritt
5. Beobachten Sie, wie das ER-Diagramm schrittweise aufgebaut wird

### Transformation zum logischen Modell
1. Öffnen Sie [logisches_modell.html](logisches_modell.html) im Browser
2. Betrachten Sie das angezeigte ER-Diagramm
3. Klicken Sie auf "Start", um den Transformationsprozess zu beginnen
4. Folgen Sie der schrittweisen Umwandlung in relationale Tabellen
5. Beobachten Sie sowohl die grafische als auch die Text-Notation
