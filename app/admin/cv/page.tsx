import type { Metadata } from "next";
import { ExperienceManager } from "@/components/admin/ExperienceManager";
import { getExperience } from "@/lib/experience-store";

export const metadata: Metadata = {
  title: "CV — Admin",
  robots: { index: false },
};

export default function AdminCVPage() {
  const experience = getExperience();

  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">CV</h1>
        <p className="pageSubtitle">Manage work history shown on the public CV.</p>
      </header>

      <ExperienceManager experience={experience} />
    </div>
  );
}
