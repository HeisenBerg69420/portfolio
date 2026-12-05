import { useId } from "react";
import { archiveFiles } from "@/lib/archive/files";
import styles from "./project-preview.module.css";

export function ProjectPreview({ index }: { index: number }) {
  const file = archiveFiles[index];
  const id = useId();
  return (
    <article className={styles.preview}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>
          AUS DEM ARCHIV / {String(index + 1).padStart(2, "0")}
        </span>
        <h1>{file.label}</h1>
      </div>
      <div
        className={styles.media}
        style={{ "--preview-tint": file.color } as React.CSSProperties}
      >
        <svg
          viewBox="0 0 1000 560"
          fill="none"
          role="img"
          aria-label={`Abstrakte Platzhalterillustration für ${file.label}`}
        >
          <defs>
            <radialGradient id={`${id}-sphere`} cx=".3" cy=".24" r=".78">
              <stop stopColor="#fffef8" />
              <stop offset=".42" stopColor={file.color} />
              <stop offset="1" stopColor="#697264" />
            </radialGradient>
            <linearGradient
              id={`${id}-ring`}
              x1="300"
              y1="160"
              x2="700"
              y2="400"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#ffffff" />
              <stop offset=".5" stopColor="#dce0d4" />
              <stop offset="1" stopColor="#798372" />
            </linearGradient>
            <radialGradient id={`${id}-shadow`}>
              <stop stopColor="#39422d" stopOpacity=".23" />
              <stop offset="1" stopColor="#39422d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse
            cx="500"
            cy="462"
            rx="240"
            ry="46"
            fill={`url(#${id}-shadow)`}
          />
          <ellipse
            cx="500"
            cy="282"
            rx="230"
            ry="66"
            transform="rotate(-28 500 282)"
            stroke="#ffffff"
            strokeOpacity=".6"
            strokeWidth="1"
          />
          <circle cx="500" cy="263" r="137" fill={`url(#${id}-sphere)`} />
          <path
            d="M294 349c26 52 140 42 255-19s189-145 163-197"
            stroke={`url(#${id}-ring)`}
            strokeWidth="22"
            strokeLinecap="round"
          />
          <ellipse
            cx="500"
            cy="263"
            rx="73"
            ry="137"
            transform="rotate(-28 500 263)"
            stroke="#fff"
            strokeOpacity=".18"
          />
          <circle cx="692" cy="154" r="24" fill={`url(#${id}-sphere)`} />
        </svg>
      </div>
      <div className={styles.caption}>
        <span>Projektansicht</span>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(archiveFiles.length).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}
