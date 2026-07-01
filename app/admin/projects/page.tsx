import type { Metadata } from "next";
import { ProjectManager } from "@/components/admin/ProjectManager";
import { getProjects } from "@/lib/projects-store";

export const metadata: Metadata = {
  title: "Projects — Admin",
  robots: { index: false },
};

export default function AdminProjectsPage() {
  const projects = getProjects();

  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Projects</h1>
        <p className="pageSubtitle">
          Manage projects shown on the public projects page.
        </p>
      </header>

      <ProjectManager projects={projects} />
    </div>
  );
}
