FinderTreeEditor – Entwicklerdokumentation (README)
===================================================

1. Überblick

------------

Der **FinderTreeEditor** ist eine webbasierte Anwendung zur visuellen Erstellung, Pflege und Validierung von Entscheidungsbäumen für den Einsatz im Finder-Kontext der _configuratorware_.  
Ziel des Editors ist es, die bisherige manuelle und fehleranfällige Pflege von Entscheidungsbäumen über Drittsoftware zu ersetzen und eine integrierte, konsistente und wartbare Lösung bereitzustellen.

Der Editor ermöglicht:

* die grafische Modellierung von Entscheidungsbäumen,

* die Pflege von Knotentexten und Eigenschaften,

* den Import und Export von Entscheidungsbäumen im JSON-Format,

* eine validierte und strukturierte Bearbeitung der Baumlogik.

Die Anwendung richtet sich **nicht an Endkunden**, sondern an **interne Entwickler und Fachanwender**.



2. Funktionsumfang

------------------

### 2.1 Entscheidungsbaum-Modellierung

* Erstellung von Frage- und Antwortknoten

* Validierte Verknüpfung der Knotentypen

* Automatisches Löschen kompletter Teilbäume

* Bearbeitung von Knotentexten und Eigenschaften

### 2.2 JSON-Import und -Export

* Import von Finder-kompatiblen JSON-Dateien

* Export der aktuellen Baumstruktur in JSON

* Rekursive Traversierung der Baumstruktur

* Übernahme zusätzlicher Eigenschaften als Key-Value-Paare

### 2.3 Benutzerunterstützung

* Automatisches Layout der Knoten (Dagre)

* MiniMap und Zoom-Steuerung

* Visuelle Validierung und Benutzerhinweise



3. Architektur & zentrale Komponenten

-------------------------------------

### 3.1 TreeEditor

Zentrale Steuerungskomponente der Anwendung.  
Verantwortlich für:

* Verwaltung von Nodes und Edges

* Umsetzung der Kernlogik

* Validierungsregeln

* Koordination von Import/Export

* Anbindung von Auto-Layout und Collapse-Logik

### 3.2 BaseNode

Abstrakte Basiskomponente für alle Knotentypen.

* Einheitliche Struktur

* Gemeinsame UI-Logik

* Wiederverwendbare Interaktionen

### 3.3 QuestionNode / AnswerNode

Spezialisierte Knotentypen auf Basis von `BaseNode`.

* Darstellung von Fragen bzw. Antworten

* Auslösen von Benutzeraktionen (z. B. Kindknoten hinzufügen)

### 3.4 PropertiesModal

Modaler Dialog zur Pflege von Knoteneigenschaften.

* Key-Value-Paare

* Umsetzung mit Material UI

* Einheitliches Styling über ThemeProvider

### 3.5 JSON-Schnittstellen

* `jsonToReactFlow`: Aufbau von Nodes und Edges aus JSON

* `flowToJson`: Rekursiver Export der aktuellen Baumstruktur

* Unterstützung verschachtelter Baumstrukturen

### 3.6 Auto-Layout

* Automatische Anordnung der Knoten mit **Dagre**

* Verbesserung der Lesbarkeit komplexer Bäume

* Trennung von Layout-Logik und Fachlogik
4. Technologiestack

-------------------

### 4.1 Kerntechnologien

* **React** 19.2.0

* **TypeScript** ~5.9.3

* **Vite** 7.2.4

### 4.2 UI & Visualisierung

* **React Flow (@xyflow/react)** 12.9.3

* **Material UI (MUI)** 7.3.6

* **Emotion (styled / react)** 11.14.x

* **Dagre** 0.8.5

### 4.3 State & Utilities

* **Zustand** 5.0.9

* **UUID** 13.0.0

* **clsx** 2.1.1

### 4.4 Testing

* **Vitest** 4.0.15

* **Testing Library (React / DOM**



5. Installation & lokale Nutzung

--------------------------------

### Voraussetzungen

* Node.js (empfohlen: aktuelle LTS-Version)

* npm / pnpm / yarn (projektabhängig)

### Installation

`npm install`

### Entwicklungsmodus

`npm run dev`

### Build

`npm run build`

### Tests

`npm run test`



6. Integration in bestehende Systeme

------------------------------------

Der Editor wurde bewusst so entwickelt, dass:

* bestehende UI-Bibliotheken (MUI) verwendet werden,

* keine zusätzlichen Frameworks erforderlich sind,

* eine spätere Integration ohne größere technische Hürden möglich ist.

Konkrete Integrationsschritte sind projektspezifisch und müssen im Zielsystem definiert werden.



7. Tests & Qualitätssicherung

-----------------------------

* Unit-Tests für JSON-Import/-Export

* Komponententests für UI-Interaktionen

* Manuelle Funktionstests (Erstellen, Exportieren, Importieren von Testbäumen)

Bekannte Einschränkung:

* Performance-Probleme beim Import sehr großer JSON-Dateien (ca. 25.000 Knoten)
8. Bekannte Einschränkungen

---------------------------

* Eingeschränkte Performance bei sehr großen Entscheidungsbäumen

* Kein inkrementelles Rendering

* Keine Virtualisierung großer Node-Mengen

Diese Punkte stellen mögliche Ansatzpunkte für zukünftige Optimierungen dar.

* * *

9. Lizenzhinweise

-----------------

Alle verwendeten Kernbibliotheken stehen unter der **MIT License** und dürfen unter Einhaltung kostenfrei in kommerziellen Projekten eingesetzt werden:

* **React**

* **React Flow**

* **Dagre**

* **Material UI**

* * *

10. Zusammenfassung

-------------------

Der FinderTreeEditor stellt eine wartbare, modulare und benutzerfreundliche Lösung zur Pflege von Entscheidungsbäumen dar.  
Er ersetzt fehleranfällige Drittsoftware, verbessert die Datenqualität und bildet eine solide Grundlage für zukünftige Erweiterungen innerhalb der _configuratorware_.


