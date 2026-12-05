# Portfolio Website — Design Vision

## Kernidee

Die Startseite zeigt eine stilisierte, hochwertige Archiv- oder Projektkiste. Beim Laden fährt sie mit einer kurzen, ruhigen Animation auf. Darin stehen sofort erkennbare, beschriftete Projektmappen. Hover hebt eine Mappe leicht hervor; Klick oder Tap öffnet das jeweilige Projekt. Die Metapher soll Neugier wecken und Philipps Arbeit als Entwickler und Gründer greifbar machen.

## Eindruck

Kreativ, präzise und professionell: eher ein digitales Objekt mit Liebe zum Detail als ein verspieltes Spiel. Ruhige Farben, gute Typografie, dezente Tiefe und flüssige Mikroanimationen. Die Projekte und ihre Ergebnisse bleiben im Mittelpunkt.

## Struktur

- **Hero:** Name, kurze Positionierung und die geöffnete Projektkiste.
- **Projektmappen:** z. B. AR-Physics, AR-CAD / Industrie, ausgewählte Softwareprojekte. Jede Mappe zeigt einen klaren Titel und eine kurze Einordnung.
- **Projektansicht:** Problem, Philipps Rolle, Lösung, sichtbares Ergebnis sowie Bilder oder ein kurzes Video; optional Tech-Stack und Link.
- **Unterhalb der Kiste:** kompakte Bereiche für Über mich, Erfahrung, Ausbildung und Kontakt; Lebenslauf als Download.

## Interaktion und Umsetzung

- Die Kiste darf den Einstieg nicht blockieren: Mappentitel sind sofort sichtbar, Projekte mit einem Klick erreichbar.
- Die Öffnungsanimation läuft nur kurz und muss nicht bei jedem Seitenwechsel wiederholt werden.
- Auf Touchgeräten ersetzt Tap den Hover; Layout und Mappen passen sich kleinen Bildschirmen an.
- Alle Inhalte sind auch per Tastatur erreichbar; semantische Links und klare Fokuszustände verwenden.
- `prefers-reduced-motion` respektieren und Animationen entsprechend reduzieren.
- Performance priorisieren: keine schwere 3D-Szene nötig, wenn CSS/SVG den gewünschten Effekt überzeugend erzeugen.

## Leitgedanke

**„Öffne die Mappe und entdecke, was ich gebaut habe.“** Die Kiste ist der prägnante Einstieg; die Website bleibt zugleich ein schnell lesbares Portfolio für Recruiter, Kunden und technische Teams.