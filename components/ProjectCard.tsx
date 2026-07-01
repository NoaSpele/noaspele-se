import type { Project } from "@/data/projects";
import { ExternalLinkIcon } from "./icons";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{project.name}</h3>
      <p className={styles.description}>{project.description}</p>

      <div className={styles.tags}>
        {project.tech.map((item) => (
          <span key={item} className={styles.tag}>
            {item}
          </span>
        ))}
      </div>

      <div className={styles.links}>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Live demo
            <ExternalLinkIcon />
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Source
            <ExternalLinkIcon />
          </a>
        )}
      </div>
    </article>
  );
}
