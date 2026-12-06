# Philipp Siedhoff – Portfolio-Inhalte

Stand der Aufbereitung: 6. Dezember 2026.

Diese Datei ist die redaktionelle Grundlage für die Mappen und ihre Popup-Ansichten. Sie enthält ausformulierte Portfolio-Texte, zugehörige Fakten, Medienideen und noch fehlende Angaben. Die Texte beruhen auf den unten verlinkten Projektunterlagen sowie auf einer ergänzenden Prüfung der fünf verbundenen GitHub-Repositories. Die Repo-Prüfung umfasst Dokumentation, Projektstruktur und ausgewählte Implementierungen; die fremden Projekte wurden dabei nicht ausgeführt oder getestet. Historische Kennzahlen beschreiben den damaligen Stand, nicht automatisch den Stand von heute.

Die Website ist ein persönliches Archiv: Eine Mappe kann ein Produkt, eine technische Arbeit, eine Auszeichnung oder eine unternehmerische Erfahrung zeigen. AR-Physics ist dabei das gemeinsame Produkt hinter mehreren eigenständigen Geschichten.

## Kurzprofil

### Ein Satz

Ich entwickle interaktive Anwendungen und verbinde technische Umsetzung mit unternehmerischem Denken.

### Etwas ausführlicher

Ich bin Philipp Siedhoff. Mich interessiert, wie aus einer technischen Idee etwas wird, das Menschen tatsächlich benutzen können. Bei AR-Physics habe ich gemeinsam mit meinem Team eine App für interaktive Physikexperimente in Augmented Reality aufgebaut. Mein Schwerpunkt lag auf den AR-Experimenten und physikalischen Simulationen in Unity. Dazu kamen Marketing, Wettbewerbspitches und die Weiterentwicklung unserer Geschäftsidee.

**Grundlage:** Team- und Rollenbeschreibungen in [S1] und [S2]. Aktuelle Berufsbezeichnung, Studienstand und weitere Tätigkeiten sind noch zu ergänzen.

## Übersicht der Mappen

| Mappe | Titel am Register | Typ | Inhaltlicher Stand |
| --- | --- | --- | --- |
| 01 | AR-Physics | Produkt und Entwicklung | Produkt, Rolle und historische Ergebnisse beschrieben |
| 02 | AR-CAD | Industrielle 3D-Webanwendung | IBB-Repositories zugeordnet; Webeditor und Datenfluss im Code geprüft |
| 03 | STARTUP TEENS | Auszeichnung | Education-Kategoriesieg 2024 dokumentiert |
| 04 | Westfalen-Challenge | Auszeichnung | Finaleinzug und anschließender Sieg in den Unterlagen dokumentiert |
| 05 | DHDL | Pitch und Casting | Vorbereitung dokumentiert; weiterer Verlauf offen |
| 06 | Gründung | Unternehmerische Entwicklung | Produktstrategie und Förderung beschrieben; formale Details offen |
| 07 | Dieses Portfolio | Web und 3D-Interaktion | Im aktuellen Repository umgesetzt |
| 08 | Povi-Bot | Desktop-Anwendung und lokale Inferenz | Eigenständige technische Mappe empfohlen |
| 09 | Computer Vision | ML-Training und Live-Klassifikation | Eigenständige technische Mappe empfohlen |

Die Reihenfolge ist ein Vorschlag; die neun Einträge sind ein Inhaltskatalog, keine Vorgabe für neun sichtbare Register. Für die bestehenden sieben Mappen lassen sich die beiden Wettbewerbserfolge unter „Awards“ bündeln und die Gründungsgeschichte in AR-Physics integrieren. Dann bleiben AR-Physics, AR-CAD, Povi-Bot, Computer Vision, Awards, DHDL und dieses Portfolio als sieben klar unterscheidbare Mappen. Die derzeitigen Demo-Namen „Orbit“, „Experimente“, „Prototypen“, „Ideen“ und „Notizen“ sind keine belegten weiteren Projekte. Die Mappenbeschriftung in der Website wird durch diese Markdown-Datei noch nicht geändert.

---

## 01 / AR-Physics

**Typ:** Produkt, Augmented Reality, Education Technology  
**Titel im Popup:** Physik zum Ausprobieren.  
**Untertitel:** Interaktive Experimente, direkt im eigenen Raum.

### Kurztext

Mit AR-Physics bringen wir Physikexperimente auf das Smartphone und iPad. Lernende platzieren virtuelle Versuchsaufbauten im Raum, verändern Parameter und beobachten, wie sich das Experiment verhält. Im Team war ich für die Entwicklung der AR-Experimente und physikalischen Simulationen in Unity sowie für Marketing und Social Media zuständig.

### Die Ausgangslage

Viele physikalische Zusammenhänge lassen sich leichter verstehen, wenn man sie selbst untersucht. Im Unterricht sind Experimente jedoch an verfügbare Geräte, Räume und Unterrichtszeit gebunden. Aus dieser Erfahrung entstand unsere Idee, Versuche als interaktive AR-Anwendungen zugänglich zu machen.

### Unser Ansatz

AR-Physics verbindet räumlich platzierbare Experimente mit Aufgaben zur Wissensüberprüfung. Lernende können einen Versuchsaufbau aus verschiedenen Blickwinkeln betrachten, Einstellungen verändern und die Auswirkungen direkt nachvollziehen. In den Projektunterlagen wird unter anderem das Fadenstrahlrohr als Demonstration beschrieben: Spannung und Magnetfeld lassen sich verändern, um das Verhalten des Elektronenstrahls zu untersuchen.

### Was daraus entstanden ist

Eine im App Store veröffentlichte Anwendung mit ersten Nutzern, Erprobungen an Schulen und Erfolgen bei Gründungswettbewerben. Die Unterlagen nennen September 2023 als ersten App-Store-Release. Für die spätere Produktentwicklung sind weitere Kennzahlen vorhanden; ihre zeitliche Einordnung steht in der Faktentabelle.

### Ergänzung: Die Produktwebsite

Zum AR-Physics-Projekt gehört außerdem das Repository `New-Website-AR-Physics`. Es enthält eine mehrseitige React-Website mit Vite, Tailwind CSS, React Router und Übersetzungsanbindung über i18next. Eine 3D-iPad-Präsentation ist mit Three.js, React Three Fiber und Drei implementiert; hinzu kommen Produkt-, Themen-, Preis-, FAQ- und Kontaktansichten. Die Kontaktoberfläche sendet Anfragen an Formspree.

**Portfolio-Text:** Zur Präsentation von AR-Physics gehört eine eigene Produktwebsite. Sie verbindet Informationen zur Lernanwendung mit einer räumlichen iPad-Darstellung, verschiedenen Themenseiten und einer Kontaktmöglichkeit. Damit ergänzt sie die App um einen eigenständigen Zugang für Interessierte, Lernende und Lehrkräfte.

**Einordnung:** Als Unterprojekt von AR-Physics aufnehmen. Eine eigene Hauptmappe ist erst sinnvoll, wenn mein konkreter Anteil an Gestaltung, 3D-Integration oder Internationalisierung separat gezeigt werden soll. Die Website ist kein Beleg für die Implementierung der mobilen AR-Physics-App. Abhängigkeiten wie Firebase oder Resend in `package.json` allein belegen keinen produktiven Einsatz dieser Dienste. Der im Quellcode gefundene App-Store-Verweis kann als Kandidat dienen, wurde hier aber nicht auf aktuelle Erreichbarkeit geprüft.

**Quellcode-Belege:** [G3], insbesondere `src/App.jsx`, `src/main.jsx`, `src/components/ui/IpadCanvas.jsx`, `src/pages/ContactPage.jsx` und `package.json`.

### Historische Fakten

| Angabe | Dokumentierter Stand | Einordnung für das Portfolio |
| --- | --- | --- |
| App-Store-Veröffentlichung | September 2023, laut Ideenpaper von Juni 2024 | Historischer Produktmeilenstein |
| 1.500 Nutzer und 4,9 Sterne | Ideenpaper, Juni 2024 | Damalige Eigenangabe; keine aktuelle Kennzahl |
| Über 2.000 Nutzer und 4,9 Sterne | Überarbeitete Pitch-Unterlagen aus 2024 | Späterer Dokumentstand; genauer Messzeitpunkt offen |
| 24 von 25 befragten Schülern konnten sich die Nutzung im Unterricht vorstellen | Pitch-Unterlagen 2024 | Kleine Befragung zur Nutzungsabsicht, kein Nachweis eines Lernerfolgs |
| 5.000 Downloads | DHDL-Fragenkatalog, Dokumentstand März 2025 | Interne Eigenangabe; Downloads nicht mit aktiven Nutzern gleichsetzen |
| Elf Schulen im Pilotprojekt | Derselbe Fragenkatalog | Dort als laufendes Pilotprojekt beschrieben; noch keine zahlende Schule genannt |

**Technik:** Unity ist als tatsächlich eingesetztes Werkzeug dokumentiert. Weitere Frameworks und die genaue technische Architektur fehlen noch; C#, AR Foundation oder konkrete Backend-Technologien werden nicht allein aus Unity abgeleitet.

### Passende Medien

- Kurzes Screenrecording eines tatsächlich funktionsfähigen Experiments.
- AR-Aufnahme, in der Smartphone oder iPad und das räumliche Experiment sichtbar sind.
- Zwei Screenshots: Parameter verändern und Ergebnis beobachten.
- Kleine Skizze, die meinen Anteil an Simulation und AR-Interaktion erklärt.

### Noch ergänzen

- Mein konkreter Anteil an einzelnen Experimenten und technische Herausforderungen.
- Aktueller Produktstatus und tatsächlicher Entwicklungszeitraum meiner Mitarbeit.
- Aktuellen App-Store-Link prüfen. Im Website-Code ist `https://apps.apple.com/de/app/ar-physics/id6451423436` hinterlegt. Eigene Beiträge an Website und App getrennt beschreiben.
- Aktualisierte Kennzahlen mit Messdatum, falls sie prominent erscheinen sollen.

**Quellen:** [S1], [S2], [S3], [S4], [S5], [G3].

---

## 02 / AR-CAD

**Typ:** Industrielle 3D-Webanwendung, technisches Informationsmanagement und AR-Vorbereitung  
**Titel im Popup:** Technische Modelle werden nutzbares Wissen.  
**Untertitel:** CAD-Strukturen, Dokumentation und Arbeitsanleitungen in einer Oberfläche.

### Kurztext

AR-CAD verbindet aufbereitete technische 3D-Modelle mit den Informationen, die bei Montage, Service und Schulung benötigt werden. Im Webeditor werden Bauteile und Baugruppen strukturiert, mit Medien ergänzt und in Schritt-für-Schritt-Anleitungen eingebunden. Die Anwendung verbindet interaktive 3D-Darstellung mit rollenbasiertem Zugriff und einer Microsoft-365-Datenanbindung.

### Die Ausgangslage

Ein CAD-Modell beschreibt die Geometrie einer Anlage, beantwortet aber nicht automatisch, welches Dokument zu einem Bauteil gehört oder wie ein Arbeitsschritt ausgeführt werden soll. Die Projektunterlagen sehen deshalb vor, vorhandene Konstruktionen aus Autodesk Inventor für die praktische Informationsnutzung aufzubereiten. Baugruppen, Dokumente und Anleitungen sollen zusammen auffindbar sein.

### Die Lösung im vorhandenen Code

Die Webanwendung enthält eine Modellbibliothek und einen Editor mit Strukturbaum und 3D-Viewer. Datenmodelle bilden Baugruppen, Unterbaugruppen und Einzelteile ab. Funktionale Cluster verbinden mehrere Objekte zu fachlichen Gruppen. Dazu kommen Bilder, PDFs, Videos, Links und geordnete Anleitungsschritte, die auf Bauteile oder Cluster verweisen.

Die Anmeldung erfolgt über Microsoft Entra ID und Auth.js. Neben globalen Rollen gibt es modellbezogene Zugriffszuweisungen. SharePoint ist als Datei- und Metadatenspeicher angebunden; Microsoft-Graph-Aufrufe und Berechtigungsprüfungen liegen auf dem Server. Für die Entwicklung existiert eine lokale Speicheralternative.

### Technische Schwerpunkte

- **3D und Fachstruktur:** Modellobjekte, Medien, Cluster und Workflows werden getrennt modelliert und über Referenzen verbunden. Das ist mehr als ein reiner 3D-Viewer.
- **Modellimport:** Der geprüfte zentrale Import-Endpunkt akzeptiert `.gltf` einschließlich zugehöriger Assets. Die breite Liste möglicher Formate in Typen, README oder Pflichtenheft wird nicht pauschal als aktuell verfügbarer Import übernommen.
- **USDZ-Aufbereitung:** Beim glTF-Import ist eine serverseitige Konvertierung nach USDZ angebunden. Damit werden Assets für eine iOS-/AR-Nutzung vorbereitet. Die Konvertierung baut auf eingebundenem WebUsdFramework-Code auf und wird nicht als vollständig selbst entwickelter Konverter dargestellt.
- **Zugriffe:** Rollen unterscheiden Administration, Bearbeitung und Betrachtung. Die Modellberechtigung begrenzt zusätzlich, welche Inhalte ein Nutzer lesen oder bearbeiten darf.
- **Speicherabstraktion:** SharePoint-Anbindung und lokaler Entwicklungsspeicher ermöglichen unterschiedliche Betriebsumgebungen, ohne das fachliche Datenmodell im UI neu aufzubauen.

### Was der Stand belegt

Vorhanden ist eine Web-Codebasis für Modellverwaltung, Inhaltsbearbeitung, Zugriffssteuerung und die Aufbereitung von 3D-Assets. Der Stand ist damit als entwickelte Webanwendung beschreibbar. Ein produktiver Kundeneinsatz, eine Abnahme, konkrete Zeiteinsparungen oder eine fertig integrierte Tablet-App werden daraus nicht abgeleitet.

Das Pflichtenheft nennt Unity, AR Foundation und Android-Tablets für eine separate mobile AR-Komponente. In den verbundenen Repositories wurde dafür kein Unity-App-Quellcode gefunden. Diese Komponente bleibt deshalb Projektziel beziehungsweise offene Ergänzung. Auch ein nativer Import von Inventor-Dateien ist nicht belegt; die Webanwendung arbeitet mit aufbereiteten Austauschdaten.

### Mein Beitrag

Die Zuordnung der beiden IBB-Repositories zu meinem Projekt AR-CAD wurde von mir bestätigt. Welche Bereiche ich allein, gemeinsam im Team oder mit Unterstützung umgesetzt habe, ist noch zu ergänzen. Für den öffentlichen Text eignet sich bis dahin die Beschreibung des Systems; konkrete Aussagen wie „ich entwickelte die gesamte Plattform allein“ sind nicht belegt.

### Technik

Next.js App Router, React, TypeScript, Tailwind CSS, Three.js, Auth.js, Microsoft Entra ID, Microsoft Graph, SharePoint Online sowie glTF-/USDZ-Verarbeitung. glTF Transform, Draco und Meshoptimizer sind im Projekt eingebunden. Unity und AR Foundation gehören hier zur beschriebenen mobilen Zielarchitektur, nicht zum nachgewiesenen Web-Stack.

### Passende Medien

- Editoraufnahme: Bauteil im Strukturbaum auswählen und in der 3D-Ansicht wiederfinden.
- Ablauf mit drei Schritten: Modell importieren, Informationen zuordnen, Anleitung aufrufen.
- Screenshot eines Clusters und einer dazugehörigen Schrittfolge.
- Vereinfachte Architekturzeichnung: Webeditor → Server → Microsoft Graph → SharePoint.
- Tablet-Demo erst ergänzen, wenn der tatsächliche Stand der AR-App vorliegt.

### Repository-Zuordnung und Stand

- `MVP-Ibb-Webapp`: Früherer beziehungsweise paralleler IBB-Projektstand mit fachlicher Projektbeschreibung und Pflichtenheft. Der Default-Branch `main` lieferte bei der Prüfung eine leere Dateiliste. Ausgewertet wurde der vorhandene Branch `Better-Local-Backend`, Commit `b00d1f84b2dd6d37c113e8cffd4c8802dcddd726`.
- `WebEditor-IBB`: Paketname `webappibb`; als technische Grundlage dieser Beschreibung wurde `main` am Commit `b33e8c843b044e223129741dfcfe7ba55a278775` geprüft.
- Die ursprünglichen Kurznamen „MVP-IBB“ und „webappibb“ wurden diesen tatsächlich verbundenen Repositories zugeordnet. Die genaue zeitliche Beziehung der beiden Stände ist noch zu ergänzen.
- Die allgemeine Kursbeschreibung [S8] bleibt ein Kontextdokument und ist kein Nachweis meiner Projektarbeit.

### Noch ergänzen

Eigener Verantwortungsbereich, Projektzeitraum, Team und tatsächlicher Einsatzkontext. Außerdem den aktuellen Stand der mobilen Anwendung, sofern sie in einem weiteren Repository liegt. Kundenname, vertrauliche Modelle und Einsatzort sind für eine aussagekräftige technische Darstellung nicht erforderlich.

**Quellen:** [G1], [G2], [G6], [G7], [G8]. Das Pflichtenheft beschreibt Anforderungen; die Code-Belege beschreiben die ausgewählte Implementierung.

---

## 03 / STARTUP TEENS 2024

**Typ:** Auszeichnung und Unternehmertum  
**Titel im Popup:** Ausgezeichnet für eine Idee mit Anwendung.  
**Untertitel:** Gewinnerteam in der Kategorie Education.

### Kurztext

Mit AR-Physics gewannen wir 2024 die Kategorie Education der nationalen Businessplan-Challenge von STARTUP TEENS. Die Auszeichnung und das Preisgeld von 10.000 Euro waren ein wichtiger Meilenstein für die Weiterentwicklung unserer App.

### Die Geschichte dahinter

Bei STARTUP TEENS ging es darum, aus einer Produktidee ein nachvollziehbares Geschäftskonzept zu machen. Gemeinsam mit Felix Lachtrup und Jost Reelsen präsentierte ich AR-Physics als Lernanwendung für interaktive Physikexperimente. Im Finale in Berlin wurde unser Team in der Kategorie Education ausgezeichnet.

Für mein Portfolio zeigt diese Station, dass meine Arbeit über die technische Umsetzung hinausgeht: Ich arbeite im Team an einem Produkt und daran, dessen Nutzen verständlich zu vermitteln.

### Fakten für die Ansicht

- **Wettbewerb:** Nationale Businessplan-Challenge von STARTUP TEENS.
- **Jahr:** 2024.
- **Ergebnis:** Sieg in der Kategorie Education.
- **Preisgeld:** 10.000 Euro für das Team beziehungsweise Projekt.
- **Projekt:** AR-Physics.
- **Team:** Philipp Siedhoff, Felix Lachtrup und Jost Reelsen.
- **Ort laut Ergebnisbericht:** Axel-Springer-Hochhaus, Berlin.

### Passende Medien

Ein starkes Teamfoto von der Preisverleihung als Einstieg. Darunter die Auszeichnung mit Kategorie und Jahr sowie ein kurzer Ausschnitt aus dem Pitch oder ein Link zu einem öffentlichen Ergebnisbericht.

### Redaktionelle Hinweise

Die Kategorie ausdrücklich nennen: „Gewinner Education“ ist präziser als ein unqualifizierter Gesamtsieg. Die Unterlagen verwenden unterschiedliche Bezugsgrößen für die Zahl der Bewerbungen und Teilnehmenden. Diese Zahl bleibt deshalb aus dem Portfolio-Text heraus. Ein genaues Veranstaltungsdatum und ein öffentlicher Ergebnislink sind noch zu ergänzen.

**Quelle:** [S6].

---

## 04 / Westfalen-Challenge 2024

**Typ:** Auszeichnung und Pitch-Erfahrung  
**Titel im Popup:** Eine Produktidee vor der Jury vertreten.  
**Untertitel:** AR-Physics bei der Westfalen-Challenge.

### Kurztext

Mit AR-Physics gewannen wir im April 2024 die Westfalen-Challenge von STARTUP TEENS in Dortmund. Aus einer gemeinsamen Idee für interaktive Physikexperimente wurde ein Wettbewerbsbeitrag, mit dem wir eine Jury überzeugen konnten.

### Die Geschichte dahinter

Unser Projekt begann am Mauritius-Gymnasium in Büren. Die Einladung ins Finale gehörte zu den ersten dokumentierten Wettbewerbserfolgen des Teams. Die Pressemitteilung vom März 2024 führt AR-Physics als eines von fünf Finalprojekten auf; spätere Projektunterlagen berichten vom Sieg im April.

Die Station verbindet technische Produktarbeit mit der Fähigkeit, das zugrunde liegende Problem und den Nutzen der Lösung auf einer Bühne zu erklären.

### Fakten für die Ansicht

- **Jahr:** 2024.
- **Ergebnis:** Sieg laut späteren Pitch- und Ideenunterlagen.
- **Finaleinzug:** Durch die Pressemitteilung vom 24. März 2024 belegt.
- **Finaltermin laut damaliger Ankündigung:** 11. April 2024.
- **Finalort laut Ankündigung:** Deutsches Fußballmuseum, Dortmund.
- **Ausgezeichnetes Projekt:** AR-Physics als Teamleistung.

### Passende Medien

Bühnenfoto, Teamfoto und gegebenenfalls die Urkunde. Eine knappe Bildunterschrift mit Wettbewerb, Jahr und Team reicht aus.

### Noch ergänzen

Offiziellen Ergebnisbericht oder Urkunde verlinken; genaue Platzierung beziehungsweise Kategorie bestätigen. Die in der Ankündigung genannten 10.000 Euro sind die Gesamtpreisgelder des Wettbewerbs und dürfen nicht als persönlicher Gewinn oder Teamgewinn übernommen werden.

**Quellen:** [S1], [S2], [S7].

---

## 05 / DHDL – Pitch und Casting

**Typ:** Unternehmerische Erfahrung und Produktkommunikation  
**Titel im Popup:** Ein Produkt auf den Punkt bringen.  
**Untertitel:** AR-Physics im Kontext von „Die Höhle der Löwen“.

### Kurztext

Für den Castingprozess von „Die Höhle der Löwen“ bereiteten wir AR-Physics als Produktgeschichte und Demonstration auf. Aus technischen Funktionen wurde ein Pitch: Welches Problem lösen wir, wie funktioniert die Anwendung und warum ist sie für Lernende relevant?

### Die Geschichte dahinter

Die Vorbereitung verknüpfte eine verständliche Erzählung mit einer konkreten Produktdemo. Ein Pitch-Entwurf beschreibt das Fadenstrahlrohr-Experiment als Beispiel: Ein virtueller Versuchsaufbau wird im Raum platziert und über Spannung und Magnetfeld interaktiv verändert.

Die Unterlagen enthalten ein Videocasting-Skript, einen späteren Pitch-Entwurf und einen Fragenkatalog zu Produkt, Pilotprojekt und Geschäftsmodell. Sie zeigen, wie wir AR-Physics für einen anderen Präsentationskontext aufbereiteten. Welche Teile ich persönlich verantwortet habe, ist noch genauer zu ergänzen.

### Dokumentierte Grundlage

- Videocasting-Skript, Dokumentstand November 2024.
- Weiterer Pitch-Entwurf, zuletzt bearbeitet im Februar 2025.
- Fragenkatalog, Dokumentstand März 2025.
- Rollenbeschreibungen und konkrete Abläufe für eine Produktdemonstration.

### Passende Medien

Ein Standbild aus dem Castingvideo oder ein selbst erstellter Ausschnitt der Produktdemo. Alternativ ein kleines Storyboard mit Problem, Experiment und Produktnutzen.

### Was noch offen ist

- Wurde die Bewerbung eingereicht und das Video produziert?
- Gab es weitere Castingrunden oder eine Aufzeichnung im Studio?
- Wurde ein Beitrag ausgestrahlt? Falls ja: Datum, Folge und öffentlicher Link.
- Gab es ein Angebot oder einen tatsächlich abgeschlossenen Deal?
- Welche Teile von Skript, Demo und Auftritt habe ich selbst übernommen?

**Einordnung:** Die vorhandenen Unterlagen belegen die Vorbereitung. Sie belegen keinen TV-Auftritt, keine Ausstrahlung und keinen Deal. Eine im Pitch-Entwurf formulierte Kapitalforderung ist kein erhaltenes Investment und wird nicht als Erfolg dargestellt. Bis weitere Angaben vorliegen, lautet die Mappe „DHDL – Pitch und Casting“, nicht „Bekannt aus DHDL“.

**Quellen:** [S3], [S4], [S5].

---

## 06 / Gründung und Produktentwicklung

**Typ:** Unternehmertum, Produktstrategie und Förderung  
**Titel im Popup:** Vom Experiment zur Produktidee.  
**Untertitel:** Die unternehmerische Seite von AR-Physics.

### Kurztext

Bei AR-Physics arbeiteten wir nicht nur an einer App, sondern auch an der Frage, wie daraus ein tragfähiges Bildungsangebot werden kann. Dazu gehörten ein Geschäftskonzept, ein Freemium-Modell, Kontakte zu Schulen und die Vorbereitung von Förder- und Wettbewerbspitches.

### Die Geschichte dahinter

Ein funktionierendes Experiment ist ein Anfang. Für ein Produkt müssen auch Zielgruppe, Einsatzkontext und Geschäftsmodell zusammenpassen. Unsere Unterlagen beschreiben AR-Physics sowohl als Lernangebot für einzelne Schüler als auch als Werkzeug für Schulen. Produktentwicklung und die Erprobung im Unterricht sollten sich dabei gegenseitig beeinflussen.

Meine dokumentierten Aufgaben waren die AR-Entwicklung sowie Marketing und Social Media. Die Geschäftsentwicklung entstand gemeinsam im Team. Der Ergebnisbericht zu STARTUP TEENS nennt außerdem die Unterstützung durch ein Gründungsstipendium NRW.

### Belegbare Bausteine

- Ideenpaper mit Zielgruppe, Produktansatz und Geschäftsmodell.
- Konzipiertes Freemium- beziehungsweise Abonnementmodell.
- Erste Erprobungen und später dokumentiertes Pilotprojekt mit Schulen.
- Wettbewerbs- und Förderpitches.
- Im Ergebnisbericht genannte Unterstützung durch ein Gründungsstipendium NRW.

### Noch ergänzen

Förderprogramm in seiner offiziellen Schreibweise, Förderzeitraum und persönliche Rolle bestätigen. Die Unterlagen enthalten unterschiedliche geplante Rechtsformen, darunter GbR und UG. Die tatsächliche Rechtsform und ein Gründungsdatum sind damit nicht geklärt und gehören vorerst nicht in den öffentlichen Text.

Ein Pilotprojekt mit 250 Schulen war 2024 ein Plan. Der Fragenkatalog von März 2025 nennt elf teilnehmende Schulen. Diese Angaben dürfen nicht zu „an 250 Schulen eingesetzt“ zusammengezogen werden. Umsatzprognosen und interne Finanzangaben werden nicht als erzielte Ergebnisse verwendet.

### Passende Medien

Eine kurze tatsächliche Produkt-Timeline, ausgewählte Ausschnitte aus dem Pitchdeck und ein Teamfoto. Details zu Förderbescheiden, Verträgen und persönlichen Finanzen werden für eine öffentliche Ansicht nicht benötigt.

**Quellen:** [S1], [S4], [S6].

---

## 07 / Dieses Portfolio

**Typ:** Webentwicklung und interaktive 3D-Gestaltung  
**Titel im Popup:** Ein Archiv, das sich öffnen lässt.  
**Untertitel:** Ein räumlicher Zugang zu Projekten und Erfahrungen.

### Kurztext

Mein Portfolio übersetzt eine klassische Archivschublade in eine interaktive Website. Besucher öffnen Papiermappen in einem dreidimensionalen Holzregal und entdecken darin Projekte, Auszeichnungen und Erfahrungen. Das Objekt ist der Einstieg; die Inhalte erhalten in einer ruhigen Popup-Ansicht Platz.

### Die Idee

Statt einer langen Liste von Projektkarten sollte die Website ein einziges, greifbares Objekt zeigen. Die Referenz war ein hölzerner Karteikasten mit herausgezogener Schublade. Daraus entstand eine reduzierte Szene mit Holzregal, Führungsschienen, nummerierten Mappen und einem separaten Lebenslauf-Blatt.

### Umsetzung im Repository

Die Website nutzt Next.js, React und TypeScript. Das Archiv ist als echte Three.js-Szene aufgebaut. Holz- und Papiertexturen werden lokal erzeugt. Die Schublade fährt beim Einstieg aus dem Regal; Mappen lassen sich auswählen und herausziehen. Projektinhalte werden über eine wiederverwendbare Popup-Komponente angezeigt. Die Steuerung berücksichtigt Tastaturbedienung und reduzierte Bewegung.

### Technische Schwerpunkte

- Aufteilung in Szenensteuerung, Geometrien, Materialien und gemeinsame Abmessungen.
- Raycasting am 3D-Objekt und projizierte HTML-Steuerelemente für die Mappen.
- Rendering bei Interaktionen und Animationen statt einer permanenten Animationsschleife.
- Freigabe von Geometrien, Materialien und Texturen beim Abbau der Szene.
- Modale Projektansicht mit Fokusführung und separaten Inhaltskomponenten.

### Einordnung meiner Rolle

Konzept und gestalterische Richtung wurden in diesem Projekt von mir vorgegeben und iterativ präzisiert. Die Implementierung entstand mit KI-Unterstützung durch Codex. Für die spätere öffentliche Darstellung sollten eigene technische Beiträge und Weiterentwicklungen konkret benannt werden; der aktuelle Code wird nicht pauschal als vollständig eigenständig entwickelt beschrieben.

### Passende Medien

Kurze Bildschirmaufnahme vom Ausfahren der Schublade bis zum Öffnen einer Mappe. Ergänzend ein Screenshot des Regals und ein Bild der Inhaltsansicht.

**Quellen:** `PORTFOLIO_DESIGN_VISION.md`, `README.md`, `lib/archive/`, `components/project-archive.tsx` und `components/ui/popup-site.tsx` im aktuellen Repository.

---

## 08 / Povi-Bot

**Typ:** Desktop-Anwendung, Animation und lokale Computer Vision  
**Titel im Popup:** Ein kleiner Begleiter auf dem Desktop.  
**Untertitel:** Native Fenstersteuerung trifft Animation und lokale Inferenz.

### Kurztext

Povi-Bot ist ein transparenter Desktop-Begleiter mit Sprite-Animationen und nativer Fensterinteraktion. Die Anwendung verbindet eine TypeScript-Oberfläche mit einem Rust-Backend über Tauri. Eine ergänzende Vision-Pipeline verarbeitet Kamerabilder lokal und bindet ein ONNX-Modell zur Bildklassifikation ein.

### Die technische Idee

Das Projekt verbindet mehrere Ebenen: Ein animierter Charakter muss auf dem Desktop sichtbar sein, sein Fenster muss sich passend bedienen lassen, und Kameradaten müssen kontrolliert zwischen Oberfläche und nativer Verarbeitung ausgetauscht werden. Animationszustände und Blickrichtungen sind im TypeScript-Code beschrieben. Die Blickrichtung wird aus der Mausposition relativ zum Fensterzentrum abgeleitet.

### Was im Code vorhanden ist

- Transparente Desktop-Oberfläche mit Sprite-Sheet-Animation und nativer Fensterbedienung.
- Deklarative Animationssequenzen und eine richtungsabhängige Auswahl von Sprite-Frames.
- Lokale Frame-Verarbeitung über Tauri-Commands zwischen TypeScript und Rust.
- Laden eines gebündelten `PoviNet.onnx` samt Klassennamen beim nativen App-Start.
- ONNX-Inferenz mit `ort`, RGB-Vorverarbeitung und Mittelung der Vorhersagen über fünf Frames.
- Eine getrennte, einfache Vordergrunderkennung über Bilddifferenzen.
- Testdateien für Animation, Bewegung, räumlichen Zustand und Vision-Verträge; außerdem Rust-Tests im Backend.

### Die interessante technische Entscheidung

Die Oberfläche und die Inferenzschicht haben unterschiedliche Aufgaben. TypeScript kümmert sich um Darstellung, Interaktion und die Übergabe der Kamerabilder; Rust hält Modell und Verarbeitungszustand. So lässt sich eine native Inferenz integrieren, ohne eine komplette Python-Umgebung als Bestandteil der Desktop-App vorauszusetzen.

### Ergebnis und Einordnung

Ein Desktop-Pet-Projekt mit implementierter ONNX-Anbindung und lokaler Vision-Verarbeitung. Die ältere README und das Architekturdokument beschreiben noch einen Prototyp ohne geladene ML-Gewichte. Der geprüfte aktuelle Code geht darüber hinaus: `main.rs` initialisiert `VisionBackend::with_onnx_action_model`, und `vision.rs` führt die Modellinferenz aus.

Trotz des Namens `TemporalActionRecognizer` klassifiziert die ONNX-Implementierung vollständige Einzelbilder und glättet die Ergebnisse zeitlich. Das belegt keine semantische Video-Aktionserkennung mit trainiertem Zeitmodell. Auch die Vordergrunderkennung ist noch ein Bilddifferenz-Prototyp. Erkennungsqualität, Plattformstabilität und die Zuverlässigkeit des Pakets wurden bei dieser Portfolio-Prüfung nicht gemessen.

### Technik und Medien

**Technik:** Tauri 2, TypeScript, Rust, Vite, ONNX Runtime über `ort`, Vitest und Cargo-Teststrukturen.

**Medien:** Kurze Aufnahme des Desktop-Pets mit Mausinteraktion; ergänzend ein Screenshot des lokalen Vision-Debug-Fensters und eine einfache Skizze des Datenflusses. Eine Kamerademo sollte anhand nachvollziehbarer Beispiele zeigen, was das Modell tatsächlich unterscheidet.

### Noch ergänzen

Persönlicher Anteil, Projektanlass und Zeitraum; Herkunft und Trainingsaufgabe des PoviNet-Modells; erprobte Betriebssysteme und ein reproduzierbares Demo-Szenario. Aus der Namensähnlichkeit zu `ProkrastCNN` wird keine bereits nachgewiesene direkte Integration mit dem nächsten Projekt abgeleitet.

**Quellen:** [G4], [G9]. **Portfolio-Empfehlung:** eigene Mappe, weil native App-Entwicklung, Animation und lokale Inferenz einen anderen Schwerpunkt als AR-CAD zeigen.

---

## 09 / Computer Vision – Vom Kamerabild zum Modell

**Repository:** `NeuroInspiredcomputing`  
**Typ:** Machine Learning, Computer Vision und experimentelle Softwareentwicklung  
**Titel im Popup:** Aufnehmen. Trainieren. Live ausprobieren.  
**Untertitel:** Eine Pipeline für eigene Bildklassifikationsmodelle.

### Kurztext

Das Projekt verbindet die Aufnahme eigener Trainingsbilder mit Modelltraining, ONNX-Export und Live-Klassifikation. Eine Kameraoberfläche erfasst Daten, PyTorch trainiert ein passendes CNN, und ONNX Runtime führt das exportierte Modell anschließend auf neuen Kamerabildern aus. Ergänzend werden Bewegung und Vordergrundbereiche über OpenCV analysiert.

### Der Ansatz

Im Mittelpunkt steht der vollständige Weg durch eine ML-Anwendung: Welche Bilder werden aufgenommen, wie entstehen Klassen und Datensplits, welches Modell wird trainiert und wie wird es später eingesetzt? Der Code trennt Aufnahme, Datenverarbeitung, Training, Export und Live-Anwendung in eigene Module.

### Technische Schwerpunkte

- Aufnahme von RGB-Bildern und binären Bewegungsmasken mit einer Tkinter-Oberfläche und OpenCV.
- Klassenstruktur aus Dataset-Verzeichnissen und reproduzierbare Aufteilung in Trainings- und Validierungsdaten.
- Auswahl zwischen einem kleinen Projekt-CNN, AlexNet und GoogLeNet mit an die Daten angepasster Klassenzahl.
- Training mit AdamW, Lernratenanpassung, Early Stopping und Speicherung des besten Checkpoints nach Validierungsverlust.
- Export von Modell und Klassenreihenfolge nach ONNX; anschließende Live-Inferenz über ONNX Runtime.
- Farnebäck Optical Flow, Gruppierung bewegter Pixel und persistente Tracking-IDs als zusätzliche Bildverarbeitung.
- Trainingsprotokolle und Visualisierungen; Testcode für Datenaufbereitung und Teile der Pipeline.

### Was daran im Portfolio interessant ist

Der Schwerpunkt liegt auf dem Zusammenspiel von Datenerfassung, Vorverarbeitung, Modell und Anwendung. Ein trainiertes Modell allein reicht dafür nicht: Eingabegröße, Farbkanäle, Normalisierung und Klassenreihenfolge müssen auch bei der Live-Verwendung zusammenpassen. Das Projekt macht diese Übergänge im Code nachvollziehbar.

### Ergebnis und Grenzen

Im Repository sind die komplette Pipeline, Modellartefakte und Trainingsprotokolle vorhanden. Die hier beschriebene Implementierung ist durch Dokumentation und ausgewählte Quellcodedateien belegt; sie wurde für diese Einordnung nicht neu trainiert oder live getestet.

Es wird keine allgemeine Erkennungsgenauigkeit behauptet. Dafür fehlen eine dokumentierte unabhängige Testmenge und eine belastbare Auswertung. Die neu trainierbaren Architekturen werden laut Dokumentation ohne vortrainierte ImageNet-Gewichte initialisiert. Die Live-Pipeline reicht aktuell RGB-Eingaben an alle geladenen Modelle weiter; ein reines Bewegungsmasken-Modell benötigt noch eine eigene Eingabezuordnung. Eine Glättung von Einzelbildklassifikationen ist außerdem nicht automatisch eine trainierte Aktionserkennung.

### Technik und Medien

**Technik:** Python, PyTorch, Torchvision, OpenCV, NumPy, ONNX, ONNX Runtime, Tkinter und Matplotlib.

**Medien:** Kleine Galerie mit Originalbild, Bewegungsmaske und Tracking-Anzeige; anschließend ein nachvollziehbarer Trainingsverlauf und ein kurzer Clip der Live-Klassifikation. Architekturabbildungen für das Projekt-CNN, AlexNet und GoogLeNet liegen im Repository unter `architecture_images/`.

### Noch ergänzen

Eigene Aufgaben und Projektkontext, Datensatzumfang, tatsächlich erlernte Klassen, unabhängige Evaluation und das Verhältnis zu Povi-Bot. Beide Projekte können gemeinsam eine Geschichte von Python-Modellentwicklung bis zur nativen Anwendung erzählen; die tatsächliche Modellübernahme muss dafür noch konkret belegt werden.

**Quellen:** [G5], [G10]. **Portfolio-Empfehlung:** eigene Mappe, wenn ML- und Computer-Vision-Kompetenz sichtbar werden soll. Bei sehr knapper Auswahl kann sie zusammen mit Povi-Bot als technische Vertiefung erscheinen.

---

## Einordnung der GitHub-Repositories

| Repository | Zuordnung | Empfehlung |
| --- | --- | --- |
| `MVP-Ibb-Webapp` | AR-CAD, fachlicher Kontext und zusätzlicher Implementierungsstand | Mit dem Webeditor als ein Projekt erzählen, nicht doppelt zählen |
| `WebEditor-IBB` | AR-CAD, Webeditor und Backend | Zentrale technische Fallstudie |
| `New-Website-AR-Physics` | AR-Physics, Produktwebsite | Als Unterprojekt und zusätzliche Web-Kompetenz zeigen |
| `Povi-Bot` | Desktop-Begleiter und lokale Inferenz | Eigenständige Fallstudie |
| `NeuroInspiredcomputing` | ML- und Computer-Vision-Pipeline | Eigenständige Fallstudie oder technische Vertiefung zu Povi-Bot |

Die Auswahl basiert auf den aktuell fünf zugänglichen Repositories. Weitere nicht freigegebene Projekte sind damit nicht beurteilt. Die Repository-Zuordnung ersetzt keine genaue persönliche Rollenbeschreibung: Besitz eines Repositories oder ein Commit allein belegt nicht die alleinige Urheberschaft aller Bestandteile. Drittbibliotheken, übernommener Code, Teamarbeit und KI-Unterstützung werden bei der späteren Rollenbeschreibung berücksichtigt.

---

## Weitere Projekte und Auszeichnungen ergänzen

Über die oben eingeordneten Repositories hinaus erwähnen die vorliegenden Unterlagen weitere Informatikwettbewerbe und gemeinsame frühere Projekte, nennen jedoch keine konkreten Titel, Platzierungen oder eigenständigen Ergebnisse. Diese Datei ist deshalb keine bestätigte vollständige Liste aller bisherigen Arbeiten.

Für eine weitere Mappe reichen als Ausgangspunkt:

```md
### Titel
- Typ: Produkt / Software / Hardware / Award / Wettbewerb / Forschung / Erfahrung
- Zeitraum:
- Kontext und Team:
- Mein eigener Beitrag:
- Ausgangsproblem oder Anlass:
- Was ich konkret gemacht habe:
- Ergebnis oder genaue Auszeichnung:
- Nachweis oder Link:
- Verfügbare Bilder oder Videos:
```

Für eine Auszeichnung stehen Wettbewerb, Jahr, Kategorie, Platzierung und Teambezug im Mittelpunkt. Für eine Erfahrung wie einen Pitch stehen Anlass, eigener Beitrag und tatsächlicher Verlauf im Mittelpunkt. Ein Tech-Stack ist nur dort sinnvoll, wo er die Arbeit erklärt.

## Quellen und zeitliche Einordnung

Die Drive-Links und die privaten GitHub-Repositories dienen als interne redaktionelle Belege. Sie sind keine automatisch öffentlichen Links für die spätere Website. Die vollständigen Ursprungsdokumente werden nicht in das Repository kopiert.

- **[S1] [Ideenpaper](https://docs.google.com/document/d/1i3OIUQBaKZ-QYsywPml9ZLP_zN1dwgq-FDFK9NrT0L0/edit):** Dokumentstand Juni 2024. Produkt, Teamrollen, Unity, Veröffentlichung und damalige Planungen.
- **[S2] [Finale Pitch](https://docs.google.com/document/d/1u7KDA1-OBDJIfh4UJBquHvfygYTWx-opyW8F7OcEgPs/edit):** Überarbeitet bis November 2024. Produktdemonstration, Rollen, Nutzerangaben und Westfalen-Challenge. Enthält relative Zeitangaben und Planungen, die nicht als aktueller Status gelesen werden dürfen.
- **[S3] [DHDL Videocasting](https://docs.google.com/document/d/155KEJvSwdw7RwjQp0ILrEGETo3vPYYudD76uOYreFJw/edit):** Dokumentstand November 2024. Casting- und Pitch-Vorbereitung; keine Bestätigung einer Ausstrahlung.
- **[S4] [Fragenkatalog](https://docs.google.com/document/d/1btJmsaC-gzSygkrd5TIGZXIS4xwkWKPpjX0WI71FVvQ/edit):** Dokumentstand März 2025. Interne Angaben zu Downloads und Pilotprojekt; kein unabhängig geprüfter Kennzahlenbericht.
- **[S5] [Pitch draft](https://docs.google.com/document/d/11JHzp--ugpvMX9OQJGLwJoSoARJ8PQdOOTFGEDKt3O0/edit):** Überarbeitet bis Februar 2025. Storyboard und Fadenstrahlrohr-Demo im DHDL-Kontext; nicht mit einem realisierten Investment verwechseln.
- **[S6] [Nationale Businessplan Challenge Startup Teens 2024 in Berlin](https://docs.google.com/document/d/1YVRG3ZRxjIIrGAKJefuY7Q3eQDk4b_7ONCuEnvHmiiY/edit):** Dokumentstand Juli 2024. Bericht über den Education-Kategoriesieg, Preisgeld und genannte Förderung; umfasst mehrere Textfassungen.
- **[S7] [Pressemitteilung zur Westfalen-Challenge](https://docs.google.com/document/d/1ezSLuj8mvh0SbbYyjYYGse6w19NstP0olKUu31G4C1Q/edit):** 24. März 2024. Belegt Finaleinzug und angekündigte Finaldaten, noch nicht den späteren Sieg.
- **[S8] [Software Lab English Description](https://docs.google.com/document/d/1AG79UCRqbVpUYP2d_pdvucS7dWFeLyAcYlUZV6WQGT0/edit):** Kursbeschreibung zu 3D-Content und Visualisierung. Kein Beleg für Philipps Teilnahme oder eine persönliche AR-CAD-Projektleistung.

`public/cv.pdf` ist beim Erstellen dieser Datei ausdrücklich als Lebenslauf-Platzhalter gekennzeichnet und wurde nicht als biografische Quelle verwendet.

[S1]: https://docs.google.com/document/d/1i3OIUQBaKZ-QYsywPml9ZLP_zN1dwgq-FDFK9NrT0L0/edit "Ideenpaper"
[S2]: https://docs.google.com/document/d/1u7KDA1-OBDJIfh4UJBquHvfygYTWx-opyW8F7OcEgPs/edit "Finale Pitch"
[S3]: https://docs.google.com/document/d/155KEJvSwdw7RwjQp0ILrEGETo3vPYYudD76uOYreFJw/edit "DHDL Videocasting"
[S4]: https://docs.google.com/document/d/1btJmsaC-gzSygkrd5TIGZXIS4xwkWKPpjX0WI71FVvQ/edit "Fragenkatalog"
[S5]: https://docs.google.com/document/d/11JHzp--ugpvMX9OQJGLwJoSoARJ8PQdOOTFGEDKt3O0/edit "Pitch draft"
[S6]: https://docs.google.com/document/d/1YVRG3ZRxjIIrGAKJefuY7Q3eQDk4b_7ONCuEnvHmiiY/edit "STARTUP TEENS 2024"
[S7]: https://docs.google.com/document/d/1ezSLuj8mvh0SbbYyjYYGse6w19NstP0olKUu31G4C1Q/edit "Pressemitteilung Westfalen-Challenge"
[S8]: https://docs.google.com/document/d/1AG79UCRqbVpUYP2d_pdvucS7dWFeLyAcYlUZV6WQGT0/edit "Software Lab English Description"


## GitHub-Quellen und geprüfte Stände

Die Verweise sind auf die geprüften Commits festgelegt. Bei Widersprüchen zwischen README und ausgewähltem Code ist die Abweichung im jeweiligen Eintrag benannt. Vorhandener Testcode wird nicht mit hier erfolgreich ausgeführten Tests gleichgesetzt. Entwicklungs- oder Kundendaten und vollständige Quellcodedateien werden nicht in dieses Dokument kopiert.

- **[G1] MVP-Ibb-Webapp:** Branch `Better-Local-Backend`, Commit `b00d1f84b2dd6d37c113e8cffd4c8802dcddd726`. Projektübersicht und Pflichtenheft; die Anforderungen darin sind keine automatische Bestätigung ihrer Fertigstellung.
- **[G2] WebEditor-IBB:** `main`, Commit `b33e8c843b044e223129741dfcfe7ba55a278775`. README, `package.json` und `lib/editor/types.ts` beschreiben Stack und Fachobjekte.
- **[G3] New-Website-AR-Physics:** `main`, Commit `1c4e73ece2268b0594850d19244e90c48a4ce782`. `src/App.jsx`, `src/main.jsx`, `src/components/ui/IpadCanvas.jsx`, `src/pages/ContactPage.jsx` und `package.json`.
- **[G4] Povi-Bot:** `main`, Commit `281485e9fcdf2f6caf6e174d12713f8044be2292`. README, Projektstruktur, `package.json` und `src/animation.ts`.
- **[G5] NeuroInspiredcomputing:** `main`, Commit `f67f506c8dcbd32657069bc1bd64a0a89d042c1e`. README, `docs/TECHNIK.md`, Abhängigkeiten und Projektstruktur.
- **[G6] AR-CAD-Import:** `app/api/backend/models/route.ts` im geprüften Webeditor-Commit. Belegt die Beschränkung des zentralen Imports auf glTF.
- **[G7] AR-CAD-Zugriff:** `lib/auth/model-permissions.ts` im geprüften Webeditor-Commit. Modellbezogene Zugriffsprüfung und Filterung der Bibliothek.
- **[G8] AR-CAD-Konvertierung:** `lib/backend/resource-backend.ts` und `src/conversion/gltf-to-usdz/convert-gltf-folder-to-usdz.ts` im geprüften Webeditor-Commit. Serverseitige USDZ-Erzeugung; die separate Worker-README beschreibt einen anderen Integrationspfad.
- **[G9] Povi-Bot-Inferenz:** `src-tauri/src/main.rs`, `src-tauri/src/vision.rs` und `src-tauri/Cargo.toml` im geprüften Povi-Bot-Commit. Diese Implementierung enthält die ONNX-Anbindung trotz älterer Prototyp-Beschreibung in README und Architekturtext.
- **[G10] Computer-Vision-Pipeline:** `train.py` und `classifier.py` im geprüften NeuroInspiredcomputing-Commit. Training, Checkpoints, Vorverarbeitung und ONNX-Live-Inferenz.

[G1]: https://github.com/HeisenBerg69420/MVP-Ibb-Webapp/tree/b00d1f84b2dd6d37c113e8cffd4c8802dcddd726
[G2]: https://github.com/HeisenBerg69420/WebEditor-IBB/tree/b33e8c843b044e223129741dfcfe7ba55a278775
[G3]: https://github.com/HeisenBerg69420/New-Website-AR-Physics/tree/1c4e73ece2268b0594850d19244e90c48a4ce782
[G4]: https://github.com/HeisenBerg69420/Povi-Bot/tree/281485e9fcdf2f6caf6e174d12713f8044be2292
[G5]: https://github.com/HeisenBerg69420/NeuroInspiredcomputing/tree/f67f506c8dcbd32657069bc1bd64a0a89d042c1e
[G6]: https://github.com/HeisenBerg69420/WebEditor-IBB/blob/b33e8c843b044e223129741dfcfe7ba55a278775/app/api/backend/models/route.ts
[G7]: https://github.com/HeisenBerg69420/WebEditor-IBB/blob/b33e8c843b044e223129741dfcfe7ba55a278775/lib/auth/model-permissions.ts
[G8]: https://github.com/HeisenBerg69420/WebEditor-IBB/blob/b33e8c843b044e223129741dfcfe7ba55a278775/src/conversion/gltf-to-usdz/convert-gltf-folder-to-usdz.ts
[G9]: https://github.com/HeisenBerg69420/Povi-Bot/blob/281485e9fcdf2f6caf6e174d12713f8044be2292/src-tauri/src/vision.rs
[G10]: https://github.com/HeisenBerg69420/NeuroInspiredcomputing/blob/f67f506c8dcbd32657069bc1bd64a0a89d042c1e/train.py


## Aktualisierung für die Website · 6. Dezember 2026

Die aktuelle Auswahl nach redaktioneller Überarbeitung umfasst fünf Mappen: **AR-Physics, AR-CAD, Povi-Bot, Computer Vision und Awards**. DHDL ist Teil von Awards; dieses Portfolio wird nicht mehr als eigene Mappe gezeigt. Die obigen neun Einträge bleiben als Materialsammlung erhalten. Die öffentlichen Texte sind bewusst auf die wesentlichen Angaben gekürzt.

Die ergänzende Web-Recherche ersetzt insbesondere die ältere Einordnung von DHDL als ausschließlich belegte Vorbereitung:

- **STARTUP TEENS, 1. Juli 2024:** AR-Physics gewann die Kategorie Education. Die Kategoriegewinner erhielten jeweils 10.000 Euro. [Offizieller Ergebnisbericht](https://www.startupteens.de/news/das-sind-die-challenge-gewinnerinnen-2024/).
- **Westfalen-Challenge, 11. April 2024:** erster Platz für AR-Physics beim Finale im Deutschen Fußballmuseum, Dortmund. Die insgesamt 10.000 Euro für die Plätze eins bis drei werden weiterhin nicht als Teamgewinn ausgegeben. [Ergebnisbericht der Stiftung Westfalen-Initiative](https://www.swi.nrw/2024/04/11/westfalen-challenge-2024-abgeschlossen-das-siegerteam-steht-fest/).
- **Die Höhle der Löwen, 2. März 2026:** Der TV-Pitch mit Philipp Siedhoff, Felix Lachtrup und Jost Reelsen ist öffentlich dokumentiert. [garage33 / TECUP, 26. Februar 2026](https://www.tecup.de/blog/2026/02/26/tv-auftritt-fuer-ar-physics/) nennt das Team und den Ausstrahlungstermin; [der RTL-Beitrag vom 2. März 2026](https://www.rtl.de/video/physik-experimente-revolutioniert-ar-physics-den-unterricht-69a19f71f025fbb66f0b9f82.html?source=voxde) dokumentiert den Pitch ebenfalls. Nach Angabe des Inhabers erhielt das Team ein Angebot über 225.000 Euro und lehnte es ab; ein abgeschlossener Deal wird nicht behauptet.

Repository-Links werden auf ausdrücklichen Wunsch des Inhabers eingebunden. Die Links sind keine Aussage zur öffentlichen Sichtbarkeit der Repositories und verändern keine Freigaben.


## Ergänzung BWINF und HMI · 6. Dezember 2026

Die Website umfasst nun sechs Mappen: AR-Physics, AR-CAD, Povi-Bot, Computer Vision, HMI und Awards.

### BWINF

Das [LinkedIn-Profil von Philipp Siedhoff](https://www.linkedin.com/in/philipp-siedhoff-085062284/) führt unter Bescheinigungen und Zertifikaten einen dritten Preis im Halbfinale des nationalen Informatikwettbewerbs auf, ausgestellt im Juni 2023 durch Bundesweite Informatikwettbewerbe (BWINF). Der öffentlich indexierte Profiltext nennt „3rd price at the national computer science competition (semi finals)“. Die Website übernimmt dies als **dritter Preis im Halbfinale**, nicht als dritten Platz im Bundesfinale. Das Profil selbst ist als Nachweis verlinkt; eine unabhängige Urkunde wurde nicht geprüft.

### HMI

Die neue Mappe beschreibt eine industrielle Bedienoberfläche für Schweißanlagen. Grundlage ist die lokal vorhandene PDF „Softwareoberfläche HMI“, RWS Version 1.0, Stand 5. August 2025, insbesondere die Hauptansicht, Status- und Ergebnisdarstellung sowie die Programmverwaltung. Diese Seiten wurden zusätzlich visuell geprüft.

Die kurze öffentliche Beschreibung umfasst das Bedienkonzept für Programme und Schweißpunkte, rollenabhängige Einstellungen und die Visualisierung von Soll-/Istwerten und Toleranzbereichen. Nach Angabe des Inhabers wird die HMI seit August 2025 von zwei Personen entwickelt, läuft produktiv auf mehreren Schweißmaschinen und wird aktiv weiterentwickelt. Ein individueller Verantwortungsbereich oder ein konkretes Frontend-Framework wird daraus nicht abgeleitet. Ein eindeutig zugeordnetes HMI-Repository wurde nicht gefunden; daher wird kein Repository-Link ergänzt. Bild- und Videoplatzhalter entsprechen den anderen Projektansichten.

Das vom Inhaber im Projekt abgelegte Bild `public/HmiBild.png` zeigt die HMI-Betriebsansicht und wird in der Projektmappe angezeigt. Der Videoplatzhalter bleibt bestehen.

## Ergänzung BackendCompany API · 6. Dezember 2026

Die Website umfasst nun zusätzlich die Mappe **Company API**. Grundlage ist das lokale Repository `Backend-Company-API` mit dem Remote `AR-Physics-UG/Backend-Company-API`, insbesondere das README, die Controller, Services, Tests und die projektspezifische Endpunktdokumentation.

Die ASP.NET-Core-Web-API auf .NET 10 bildet Firmen, lokale Benutzerprojektionen, Projekte, Updates, Chats, Nachrichten, Dokumente und Kontaktanfragen ab. Zitadel bleibt die Quelle für Anmeldung, Organisationen, Rollen und Berechtigungen; PostgreSQL speichert das fachliche Datenmodell. Mandantenregeln begrenzen Kunden auf ihre zugewiesenen Projekte und deren Inhalte, während Administratoren mandantenübergreifend arbeiten können.

OpenAPI und Scalar dokumentieren die versionierten REST-Endpunkte. Docker Compose verbindet API und PostgreSQL; für den Serverbetrieb ist Traefik mit TLS vorgesehen. Projektbenachrichtigungen laufen über die Hostinger Mail API und verwenden einen persistenten Cooldown. Integrationstests decken unter anderem Status, Datenbankzugriff, OpenAPI, Berechtigungen, Mandantenzugriffe, Benutzerselbstverwaltung, Kontaktanfragen und Benachrichtigungen ab.

Das Bild `public/BackendAPI.png` zeigt die Scalar-Dokumentation mit API-Version, OAuth-Anmeldung und ausgewählten Chat-Endpunkten und wird in der Projektmappe angezeigt. Für einen späteren Projekt- beziehungsweise Nachrichtenworkflow bleibt ein Videoplatzhalter bestehen. Der Repository-Link wird eingebunden; seine Sichtbarkeit wird dadurch nicht verändert.

## Ergänzung Projektzeiträume und Status · 6. Dezember 2026

Nach Angaben des Inhabers werden in den Projektmappen folgende kompakte Fakten ausgewiesen:

- **AR-Physics:** 2023 bis 2026, fünf Personen, produktiv im App Store mit Firebase-Backend.
- **AR-CAD:** März bis August 2026, zwei Personen, produktiv auf dem Kunden-VPS.
- **Povi-Bot:** Juni bis Juli 2026, eine Person, Release v0.1.0; Projekt derzeit inaktiv.
- **Computer Vision:** seit November 2026, Programm in aktiver Weiterentwicklung.
- **HMI:** seit August 2025, zwei Personen, produktiv auf mehreren Schweißmaschinen und in aktiver Weiterentwicklung.
- **Company API:** seit August 2026, eine Person, aktiv auf einem eigenen VPS.

Die Fakten werden in der öffentlichen Ansicht als einfache Textzeile mit Punkten als Trenner dargestellt. Die AR-Physics-Mappe konzentriert sich auf die produktive App, ihren Aufbau aus AR-Darstellung, physikalischer Simulation und Lernfunktionen sowie das Firebase-Backend. Die Produktwebsite und ihr Web-Tech-Stack werden dort nicht mehr separat vorgestellt.
