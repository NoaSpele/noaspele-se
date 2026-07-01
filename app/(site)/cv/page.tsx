import type { Metadata } from "next";
import { ExperienceItem } from "@/components/ExperienceItem";
import { getExperience } from "@/lib/experience-store";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "CV — Noa Spele",
  description: "Work experience and professional background",
};

export default function CVPage() {
  const experience = getExperience();

  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">CV</h1>
        <p className="pageSubtitle">
          Full work history and professional experience.
        </p>
      </header>

      <div className={styles.list}>
        {experience.map((job) => (
          <ExperienceItem key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
