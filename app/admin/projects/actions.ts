"use server";

import { revalidatePath } from "next/cache";
import type { Project } from "@/data/projects";
import { requireAdmin } from "@/lib/auth";
import {
  createProjectId,
  getProjects,
  saveProjects,
} from "@/lib/projects-store";

function revalidateProjectPages(): void {
  revalidatePath("/projects");
  revalidatePath("/admin/projects");
}

function parseLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseProjectForm(formData: FormData): Project | { error: string } {
  const id = formData.get("id");
  const name = formData.get("name");
  const description = formData.get("description");
  const tech = formData.get("tech");
  const url = formData.get("url");
  const repo = formData.get("repo");

  if (
    typeof name !== "string" ||
    typeof description !== "string" ||
    typeof tech !== "string" ||
    typeof url !== "string" ||
    typeof repo !== "string" ||
    !name.trim() ||
    !description.trim()
  ) {
    return { error: "Name and description are required." };
  }

  if (typeof id !== "string" || !id) {
    return { error: "Missing project id." };
  }

  const project: Project = {
    id,
    name: name.trim(),
    description: description.trim(),
    tech: parseLines(tech),
  };

  const trimmedUrl = url.trim();
  const trimmedRepo = repo.trim();

  if (trimmedUrl) {
    project.url = trimmedUrl;
  }

  if (trimmedRepo) {
    project.repo = trimmedRepo;
  }

  return project;
}

export type ProjectFormState = {
  error?: string;
  success?: string;
};

export async function updateProjectAction(
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAdmin();

  const parsed = parseProjectForm(formData);
  if ("error" in parsed) {
    return { error: parsed.error };
  }

  const projects = getProjects();
  const index = projects.findIndex((item) => item.id === parsed.id);

  if (index === -1) {
    return { error: "Project not found." };
  }

  projects[index] = parsed;
  saveProjects(projects);
  revalidateProjectPages();

  return { success: "Saved." };
}

export async function deleteProjectAction(
  id: string,
): Promise<ProjectFormState> {
  await requireAdmin();

  const current = getProjects();
  const projects = current.filter((item) => item.id !== id);

  if (projects.length === current.length) {
    return { error: "Project not found." };
  }

  saveProjects(projects);
  revalidateProjectPages();

  return { success: "Deleted." };
}

export async function deleteProjectFormAction(
  formData: FormData,
): Promise<void> {
  const id = formData.get("id");
  if (typeof id !== "string" || !id) {
    return;
  }

  await deleteProjectAction(id);
}

export async function createProjectAction(
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireAdmin();

  const name = formData.get("name");
  const description = formData.get("description");
  const tech = formData.get("tech");
  const url = formData.get("url");
  const repo = formData.get("repo");

  if (
    typeof name !== "string" ||
    typeof description !== "string" ||
    typeof tech !== "string" ||
    typeof url !== "string" ||
    typeof repo !== "string" ||
    !name.trim() ||
    !description.trim()
  ) {
    return { error: "Name and description are required." };
  }

  const trimmedName = name.trim();
  const id = createProjectId(trimmedName);
  const projects = getProjects();

  if (projects.some((item) => item.id === id)) {
    return { error: "A project with this name already exists." };
  }

  const newProject: Project = {
    id,
    name: trimmedName,
    description: description.trim(),
    tech: parseLines(tech),
  };

  const trimmedUrl = url.trim();
  const trimmedRepo = repo.trim();

  if (trimmedUrl) {
    newProject.url = trimmedUrl;
  }

  if (trimmedRepo) {
    newProject.repo = trimmedRepo;
  }

  saveProjects([newProject, ...projects]);
  revalidateProjectPages();

  return { success: "Added." };
}
