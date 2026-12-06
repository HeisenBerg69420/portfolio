import Image from "next/image";
import { archiveFiles } from "@/lib/archive/files";
import { projectContent } from "@/lib/archive/project-content";
import styles from "./project-preview.module.css";

export function ProjectPreview({ index }: { index: number }) {
  const file = archiveFiles[index];
  const project = projectContent[file.id];

  return (
    <article className={styles.preview}>
      <h1 className={styles.title}>{file.label}</h1>
      {project.summary && <p className={styles.summary}>{project.summary}</p>}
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
        {project.media.imageSrc ? (
          <a className={styles.projectImage} href={project.media.imageSrc} target="_blank" rel="noopener noreferrer" aria-label={`${project.media.image} vergrößern`}>
            <Image src={project.media.imageSrc} alt={project.media.image} fill sizes="(max-width: 600px) calc(100vw - 90px), 372px" style={{ objectFit: "contain" }} />
          </a>
        ) : (
          <div className={styles.placeholder} role="img" aria-label={`Bildplatzhalter: ${project.media.image}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <circle cx="8" cy="9" r="1.5" />
              <path d="m4 18 5-5 3 3 4-5 5 6" />
            </svg>
            <span>{project.media.image}</span>
          </div>
        )}
        {project.media.videoSrc ? (
          <video
            key={project.media.videoSrc}
            className={styles.projectVideo}
            src={project.media.videoSrc}
            aria-label={project.media.video}
            controls
            playsInline
            preload="metadata"
          />
        ) : project.media.imageSrc2 ? (

            <a className={styles.projectImage} href={project.media.imageSrc} target="_blank" rel="noopener noreferrer" aria-label={`${project.media.image} vergrößern`}>
                <Image src={project.media.imageSrc2} alt={project.media.image} fill sizes="(max-width: 600px) calc(100vw - 90px), 372px" style={{ objectFit: "contain" }} />
            </a>

        ): (
            <div className={styles.placeholder} role="img" aria-label={`Videoplatzhalter: ${project.media.video}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"
                     aria-hidden="true">
                    <circle cx="12" cy="12" r="9"/>
                    <path d="m10 8 6 4-6 4V8Z" strokeLinejoin="round"/>
                </svg>
                <span>{project.media.video}</span>
            </div>
        )}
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
