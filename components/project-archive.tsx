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
  const [unavailable, setUnavailable] = useState(false);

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
              setPreviewIndex(index);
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
                    "--paper": file.color,
                  } as React.CSSProperties
                }
                aria-label={`${file.label} – ${selected === index ? "Projekt öffnen" : "Mappe herausziehen"}`}
                aria-pressed={selected === index}
                onClick={() => {
                  if (selected === index) {
                    setPreviewIndex(index);
                    setPopupOpen(true);
                  } else setSelected(index);
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
            <div className="fallback-front">
              <span>01 — 07</span>
              <i />
            </div>
          </div>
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
              aria-label={`${file.label} – ${selected === index ? "Projekt öffnen" : "Mappe herausziehen"}`}
              aria-pressed={selected === index}
              onClick={() => scene.current?.select(index)}
              onPointerEnter={() => scene.current?.hover(index)}
              onPointerLeave={() => scene.current?.hover(null)}
              onFocus={() => scene.current?.hover(index)}
              onBlur={() => scene.current?.hover(null)}
            />
          ))}
        </div>
      )}
      <PopupSite
        open={popupOpen}
        onOpenChange={setPopupOpen}
        title={archiveFiles[previewIndex].label}
      >
        <ProjectPreview index={previewIndex} />
      </PopupSite>
    </main>
  );
}
