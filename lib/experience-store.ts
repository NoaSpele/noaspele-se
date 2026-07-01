import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Experience } from "@/data/experience";

const DATA_PATH = path.join(process.cwd(), "data/experience.json");

export function getExperience(): Experience[] {
  const raw = readFileSync(DATA_PATH, "utf8");
  return JSON.parse(raw) as Experience[];
}

export function saveExperience(experience: Experience[]): void {
  writeFileSync(DATA_PATH, `${JSON.stringify(experience, null, 2)}\n`, "utf8");
}

export function createExperienceId(company: string, period: string): string {
  return `${company}-${period}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
