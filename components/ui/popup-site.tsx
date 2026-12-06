"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import styles from "./popup-site.module.css";

export type PopupSiteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  closeLabel: string;
  headerActions?: ReactNode;
};

export function PopupSite({
  open,
  onOpenChange,
  title,
  children,
  footer,
  closeLabel,
  headerActions,
}: PopupSiteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const pointerStartedOnBackdrop = useRef(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      if (surface.current) surface.current.scrollTop = 0;
      element.showModal();
    }
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={(event) => {
        event.currentTarget.querySelectorAll("video").forEach((video) => video.pause());
        onOpenChange(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") event.stopPropagation();
      }}
      onPointerDown={(event) => {
        pointerStartedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (
          pointerStartedOnBackdrop.current &&
          event.target === event.currentTarget
        )
          onOpenChange(false);
        pointerStartedOnBackdrop.current = false;
      }}
    >
      <div ref={surface} className={styles.surface}>
        <header className={styles.header}>
          <span className={styles.title} id={titleId}>
            {title}
          </span>
          {headerActions}
          <button
            type="button"
            className={styles.close}
            onClick={() => onOpenChange(false)}
            aria-label={closeLabel}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m4 4 8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>
        <div className={styles.content}>{children}</div>
        {footer && <footer className={styles.footer}>{footer}</footer>}
      </div>
    </dialog>
  );
}
