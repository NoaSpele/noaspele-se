import type { Experience } from "@/data/experience";
import styles from "./ExperienceItem.module.css";

type ExperienceItemProps = {
  job: Experience;
  variant?: "summary" | "full";
};

export function ExperienceItem({ job, variant = "full" }: ExperienceItemProps) {
  return (
    <article className={styles.article}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{job.title}</h3>
          <p className={styles.company}>{job.company}</p>
        </div>
        <p className={styles.period}>{job.period}</p>
      </div>

      {variant === "summary" ? (
        <p className={styles.summary}>{job.summary}</p>
      ) : (
        <>
          <p className={styles.summary}>{job.summary}</p>
          <ul className={styles.details}>
            {job.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
