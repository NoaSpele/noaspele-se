import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/projects-store";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects — Noa Spele",
  description: "Personal projects and side work",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Projects</h1>
        <p className="pageSubtitle">
          Personal projects I&apos;ve built in my spare time.
        </p>
      </header>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
