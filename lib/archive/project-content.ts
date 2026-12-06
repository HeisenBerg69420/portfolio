import type { ArchiveFileId } from "./files";

type ProjectLink = { label: string; href: string };
type ProjectSection = {
  title: string;
  text: string;
  link?: ProjectLink;
};
type ProjectContent = {
  summary?: string;
  sections: ProjectSection[];
  technologies?: string[];
  repositories?: ProjectLink[];
  media: { image: string; imageSrc?: string; video: string; videoSrc?: string, imageSrc2?: string };
};

// PORTFOLIO_CONTENT.md and the public reports linked in the Awards sections.
// Repository links are included at the owner's request; visibility stays unchanged.
export const projectContent: Record<ArchiveFileId, ProjectContent> = {
  physics: {
    summary:
      "Interaktive Physikexperimente auf Smartphone und iPad: Versuchsaufbauten im Raum platzieren, Parameter verändern und physikalische Zusammenhänge selbst untersuchen.",
    sections: [
      {
        title: "Entwicklung",
        text: "Ich entwickelte die AR-Experimente und physikalischen Simulationen in Unity und übernahm Marketing und Social Media. AR-Physics entstand gemeinsam mit Felix Lachtrup und Jost Reelsen. Beim Fadenstrahlrohr lassen sich beispielsweise Spannung und Magnetfeld verändern, um den Elektronenstrahl zu untersuchen.",
      },
      {
        title: "Produkt",
        text: "Die App erschien erstmals im September 2023 im App Store. Parallel entwickelten wir ein Geschäftskonzept und erprobten die Anwendung an Schulen. Eine React-Produktwebsite mit interaktiver 3D-iPad-Darstellung ergänzt die App.",
      },
    ],
    technologies: ["Unity", "React", "Vite", "Three.js", "React Three Fiber", "Tailwind CSS", "i18next"],
    repositories: [
      { label: "Produktwebsite", href: "https://arphysics.de" },
    ],
    media: { image: "AR-Experiment", imageSrc : "/ARP1.png", video: "App-Demo" },
  },
  cad: {
    summary:
      "Ein Webeditor, der technische 3D-Modelle mit Dokumentation und Arbeitsanleitungen verbindet. Bauteile auswählen, Medien zuordnen und Schritt-für-Schritt-Anleitungen erstellen.",
    sections: [
      {
        title: "Webeditor",
        text: "Modellbibliothek, Strukturbaum und 3D-Viewer führen Baugruppen, Einzelteile und funktionale Cluster zusammen. Bilder, PDFs, Videos und Links ergänzen die Modelle. Anleitungsschritte verweisen direkt auf Bauteile oder Cluster.",
      },
      {
        title: "Technik",
        text: "Der Import verarbeitet glTF-Modelle und bereitet sie serverseitig für USDZ auf. Microsoft Entra ID und Auth.js steuern die Anmeldung; Rollen und Modellberechtigungen begrenzen Zugriffe. Dateien und Metadaten liegen über Microsoft Graph in SharePoint, mit einer lokalen Speicheralternative für die Entwicklung.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Three.js", "Auth.js", "Microsoft Graph", "SharePoint", "glTF / USDZ"],
    repositories: [
      { label: "GitHub · Webeditor", href: "https://github.com/HeisenBerg69420/WebEditor-IBB" },
      { label: "GitHub · MVP", href: "https://github.com/HeisenBerg69420/MVP-Ibb-Webapp" },
    ],
    media: { image: "3D-Webeditor", video: "Modell und Anleitung" },
  },
  povi: {
    summary:
      "Ein transparenter Desktop-Begleiter mit Sprite-Animationen, nativer Fensterinteraktion und lokaler Bildklassifikation. TypeScript und Rust sind über Tauri verbunden.",
    sections: [
      {
        title: "Animation und Interaktion",
        text: "Deklarative Animationssequenzen steuern die Sprite-Frames. Die Blickrichtung folgt der Mausposition relativ zum Fensterzentrum. Die Oberfläche übernimmt Darstellung und Interaktion; das Rust-Backend verwaltet den nativen Verarbeitungszustand.",
      },
      {
        title: "Lokale Inferenz",
        text: "Kamerabilder werden über Tauri-Commands lokal verarbeitet. Das Backend lädt PoviNet.onnx und die zugehörigen Klassen, klassifiziert RGB-Einzelbilder und mittelt Vorhersagen über fünf Frames. Eine separate Vordergrunderkennung arbeitet mit Bilddifferenzen.",
      },
    ],
    technologies: ["Tauri 2", "TypeScript", "Rust", "Vite", "ONNX Runtime / ort", "Vitest"],
    repositories: [
      { label: "GitHub · Povi-Bot", href: "https://github.com/HeisenBerg69420/Povi-Bot" },
    ],
    media: { image: "Desktop-Begleiter", video: "Animation und Interaktion" },
  },
  vision: {
    summary:
      "Vom eigenen Kamerabild bis zur Live-Klassifikation: Daten aufnehmen, ein CNN mit PyTorch trainieren und das exportierte ONNX-Modell auf neuen Bildern einsetzen.",
    sections: [
      {
        title: "Training und Export",
        text: "Eine Tkinter-Oberfläche mit OpenCV erfasst RGB-Bilder und Bewegungsmasken. Reproduzierbare Datensplits bilden die Grundlage für ein kleines Projekt-CNN, AlexNet oder GoogLeNet. Das Training nutzt AdamW, Lernratenanpassung und Early Stopping; Modell und Klassenreihenfolge werden nach ONNX exportiert.",
      },
      {
        title: "Live-Verarbeitung",
        text: "ONNX Runtime klassifiziert neue Kamerabilder. Farnebäck Optical Flow, gruppierte Bewegungspixel und persistente Tracking-IDs ergänzen die Bildverarbeitung. Aufnahme, Vorverarbeitung, Training und Anwendung sind in eigene Module getrennt.",
      },
    ],
    technologies: ["Python", "PyTorch", "OpenCV", "NumPy", "ONNX Runtime", "Tkinter", "Matplotlib"],
    repositories: [
      { label: "GitHub · Computer Vision", href: "https://github.com/HeisenBerg69420/NeuroInspiredcomputing" },
    ],
    media: { image: "Bildanalyse und Tracking", video: "Live-Klassifikation" },
  },
  hmi: {
    summary:
      "Eine Bedienoberfläche für industrielle Schweißanlagen. Programme, Schweißpunkte und Prozesswerte werden in einer gemeinsamen Oberfläche zugänglich.",
    sections: [
      {
        title: "Bedienung",
        text: "Das Bedienkonzept verbindet Programm- und Knotenverwaltung mit der Auswahl einzelner Schweißpunkte. Benutzerrollen unterscheiden zwischen Bedienung, Einrichtung und Service und begrenzen die verfügbaren Einstellungen.",
      },
      {
        title: "Prozessvisualisierung",
        text: "Statusanzeigen zeigen Betriebsbereitschaft und das Ergebnis der letzten Schweißung. Soll- und Istwerte sowie Toleranzbereiche machen Abweichungen sichtbar. Produkt- und Knoteninformationen bleiben dem ausgewählten Schweißpunkt zugeordnet.",
      },
    ],
    media: { image: "HMI-Oberfläche", imageSrc: "/HmiBild.png", video: "Bedienablauf" },
  },
  awards: {
    sections: [
        {
            title: "Die Höhle der Löwen · 2026",
            text: "Gemeinsam mit Felix Lachtrup und Jost Reelsen präsentierte ich AR-Physics vor den Investoren von „Die Höhle der Löwen“. Unser TV-Pitch wurde am 2. März 2026 auf VOX ausgestrahlt.",
            link: { label: "Zum TV-Auftritt", href: "https://www.tecup.de/blog/2026/02/26/tv-auftritt-fuer-ar-physics/" },
        },
      {
        title: "STARTUP TEENS · 2024",
        text: "Mit AR-Physics gewannen wir am 1. Juli 2024 die Kategorie Education der nationalen STARTUP TEENS Challenge in Berlin. Das Team erhielt 10.000 Euro Preisgeld.",
        link: { label: "Ergebnisbericht", href: "https://www.startupteens.de/news/das-sind-die-challenge-gewinnerinnen-2024/" },
      },
      {
        title: "Westfalen-Challenge · 2024",
        text: "Am 11. April 2024 belegten wir mit AR-Physics den ersten Platz der Westfalen-Challenge. Das Finale fand im Deutschen Fußballmuseum in Dortmund statt.",
        link: { label: "Ergebnisbericht", href: "https://www.swi.nrw/2024/04/11/westfalen-challenge-2024-abgeschlossen-das-siegerteam-steht-fest/" },
      },

        {
            title: "Bundeswettbewerb Informatik · 2023",
            text: "Im Juni 2023 erhielt ich einen dritten Preis im Halbfinale des Bundeswettbewerbs Informatik (BWINF).",
            link: { label: "LinkedIn", href: "https://www.linkedin.com/in/philipp-siedhoff-085062284/" },
        },
    ],
    media: { image: "Team und Auszeichnungen", imageSrc: "/DHDL.jpeg", video: "Pitch", imageSrc2: "/StartupTeens.jpeg"},
  },
};
