import type { ArchiveFileId } from "./files";

type ProjectLink = { label: string; href: string };
type ProjectSection = {
  title: string;
  text: string;
  link?: ProjectLink;
};
type ProjectMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; label: string }
  | { kind: "placeholder"; mediaKind: "image" | "video"; label: string };
export type ProjectContent = {
  summary?: string;
  facts?: { label: string; value: string }[];
  sections: ProjectSection[];
  technologies?: string[];
  repositories?: ProjectLink[];
  media: ProjectMedia[];
};

// PORTFOLIO_CONTENT.md and the public reports linked in the Awards sections.
// Repository links are included at the owner's request; visibility stays unchanged.
export const projectContentDe: Record<ArchiveFileId, ProjectContent> = {
  physics: {
    summary:
      "AR-Physics macht physikalische Experimente auf Smartphone und iPad räumlich erlebbar. Lernende platzieren virtuelle Versuchsaufbauten im eigenen Raum, verändern Parameter und beobachten unmittelbar, wie sich das Experiment verhält.",
    facts: [
      { label: "Zeitraum", value: "2023–2026" },
      { label: "Team", value: "5 Personen" },
      { label: "Status", value: "Produktiv im App Store · Firebase-Backend" },
    ],
    sections: [
      {
        title: "Ausgangslage und Idee",
        text: "Viele physikalische Zusammenhänge werden erst verständlich, wenn man sie selbst untersuchen kann. Im Schulalltag sind reale Experimente jedoch an Geräte, Räume und Unterrichtszeit gebunden. Aus dieser Erfahrung entstand die Idee, Versuche als interaktive Augmented-Reality-Anwendungen zugänglich zu machen und Beobachtung, Erklärung und Wissensüberprüfung in einem Produkt zu verbinden.",
      },
      {
        title: "Produktentwicklung im Team",
        text: "AR-Physics entstand in einem fünfköpfigen Team. Neben der technischen Entwicklung erarbeiteten wir ein Geschäftskonzept, präsentierten die Idee bei Wettbewerben und erprobten die Anwendung im schulischen Umfeld. Die App erschien erstmals im September 2023 im App Store und entwickelte sich von einem einzelnen AR-Experiment zu einem produktiven Bildungsangebot mit Firebase-Backend und mehreren Zugängen zum Thema Physik.",
      },
      {
        title: "Aufbau und Technik",
        text: "Die App verbindet in Unity drei Ebenen: Die AR-Darstellung platziert virtuelle Versuchsaufbauten im Raum, physikalische Simulationen reagieren auf veränderbare Parameter und Lernfunktionen wie Erklärungen und Quizfragen begleiten die Experimente. Ein Firebase-Backend stellt die serverseitige Anbindung bereit. Die Anwendung läuft auf iPhone und iPad und wird produktiv über den App Store verteilt.",
      },
    ],
    technologies: ["Unity", "Firebase", "Augmented Reality", "iOS / iPadOS"],
    media: [
      {
        kind: "image",
        src: "/ARP1.png",
        alt: "AR-Physics Quiz-Generator auf einem iPad",
      },
      {
        kind: "image",
        src: "/ARP2.png",
        alt: "AR-Physics Anwendung mit einem virtuellen Sonnensystem im Raum",
      },
    ],
      repositories: [
          { label: "Website AR-Physics", href: "https://arphysics.de" },
      ],
  },
  cad: {
    summary:
      "AR-CAD verbindet technische 3D-Modelle mit den Informationen, die bei Montage, Service und Schulung benötigt werden. Bauteile, Dokumente, Medien und Schritt-für-Schritt-Anleitungen werden in einer gemeinsamen Webanwendung strukturiert.",
    facts: [
      { label: "Zeitraum", value: "März–August 2026" },
      { label: "Team", value: "2 Personen" },
      { label: "Status", value: "Produktiv auf dem Kunden-VPS" },
    ],
    sections: [
      {
        title: "Von Geometrie zu nutzbarem Wissen",
        text: "Ein CAD-Modell beschreibt die Geometrie einer Anlage, beantwortet aber nicht automatisch, welches Dokument zu einem Bauteil gehört oder wie ein Arbeitsschritt ausgeführt werden soll. AR-CAD bereitet vorhandene Konstruktionen deshalb für die praktische Informationsnutzung auf und macht Baugruppen, Dokumente und Arbeitsanleitungen gemeinsam auffindbar.",
      },
      {
        title: "Webeditor und Arbeitsabläufe",
        text: "Modellbibliothek, Strukturbaum und interaktiver 3D-Viewer führen Baugruppen, Einzelteile und funktionale Cluster zusammen. Bilder, PDFs, Videos und Links lassen sich den passenden Objekten zuordnen. Geordnete Anleitungsschritte verweisen direkt auf Bauteile oder Cluster, sodass technische Informationen nicht losgelöst vom Modell betrachtet werden müssen.",
      },
      {
        title: "Architektur und Zugriffssteuerung",
        text: "Die Anmeldung erfolgt über Microsoft Entra ID und Auth.js. Globale Rollen und modellbezogene Berechtigungen bestimmen, welche Inhalte gelesen oder bearbeitet werden dürfen. Dateien und Metadaten liegen über Microsoft Graph in SharePoint; für die Entwicklung steht eine lokale Speicheralternative zur Verfügung, ohne das fachliche Datenmodell der Oberfläche zu verändern.",
      },
      {
        title: "3D-Aufbereitung",
        text: "Der zentrale Import verarbeitet glTF-Modelle samt zugehöriger Assets. Eine serverseitige USDZ-Konvertierung bereitet die 3D-Daten zusätzlich für eine spätere Nutzung auf iOS- und AR-Geräten vor. Damit ist das Projekt mehr als ein reiner Viewer: Es verbindet 3D-Darstellung, Fachstruktur, Medienverwaltung, Workflows und Rechteverwaltung in einer Anwendung.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Three.js", "Auth.js", "Microsoft Graph", "SharePoint", "glTF / USDZ"],

    media: [
      {
        kind: "video",
        src: "/ARCAD1.mp4",
        label: "AR-CAD Webeditor und 3D-Modell",
      },
      {
        kind: "video",
        src: "/ARCAD2.mp4",
        label: "AR-CAD Arbeitsablauf und Anleitung",
      },
    ],
  },
  povi: {
    summary:
      "Povi-Bot ist ein transparenter Desktop-Begleiter mit Sprite-Animationen, nativer Fensterinteraktion und lokaler Bildklassifikation. Eine TypeScript-Oberfläche und ein Rust-Backend werden dafür über Tauri zu einer Desktop-Anwendung verbunden.",
    facts: [
      { label: "Zeitraum", value: "Juni–Juli 2026" },
      { label: "Team", value: "1 Person" },
      { label: "Status", value: "Release v0.1.0 · Projekt inaktiv" },
    ],
    sections: [
      {
        title: "Desktop-Charakter und Interaktion",
        text: "Der animierte Charakter liegt in einem transparenten Desktop-Fenster und reagiert auf seine Umgebung. Deklarative Sequenzen steuern die Sprite-Frames und wechseln zwischen unterschiedlichen Animationszuständen. Die Blickrichtung wird aus der Mausposition relativ zum Fensterzentrum berechnet, wodurch Povi nicht wie eine abgespielte Animation, sondern wie ein kleiner Begleiter auf dem Desktop wirkt.",
      },
      {
        title: "Lokale Bildverarbeitung",
        text: "Kamerabilder werden über Tauri-Commands an das native Backend übergeben und vollständig lokal verarbeitet. Das Rust-Backend lädt PoviNet.onnx und die zugehörigen Klassen, bereitet RGB-Einzelbilder für das Modell vor und mittelt Vorhersagen über fünf Frames. Eine separate Vordergrunderkennung nutzt Bilddifferenzen, um Veränderungen im Kamerabild sichtbar zu machen.",
      },
      {
        title: "Aufteilung zwischen TypeScript und Rust",
        text: "Die Oberfläche übernimmt Darstellung, Animation und Benutzerinteraktion; das Rust-Backend verwaltet Modell und Verarbeitungszustand. Diese Trennung ermöglicht native ONNX-Inferenz, ohne eine vollständige Python-Umgebung mit der Desktop-App auszuliefern. Gleichzeitig bleiben die visuellen Zustände unabhängig von der Inferenzlogik test- und weiterentwickelbar.",
      },
      {
        title: "Technischer Stand",
        text: "Das Projekt umfasst die Desktop-Oberfläche, die native ONNX-Anbindung, lokale Frame-Verarbeitung und Tests für Animation, Bewegung, räumlichen Zustand und Vision-Verträge. Die zeitliche Glättung stabilisiert Einzelbildklassifikationen; sie wird dabei bewusst nicht als eigenständig trainierte Video-Aktionserkennung dargestellt.",
      },
    ],
    technologies: ["Tauri 2", "TypeScript", "Rust", "Vite", "ONNX Runtime / ort", "Vitest"],
    repositories: [
      { label: "GitHub · Povi-Bot", href: "https://github.com/HeisenBerg69420/Povi-Bot" },
    ],
    media: [
      {
        kind: "image",
        src: "/Povbot1.png",
        alt: "Povi-Bot mit Dialogfeld in einer Entwicklungsumgebung",
      },
      {
        kind: "video",
        src: "/Povbot2.mp4",
        label: "Povi-Bot Animation und Desktop-Interaktion",
      },
    ],
  },
  vision: {
    summary:
      "Dieses Computer-Vision-Projekt bildet den vollständigen Weg vom eigenen Kamerabild bis zur laufenden ML-Anwendung ab: Trainingsdaten aufnehmen, ein CNN mit PyTorch trainieren, nach ONNX exportieren und neue Bilder live klassifizieren.",
    facts: [
      { label: "Zeitraum", value: "Seit November 2026" },
      { label: "Status", value: "Programm in aktiver Weiterentwicklung" },
    ],
    sections: [
      {
        title: "Eine vollständige ML-Pipeline",
        text: "Im Mittelpunkt steht nicht nur ein trainiertes Modell, sondern das Zusammenspiel aller Schritte davor und danach. Eine Tkinter-Oberfläche erfasst RGB-Bilder und binäre Bewegungsmasken. Aufnahme, Datenverarbeitung, Training, Export und Live-Anwendung sind in eigene Module getrennt, sodass der Datenfluss und die Übergänge zwischen den einzelnen Phasen nachvollziehbar bleiben.",
      },
      {
        title: "Training und Export",
        text: "Die Dataset-Struktur erzeugt Klassen und reproduzierbare Trainings- und Validierungssplits. Für das Training stehen ein kompaktes Projekt-CNN, AlexNet und GoogLeNet mit angepasster Klassenzahl zur Auswahl. AdamW, Lernratenanpassung und Early Stopping unterstützen das Training; gespeichert wird der beste Checkpoint nach Validierungsverlust. Modell und Klassenreihenfolge werden anschließend gemeinsam nach ONNX exportiert.",
      },
      {
        title: "Live-Klassifikation und Tracking",
        text: "ONNX Runtime führt das exportierte Modell auf neuen Kamerabildern aus. Ergänzend berechnet OpenCV einen Farnebäck Optical Flow, gruppiert bewegte Pixel und versieht erkannte Bereiche mit persistenten Tracking-IDs. Dadurch lassen sich Klassifikation, Bewegung und Vordergrundanalyse in einer gemeinsamen Debug-Ansicht untersuchen.",
      },
      {
        title: "Ergebnis und Einordnung",
        text: "Das Repository enthält die Pipeline, Modellartefakte, Trainingsprotokolle und Visualisierungen. Entscheidend ist dabei die konsistente Übergabe von Eingabegröße, Farbkanälen, Normalisierung und Klassenreihenfolge vom Training bis zur Live-Inferenz. Eine allgemeine Erkennungsgenauigkeit wird nicht behauptet, solange keine unabhängige Testmenge und belastbare Auswertung vorliegen.",
      },
    ],
    technologies: ["Python", "PyTorch", "Torchvision", "OpenCV", "NumPy", "ONNX Runtime", "Tkinter", "Matplotlib"],
    repositories: [
      { label: "GitHub · Computer Vision", href: "https://github.com/HeisenBerg69420/NeuroInspiredcomputing" },
    ],
    media: [
      {
        kind: "image",
        src: "/CVTest1.jpg",
        alt: "Computer-Vision-Debugansicht mit Optical Flow, Bewegungsmaske, Tracking und Klassifikation",
      },
      {
        kind: "video",
        src: "/CVTest2.mp4",
        label: "Live-Klassifikation und Bewegungsanalyse",
      },
    ],
  },
  hmi: {
    summary:
      "Die HMI ist eine Bedienoberfläche für industrielle Schweißanlagen. Programme, Schweißpunkte, Anlagenzustände und Prozesswerte werden in einer gemeinsamen, klar gegliederten Oberfläche zugänglich gemacht.",
    facts: [
      { label: "Zeitraum", value: "Seit August 2025" },
      { label: "Team", value: "2 Personen" },
      { label: "Status", value: "Produktiv auf mehreren Schweißmaschinen · aktive Weiterentwicklung" },
    ],
    sections: [
      {
        title: "Bedienkonzept",
        text: "Die Hauptansicht bündelt die Informationen, die während des Betriebs schnell erreichbar sein müssen. Bedienende wählen Programme und einzelne Schweißpunkte aus, erkennen den aktuellen Anlagenmodus und wechseln gezielt zu Administration, Ergebnissen, Systemstatus oder Statistik. Die Navigation hält den jeweiligen Arbeitskontext sichtbar, statt Informationen auf voneinander getrennte Ansichten zu verteilen.",
      },
      {
        title: "Programme und Schweißpunkte",
        text: "Programm- und Knotenverwaltung bilden die Struktur des Schweißprozesses ab. Produktinformationen, Knotendaten und zugehörige Bauteilansichten bleiben dem ausgewählten Schweißpunkt zugeordnet. Rollen für Bedienung, Einrichtung und Service begrenzen die verfügbaren Einstellungen und sorgen dafür, dass komplexe Funktionen nur im passenden Nutzungskontext erscheinen.",
      },
      {
        title: "Prozessvisualisierung",
        text: "Statusanzeigen zeigen Betriebsbereitschaft und das Ergebnis der letzten Schweißung auf einen Blick. Soll- und Istwerte sowie Toleranzbereiche machen Abweichungen für Perioden, Einsinkweg, Strom, Ladung und weitere Prozessgrößen sichtbar. Farbcodierung, Zustandsbeschriftungen und Diagramme unterstützen dabei eine schnelle Einordnung, ohne die konkreten Messwerte zu verdecken.",
      },
      {
        title: "Ziel der Oberfläche",
        text: "Die Anwendung übersetzt einen umfangreichen industriellen Prozess in eine konsistente Bedienstruktur. Im Mittelpunkt stehen kurze Wege zu relevanten Informationen, eine eindeutige Rückmeldung zum Anlagenzustand und die nachvollziehbare Verbindung zwischen Programm, Schweißpunkt und Ergebnis.",
      },
    ],
    media: [
      {
        kind: "image",
        src: "/HmiBild.png",
        alt: "HMI-Betriebsansicht einer industriellen Schweißanlage",
      },
      {
        kind: "placeholder",
        mediaKind: "video",
        label: "Bedienablauf",
      },
    ],
  },
  backend: {
    summary:
      "Eine mandantenfähige Backend-Plattform für die Zusammenarbeit mit Firmenkunden. Die ASP.NET-Core-API verbindet Firmen, Benutzer, Projekte, Statusupdates, Chats und Dokumente in einem abgesicherten System.",
    facts: [
      { label: "Zeitraum", value: "Seit August 2026" },
      { label: "Team", value: "1 Person" },
      { label: "Status", value: "Aktiv auf eigenem VPS" },
    ],
    sections: [
      {
        title: "Backend für Kundenprojekte",
        text: "Die API bildet den vollständigen Ablauf eines Kundenprojekts ab. Firmen und Benutzer werden verwaltet, Projekte erhalten strukturierte Updates und zu jedem Update kann ein eigener Chat mit Nachrichten und Leseständen entstehen. Eine Dokumentenablage mit beliebig tiefen Ordnern verbindet allgemeine Projektdateien und updatebezogene Uploads. Öffentliche Kontaktanfragen werden mit Spam- und Rate-Limit-Schutz aufgenommen und anschließend in einem geschützten Verwaltungsbereich bearbeitet.",
      },
      {
        title: "Identity und Mandantentrennung",
        text: "Zitadel übernimmt Anmeldung, Passwörter, Organisationen, Rollen und Berechtigungen. Die API validiert OAuth- beziehungsweise Bearer-Tokens und projiziert benötigte Benutzer- und Firmendaten in das lokale Modell. Kunden sehen ausschließlich die ihnen zugewiesenen Projekte, Updates, Dokumente und Chats; Administratoren können mandantenübergreifend arbeiten. Eine eigene Permission-Schicht verbindet Rollen mit feineren Zugriffsregeln für die einzelnen Endpunkte.",
      },
      {
        title: "Datenmodell und Integrationen",
        text: "PostgreSQL speichert Firmen, Benutzerprojektionen, Projekte, Updates, Nachrichten, Dokumentmetadaten und Benachrichtigungszustände. Das Schema wird beim Start idempotent erzeugt und über Npgsql direkt angesprochen. Neue Firmen und Kunden lassen sich samt Zitadel-Organisation, Project Grant und Rolle provisionieren. Ereignisse wie neue Nachrichten, Dokument-Uploads oder blockierte Projektupdates können über die Hostinger Mail API Benachrichtigungen auslösen; ein persistenter Cooldown verhindert doppelte E-Mails.",
      },
      {
        title: "Dokumentation und Betrieb",
        text: "Die versionierten REST-Endpunkte sind über ein OpenAPI-Dokument und eine interaktive Scalar-Oberfläche dokumentiert und direkt testbar. Docker Compose startet API und PostgreSQL gemeinsam. Für den Serverbetrieb läuft der Container hinter Traefik mit automatischem TLS-Zertifikat. Konfiguration und Secrets bleiben außerhalb des Quellcodes, während Status- und Datenbankendpunkte den Zustand der Anwendung prüfbar machen.",
      },
      {
        title: "Qualitätssicherung",
        text: "Integrationstests prüfen unter anderem Status- und Datenbankendpunkte, OpenAPI-Dokumente, Kontaktanfragen, Berechtigungen, Mandantenzugriffe, Benutzerselbstverwaltung und E-Mailbenachrichtigungen. Damit werden nicht nur einzelne Services getestet, sondern auch das Zusammenspiel aus HTTP-Schicht, Authentifizierung, Datenzugriff und fachlichen Zugriffsregeln.",
      },
    ],
    technologies: [".NET 10", "ASP.NET Core", "C#", "PostgreSQL", "Npgsql", "Zitadel", "OAuth 2.0 / OIDC", "OpenAPI / Scalar", "Docker Compose", "Traefik", "xUnit"],
    media: [
      {
        kind: "image",
        src: "/BackendAPI.png",
        alt: "Scalar-Dokumentation der Company API mit OAuth-Anmeldung und versionierten Endpunkten",
      },
      {
        kind: "placeholder",
        mediaKind: "video",
        label: "Projekt- und Nachrichtenworkflow",
      },
    ],
  },
  awards: {
    summary:
      "Aus AR-Physics entstand nicht nur eine Lernanwendung, sondern auch eine Reihe prägender Pitch-, Wettbewerbs- und Bühnenerfahrungen. Die Auszeichnungen zeigen die Verbindung aus technischer Produktentwicklung, Teamarbeit und verständlicher Kommunikation.",
    sections: [
      {
        title: "Die Höhle der Löwen · 2026",
        text: "Gemeinsam mit Felix Lachtrup und Jost Reelsen präsentierte ich AR-Physics vor den Investoren von „Die Höhle der Löwen“. Dafür mussten wir die technische Idee, den Nutzen für Lernende und das Geschäftsmodell in einem kompakten TV-Pitch zusammenführen. Wir erhielten ein Angebot über 225.000 Euro, entschieden uns jedoch dagegen. Unser Auftritt wurde am 2. März 2026 auf VOX ausgestrahlt und brachte das Projekt vor ein breites Publikum.",
        link: { label: "Zum TV-Auftritt", href: "https://www.tecup.de/blog/2026/02/26/tv-auftritt-fuer-ar-physics/" },
      },
      {
        title: "STARTUP TEENS · 2024",
        text: "Mit AR-Physics gewannen wir am 1. Juli 2024 die Kategorie Education der nationalen STARTUP TEENS Challenge. Im Finale in Berlin präsentierten wir die Anwendung nicht nur als technisches Projekt, sondern als Bildungsprodukt mit Zielgruppe und Geschäftskonzept. Das Team erhielt 10.000 Euro Preisgeld für die weitere Entwicklung.",
        link: { label: "Ergebnisbericht", href: "https://www.startupteens.de/news/das-sind-die-challenge-gewinnerinnen-2024/" },
      },
      {
        title: "Westfalen-Challenge · 2024",
        text: "Am 11. April 2024 belegten wir mit AR-Physics den ersten Platz der Westfalen-Challenge. Das Finale im Deutschen Fußballmuseum in Dortmund gehörte zu den ersten großen Wettbewerbserfolgen des Teams. Die Station verband unsere technische Produktarbeit mit der Aufgabe, Problem, Lösung und Mehrwert vor einer Jury verständlich zu vermitteln.",
        link: { label: "Ergebnisbericht", href: "https://www.swi.nrw/2024/04/11/westfalen-challenge-2024-abgeschlossen-das-siegerteam-steht-fest/" },
      },
      {
        title: "Bundeswettbewerb Informatik · 2023",
        text: "Im Juni 2023 erhielt ich einen dritten Preis im Halbfinale des Bundeswettbewerbs Informatik. Die Auszeichnung steht für meine frühe Beschäftigung mit algorithmischen Aufgaben und bildet einen fachlichen Ausgangspunkt für die späteren Software-, AR- und Machine-Learning-Projekte in diesem Portfolio.",
        link: { label: "LinkedIn", href: "https://www.linkedin.com/in/philipp-siedhoff-085062284/" },
      },
    ],
    media: [
      {
        kind: "image",
        src: "/DHDL.jpeg",
        alt: "AR-Physics Team beim Pitch in Die Höhle der Löwen",
      },
      {
        kind: "image",
        src: "/StartupTeens.jpeg",
        alt: "AR-Physics Team bei der STARTUP TEENS Preisverleihung 2024",
      },
    ],
  },
};
