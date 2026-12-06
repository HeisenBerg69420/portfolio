"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { archiveFiles } from "@/lib/archive/files";
import { PopupSite } from "./ui/popup-site";
import { ProjectPreview } from "./project-preview";
import type { ArchiveScene } from "@/lib/archive/create-scene";
import type { Language } from "@/lib/archive/language";

const archiveCopy = {
  de: {
    archiveLabel: "Interaktives Projektarchiv",
    foldersLabel: "Projektmappen",
    openProject: (label: string) => `${label} – Projekt öffnen`,
    openCv: "Lebenslauf als PDF öffnen",
    cvTitle: "Lebenslauf",
    viewPdf: "PDF ansehen",
    pdfFrameTitle: "Lebenslauf als PDF",
    openNewTab: "PDF in neuem Tab öffnen",
    closeView: "Ansicht schließen",
    languageLabel: "Sprache auswählen",
    german: "Deutsch",
    english: "Englisch",
  },
  en: {
    archiveLabel: "Interactive project archive",
    foldersLabel: "Project folders",
    openProject: (label: string) => `Open ${label} project`,
    openCv: "Open résumé as PDF",
    cvTitle: "Résumé",
    viewPdf: "View PDF",
    pdfFrameTitle: "Résumé as PDF",
    openNewTab: "Open PDF in a new tab",
    closeView: "Close view",
    languageLabel: "Select language",
    german: "German",
    english: "English",
  },
} as const;

const languageStorageKey = "portfolio-language";
const languageChangeEvent = "portfolio-language-change";
let memoryLanguage: Language = "de";

function readLanguage(): Language {
  try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey);
    memoryLanguage = savedLanguage === "en" ? "en" : savedLanguage === "de" ? "de" : memoryLanguage;
    return memoryLanguage;
  } catch {
    return memoryLanguage;
  }
}

function subscribeToLanguage(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(languageChangeEvent, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(languageChangeEvent, onStoreChange);
  };
}

function LanguageSwitcher({
  language,
  label,
  germanLabel,
  englishLabel,
  onChange,
  inDialog = false,
}: {
  language: Language;
  label: string;
  germanLabel: string;
  englishLabel: string;
  onChange: (language: Language) => void;
  inDialog?: boolean;
}) {
  return (
    <div
      className={`language-switcher${inDialog ? " is-dialog" : ""}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={`language-button${language === "de" ? " is-active" : ""}`}
        aria-pressed={language === "de"}
        title={germanLabel}
        onClick={() => onChange("de")}
      >
        DE
      </button>
      <button
        type="button"
        className={`language-button${language === "en" ? " is-active" : ""}`}
        aria-pressed={language === "en"}
        title={englishLabel}
        onClick={() => onChange("en")}
      >
        EN
      </button>
    </div>
  );
}

export function ProjectArchive() {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ArchiveScene | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewCV, setPreviewCV] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const language = useSyncExternalStore<Language>(subscribeToLanguage, readLanguage, () => "de");
  const copy = archiveCopy[language];

  function changeLanguage(nextLanguage: Language) {
    memoryLanguage = nextLanguage;
    document.documentElement.lang = nextLanguage;
    try {
      window.localStorage.setItem(languageStorageKey, nextLanguage);
    } catch {
      // The switch still works for the current page if storage is unavailable.
    }
    window.dispatchEvent(new Event(languageChangeEvent));
  }

  function onPopupChange(open: boolean) {
    setPopupOpen(open);
    if (!open) {
      scene.current?.hover(null);
      scene.current?.select(null);
      setSelected(null);
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    let cancelled = false;
    // Keep WebGL and scene construction out of the server render.
    import("@/lib/archive/create-scene")
      .then(({ createArchiveScene }) => {
        if (cancelled || !host.current) return;
        try {
          scene.current = createArchiveScene(host.current, {
            onSelect: setSelected,
            onOpen: (index) => {
              buttons.current[index]?.focus({ preventScroll: true });
              setPreviewCV(false);
              setPreviewIndex(index);
              setPopupOpen(true);
            },
            onOpenCV: () => {
              buttons.current[archiveFiles.length]?.focus({ preventScroll: true });
              setPreviewCV(true);
              setPopupOpen(true);
            },
            onProject: (positions) => {
              positions.forEach((position, index) => {
                const button = buttons.current[index];
                if (!button) return;
                button.style.transform = `translate(-50%, -50%) translate(${position.x}px, ${position.y}px)`;
                button.style.visibility = position.visible
                  ? "visible"
                  : "hidden";
              });
            },
          });
        } catch {
          host.current.replaceChildren();
          setUnavailable(true);
        }
      })
      .catch(() => {
        if (!cancelled) setUnavailable(true);
      });
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !popupOpen && !event.defaultPrevented) {
        scene.current?.select(null);
        setSelected(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popupOpen]);

  return (
    <main className="archive-stage" aria-label={copy.archiveLabel}>
      <div className="scene-canvas" ref={host} />
      {!popupOpen && (
        <LanguageSwitcher
          language={language}
          label={copy.languageLabel}
          germanLabel={copy.german}
          englishLabel={copy.english}
          onChange={changeLanguage}
        />
      )}
      {unavailable ? (
        <div className="fallback-scene">
          <div className="fallback-drawer">
            {archiveFiles.map((file, index) => (
              <button
                key={file.id}
                className={`fallback-file ${selected === index ? "is-selected" : ""}`}
                style={
                  {
                    "--file-index": index,
                    "--file-spacing": `${240 / Math.max(1, archiveFiles.length - 1)}px`,
                    "--paper": file.color,
                  } as React.CSSProperties
                }
                aria-label={copy.openProject(file.label)}
                aria-pressed={selected === index}
                onClick={() => {
                  setSelected(index);
                  setPreviewCV(false);
                  setPreviewIndex(index);
                  setPopupOpen(true);
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
            <div className="fallback-front">
              <span>01 — {String(archiveFiles.length).padStart(2, "0")}</span>
              <i />
            </div>
          </div>
          <button
            className="fallback-cv"
            onClick={() => {
              setPreviewCV(true);
              setPopupOpen(true);
            }}
          >
            <span>CV / PORTFOLIO</span>
            <strong>{copy.cvTitle}</strong>
            <span>{copy.viewPdf}</span>
          </button>
        </div>
      ) : (
        <div
          className="folder-controls"
          role="group"
          aria-label={copy.foldersLabel}
        >
          {archiveFiles.map((file, index) => (
            <button
              key={file.id}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              className="folder-target"
              aria-label={copy.openProject(file.label)}
              aria-pressed={selected === index}
              onClick={() => scene.current?.select(index)}
              onPointerEnter={() => scene.current?.hover(index)}
              onPointerLeave={() => scene.current?.hover(null)}
              onFocus={() => scene.current?.hover(index)}
              onBlur={() => scene.current?.hover(null)}
            />
          ))}
          <button
            ref={(element) => {
              buttons.current[archiveFiles.length] = element;
            }}
            className="folder-target cv-target"
            aria-label={copy.openCv}
            onClick={() => scene.current?.select("cv")}
          />
        </div>
      )}
      <PopupSite
        open={popupOpen}
        onOpenChange={onPopupChange}
        title={previewCV ? copy.cvTitle : archiveFiles[previewIndex].label}
        closeLabel={copy.closeView}
        headerActions={(
          <LanguageSwitcher
            language={language}
            label={copy.languageLabel}
            germanLabel={copy.german}
            englishLabel={copy.english}
            onChange={changeLanguage}
            inDialog
          />
        )}
      >
        {previewCV ? (
          <div className="cv-preview">
            <iframe
              src="/cv.pdf#view=FitH"
              title={copy.pdfFrameTitle}
              className="cv-pdf"
            />
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
              {copy.openNewTab}
            </a>
          </div>
        ) : (
          <ProjectPreview index={previewIndex} language={language} />
        )}
      </PopupSite>
    </main>
  );
}
