"use server";

import { revalidatePath } from "next/cache";
import type { Experience } from "@/data/experience";
import { requireAdmin } from "@/lib/auth";
import {
  createExperienceId,
  getExperience,
  saveExperience,
} from "@/lib/experience-store";

function revalidateExperiencePages(): void {
  revalidatePath("/");
  revalidatePath("/cv");
  revalidatePath("/admin/cv");
}

function parseDetails(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export type ExperienceFormState = {
  error?: string;
  success?: string;
};

export async function updateExperienceAction(
  _prevState: ExperienceFormState,
  formData: FormData,
): Promise<ExperienceFormState> {
  await requireAdmin();

  const id = formData.get("id");
  if (typeof id !== "string" || !id) {
    return { error: "Missing experience id." };
  }

  const title = formData.get("title");
  const company = formData.get("company");
  const period = formData.get("period");
  const summary = formData.get("summary");
  const details = formData.get("details");

  if (
    typeof title !== "string" ||
    typeof company !== "string" ||
    typeof period !== "string" ||
    typeof summary !== "string" ||
    typeof details !== "string"
  ) {
    return { error: "All fields are required." };
  }

  const experience = getExperience();
  const index = experience.findIndex((item) => item.id === id);

  if (index === -1) {
    return { error: "Experience entry not found." };
  }

  experience[index] = {
    id,
    title: title.trim(),
    company: company.trim(),
    period: period.trim(),
    summary: summary.trim(),
    details: parseDetails(details),
  };

  saveExperience(experience);
  revalidateExperiencePages();

  return { success: "Saved." };
}

export async function deleteExperienceAction(
  id: string,
): Promise<ExperienceFormState> {
  await requireAdmin();

  const current = getExperience();
  const experience = current.filter((item) => item.id !== id);

  if (experience.length === current.length) {
    return { error: "Experience entry not found." };
  }

  saveExperience(experience);
  revalidateExperiencePages();

  return { success: "Deleted." };
}

export async function deleteExperienceFormAction(
  formData: FormData,
): Promise<void> {
  const id = formData.get("id");
  if (typeof id !== "string" || !id) {
    return;
  }

  await deleteExperienceAction(id);
}

export async function createExperienceAction(
  _prevState: ExperienceFormState,
  formData: FormData,
): Promise<ExperienceFormState> {
  await requireAdmin();

  const title = formData.get("title");
  const company = formData.get("company");
  const period = formData.get("period");
  const summary = formData.get("summary");
  const details = formData.get("details");

  if (
    typeof title !== "string" ||
    typeof company !== "string" ||
    typeof period !== "string" ||
    typeof summary !== "string" ||
    typeof details !== "string" ||
    !title.trim() ||
    !company.trim() ||
    !period.trim() ||
    !summary.trim()
  ) {
    return { error: "Title, company, period, and summary are required." };
  }

  const trimmedCompany = company.trim();
  const trimmedPeriod = period.trim();
  const id = createExperienceId(trimmedCompany, trimmedPeriod);
  const experience = getExperience();

  if (experience.some((item) => item.id === id)) {
    return { error: "An entry with this company and period already exists." };
  }

  const newEntry: Experience = {
    id,
    title: title.trim(),
    company: trimmedCompany,
    period: trimmedPeriod,
    summary: summary.trim(),
    details: parseDetails(details),
  };

  saveExperience([newEntry, ...experience]);
  revalidateExperiencePages();

  return { success: "Added." };
}
