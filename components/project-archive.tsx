"use client";

import { useEffect, useRef, useState } from "react";
import { archiveFiles } from "@/lib/archive/files";
import { PopupSite } from "./ui/popup-site";
import { ProjectPreview } from "./project-preview";
import type { ArchiveScene } from "@/lib/archive/create-scene";

export function ProjectArchive() {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ArchiveScene | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewCV, setPreviewCV] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  function onPopupChange(open: boolean) {
    setPopupOpen(open);
    if (!open) {
      scene.current?.hover(null);
      scene.current?.select(null);
      setSelected(null);
    }
  }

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
    <main className="archive-stage" aria-label="Interaktives Projektarchiv">
      <div className="scene-canvas" ref={host} />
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
                aria-label={`${file.label} – Projekt öffnen`}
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
            <strong>Lebenslauf</strong>
            <span>PDF ansehen</span>
          </button>
        </div>
      ) : (
        <div
          className="folder-controls"
          role="group"
          aria-label="Projektmappen"
        >
          {archiveFiles.map((file, index) => (
            <button
              key={file.id}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              className="folder-target"
              aria-label={`${file.label} – Projekt öffnen`}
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
            aria-label="Lebenslauf als PDF öffnen"
            onClick={() => scene.current?.select("cv")}
          />
        </div>
      )}
      <PopupSite
        open={popupOpen}
        onOpenChange={onPopupChange}
        title={previewCV ? "Lebenslauf" : archiveFiles[previewIndex].label}
      >
        {previewCV ? (
          <div className="cv-preview">
            <iframe
              src="/cv.pdf#view=FitH"
              title="Lebenslauf - PDF-Platzhalter"
              className="cv-pdf"
            />
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
              PDF in neuem Tab öffnen
            </a>
          </div>
        ) : (
          <ProjectPreview index={previewIndex} />
        )}
      </PopupSite>
    </main>
  );
}
