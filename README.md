# Interaktives 3D-Projektarchiv

Eine reduzierte, bildschirmfüllende Three.js-Szene: ein hölzernes Archivregal mit einer ausfahrenden Schublade und sechs einzeln ausziehbaren Papiermappen. Die Startansicht bleibt frei von Navigation und Begleittexten; Projektinhalte öffnen sich in einem großen Overlay.

## Lokal entwickeln

```sh
npm install
npm run dev
```

http://localhost:3000

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Hosting mit älterer GLIBC

Entwicklung und Produktionsbuild verwenden Webpack (`--webpack`), Tailwind wird über PostCSS verarbeitet. Die Konfiguration liegt in `next.config.mjs`, damit sie ohne TypeScript-Kompilierung geladen werden kann.

Falls die native SWC-Bibliothek auf dem Build-Server mit `GLIBC_2.29 not found` scheitert, kann Next.js automatisch seinen WebAssembly-Compiler herunterladen und verwenden. Turbopack benötigt dagegen native SWC-Bibliotheken. Der Build-Server braucht daher Zugriff auf die npm-Registry und einen beschreibbaren Cache für den ersten Fallback-Download.

Für das Deployment die Abhängigkeiten einschließlich der Build-Werkzeuge mit `npm ci` installieren, mit `npm run build` bauen und mit `npm start` starten. Ein im Hosting-Panel hinterlegter Build-Befehl muss `npm run build` oder `next build --webpack` verwenden. Next.js 16.5 benötigt mindestens Node.js 20.9.

## Bedienung

Beim Laden fährt die obere Schublade auf ihren Führungsschienen aus dem Regal.

- Mappe anklicken oder antippen: herausziehen; erneut auswählen: Projekt-Popup öffnen.
- Eine andere Mappe auswählen: vorherige Mappe fährt zurück.
- Im Archiv: Escape oder Klick auf die freie Fläche setzt die Auswahl zurück.
- Im Popup: Escape, Schließen-Button oder Klick auf den Hintergrund schließt die Ansicht; die Mappe bleibt ausgefahren.
- Freie Fläche ziehen: Blickwinkel drehen.
- Tab und Enter/Leertaste: Mappen per Tastatur auswählen.

## Struktur

- `app/page.tsx`: Einstieg, zeigt ausschließlich das Archiv.
- `components/ui/popup-site.tsx`: wiederverwendbares, natives Dialog-Overlay mit Fokusführung und Animation.
- `components/project-preview.tsx`: gemeinsame, reduzierte Inhaltsansicht für die sechs Projektmappen.
- `lib/archive/project-content.ts`: öffentliche Projekttexte auf Grundlage von `PORTFOLIO_CONTENT.md`.
- `components/project-archive.tsx`: React-Lebenszyklus und projizierte, barrierefrei bedienbare Mappen-Buttons.
- `lib/archive/create-scene.ts`: Kamera, Beleuchtung, Raycasting, Animation und Ressourcenfreigabe.
- `lib/archive/shelf.ts`: Regal, geschlossene untere Schublade und Führungsschienen.
- `lib/archive/layout.ts`: gemeinsame Abmessungen und Ausfahrstrecke.
- `lib/archive/models.ts`: Schublade, Metallbeschläge, Mappen und Papier als echte Geometrie.
- `lib/archive/materials.ts`: lokal erzeugte Holz- und Papiertexturen.
- `lib/archive/files.ts`: Mappenreihenfolge, Farben und zugängliche Namen.
- `app/globals.css`: Vollbildbühne und CSS-3D-Ersatz für Geräte ohne WebGL.

Die Szene wird erst im Browser geladen und nur bei Interaktionen oder laufenden Übergängen gerendert. `prefers-reduced-motion` überspringt die Bewegung. Beim Verlassen der Seite werden Geometrien, Materialien, Texturen, Listener und WebGL-Ressourcen freigegeben.

## Popup mit eigenen Inhalten

`PopupSite` erhält `open`, `onOpenChange`, einen zugänglichen `title` und beliebige `children`. Ein optionaler `footer` kann zusätzliche Inhalte aufnehmen. Die Styles sind als CSS-Modul gekapselt.

```tsx
<PopupSite open={open} onOpenChange={setOpen} title="Mein Projekt">
  <video controls playsInline src="/projekt.mp4" />
  <p>Hier können weitere Projektinhalte stehen.</p>
</PopupSite>
```

Die Komponente füllt auf Desktop bis zu 1120 px Breite; auf Mobilgeräten bleiben schmale Außenabstände. Längere Inhalte scrollen mit Abstand zu den äußeren Rundungen, während die Kopfzeile mit dem Schließen-Button erreichbar bleibt. Beim Öffnen beginnt die Ansicht oben.

Die sechs Mappen zeigen AR-Physics, AR-CAD, Povi-Bot, Computer Vision, HMI und Awards. BWINF und DHDL sind Teil von Awards; dieses Portfolio hat keine eigene Mappe mehr. Die Texte sind auf kurze Projektbeschreibungen reduziert. Projektnamen bilden die Überschriften, ohne Untertitel oder Projekt-Footer.

Die redaktionelle Grundlage liegt in `PORTFOLIO_CONTENT.md`, die öffentlichen Texte und Repository-Links in `lib/archive/project-content.ts`. Awards und TV-Auftritt wurden anhand öffentlich verlinkter Berichte aktualisiert. Vorhandene GitHub-Repositories werden verlinkt; deren Zugriffsrechte bleiben unverändert.

Jede Ansicht enthält einen Bild- und einen Videoplatzhalter; bei HMI ist bereits ein Screenshot eingebunden. Die jeweiligen Bezeichnungen stehen unter `media` in `project-content.ts`; lokale Bilder werden über `media.imageSrc` mit einem Pfad ab dem public-Verzeichnis eingebunden (z. B. `/HmiBild.png`). Lokale Videos werden entsprechend über `media.videoSrc` eingebunden (z. B. `/projects/demo.mp4`). Sie erhalten native Steuerelemente, spielen ohne Autoplay und werden beim Schließen des Pop-ups pausiert. Die Platzhalter sind nicht als abspielbare Videos oder Schaltflächen ausgeführt.
