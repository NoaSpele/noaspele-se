import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Project } from "@/data/projects";

const DATA_PATH = path.join(process.cwd(), "data/projects.json");

export function getProjects(): Project[] {
  const raw = readFileSync(DATA_PATH, "utf8");
  return JSON.parse(raw) as Project[];
}

export function saveProjects(projects: Project[]): void {
  writeFileSync(DATA_PATH, `${JSON.stringify(projects, null, 2)}\n`, "utf8");
}

export function createProjectId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
