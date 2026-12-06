import Image from "next/image";
import { archiveFiles } from "@/lib/archive/files";
import { projectContentDe } from "@/lib/archive/project-content";
import { projectContentEn } from "@/lib/archive/project-content.en";
import type { Language } from "@/lib/archive/language";
import styles from "./project-preview.module.css";

export function ProjectPreview({ index, language }: { index: number; language: Language }) {
  const file = archiveFiles[index];
  const project = language === "de" ? projectContentDe[file.id] : projectContentEn[file.id];
  const copy = language === "de"
    ? {
        facts: "Projektfakten",
        enlarge: "vergrößern",
        imagePlaceholder: "Bildplatzhalter",
        videoPlaceholder: "Videoplatzhalter",
      }
    : {
        facts: "Project facts",
        enlarge: "enlarge",
        imagePlaceholder: "Image placeholder",
        videoPlaceholder: "Video placeholder",
      };

  return (
    <article className={styles.preview}>
      <h1 className={styles.title}>{file.label}</h1>
      {project.summary && <p className={styles.summary}>{project.summary}</p>}
      {project.facts && (
        <p className={styles.facts} aria-label={copy.facts}>
          {project.facts.map((fact, index) => (
            <span className={styles.fact} key={fact.label}>
              {index > 0 && <span className={styles.factSeparator} aria-hidden="true"> · </span>}
              <strong>{fact.label}:</strong> {fact.value}
            </span>
          ))}
        </p>
      )}
      {project.repositories && (
        <div className={styles.links}>
          {project.repositories.map((repo) => (
            <a key={repo.href} href={repo.href} target="_blank" rel="noopener noreferrer">
              {repo.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
      <div className={styles.media}>
        {project.media.map((media) => {
          if (media.kind === "image") {
            return (
              <a
                className={styles.projectImage}
                href={media.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${media.alt} – ${copy.enlarge}`}
                key={media.src}
              >
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 600px) calc(100vw - 90px), 372px"
                  style={{ objectFit: "contain" }}
                />
              </a>
            );
          }

          if (media.kind === "video") {
            return (
              <video
                key={media.src}
                className={styles.projectVideo}
                src={media.src}
                aria-label={media.label}
                controls
                playsInline
                preload="metadata"
              />
            );
          }

          const isImage = media.mediaKind === "image";

          return (
            <div
              className={styles.placeholder}
              role="img"
              aria-label={`${isImage ? copy.imagePlaceholder : copy.videoPlaceholder}: ${media.label}`}
              key={`${media.mediaKind}-${media.label}`}
            >
              {isImage ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="8" cy="9" r="1.5" />
                  <path d="m4 18 5-5 3 3 4-5 5 6" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"
                  aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m10 8 6 4-6 4V8Z" strokeLinejoin="round" />
                </svg>
              )}
              <span>{media.label}</span>
            </div>
          );
        })}
      </div>
      <div className={styles.sections}>
        {project.sections.map((section) => (
          <section className={styles.section} key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
            {section.link && (
              <a className={styles.source} href={section.link.href} target="_blank" rel="noopener noreferrer">
                {section.link.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </section>
        ))}
      </div>
      {project.technologies && <p className={styles.technologies}>{project.technologies.join(" · ")}</p>}
    </article>
  );
}
