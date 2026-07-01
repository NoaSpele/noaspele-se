"use client";

import { useActionState } from "react";
import type { Project } from "@/data/projects";
import {
  createProjectAction,
  deleteProjectFormAction,
  type ProjectFormState,
  updateProjectAction,
} from "@/app/admin/projects/actions";
import styles from "./ExperienceManager.module.css";

const initialState: ProjectFormState = {};

type ProjectManagerProps = {
  projects: Project[];
};

export function ProjectManager({ projects }: ProjectManagerProps) {
  return (
    <div className={styles.manager}>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          <p className={styles.sectionHint}>
            These appear on the public projects page.
          </p>
        </div>

        {projects.length === 0 ? (
          <p className={styles.empty}>No projects yet.</p>
        ) : (
          <ul className={styles.list}>
            {projects.map((project) => (
              <ProjectEditor key={project.id} project={project} />
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Add project</h2>
        <NewProjectForm />
      </section>
    </div>
  );
}

function ProjectEditor({ project }: { project: Project }) {
  const [state, formAction, pending] = useActionState(
    updateProjectAction,
    initialState,
  );

  return (
    <li className={styles.card}>
      <form className={styles.form} action={formAction}>
        <input type="hidden" name="id" value={project.id} />

        <label className={styles.label}>
          Name
          <input
            name="name"
            defaultValue={project.name}
            required
            className={styles.input}
          />
        </label>

        <label className={styles.label}>
          Description
          <textarea
            name="description"
            defaultValue={project.description}
            required
            rows={3}
            className={styles.textarea}
          />
        </label>

        <label className={styles.label}>
          Tech stack
          <span className={styles.hint}>One item per line</span>
          <textarea
            name="tech"
            defaultValue={project.tech.join("\n")}
            rows={4}
            className={styles.textarea}
          />
        </label>

        <div className={styles.fieldRow}>
          <label className={styles.label}>
            Live URL
            <input
              name="url"
              type="url"
              defaultValue={project.url ?? ""}
              placeholder="https://"
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            Repository URL
            <input
              name="repo"
              type="url"
              defaultValue={project.repo ?? ""}
              placeholder="https://github.com/..."
              className={styles.input}
            />
          </label>
        </div>

        {state.error ? (
          <p className={styles.error} role="alert">
            {state.error}
          </p>
        ) : null}
        {state.success ? (
          <p className={styles.success} role="status">
            {state.success}
          </p>
        ) : null}

        <div className={styles.actions}>
          <button type="submit" className={styles.saveButton} disabled={pending}>
            {pending ? "Saving…" : "Save"}
          </button>
        </div>
      </form>

      <form className={styles.deleteForm} action={deleteProjectFormAction}>
        <input type="hidden" name="id" value={project.id} />
        <button type="submit" className={styles.deleteButton}>
          Delete {project.name}
        </button>
      </form>
    </li>
  );
}

function NewProjectForm() {
  const [state, formAction, pending] = useActionState(
    createProjectAction,
    initialState,
  );

  return (
    <form className={styles.form} action={formAction}>
      <label className={styles.label}>
        Name
        <input name="name" required className={styles.input} />
      </label>

      <label className={styles.label}>
        Description
        <textarea name="description" required rows={3} className={styles.textarea} />
      </label>

      <label className={styles.label}>
        Tech stack
        <span className={styles.hint}>One item per line</span>
        <textarea name="tech" rows={4} className={styles.textarea} />
      </label>

      <div className={styles.fieldRow}>
        <label className={styles.label}>
          Live URL
          <input
            name="url"
            type="url"
            placeholder="https://"
            className={styles.input}
          />
        </label>
        <label className={styles.label}>
          Repository URL
          <input
            name="repo"
            type="url"
            placeholder="https://github.com/..."
            className={styles.input}
          />
        </label>
      </div>

      {state.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}
      {state.success ? (
        <p className={styles.success} role="status">
          {state.success}
        </p>
      ) : null}

      <button type="submit" className={styles.saveButton} disabled={pending}>
        {pending ? "Adding…" : "Add project"}
      </button>
    </form>
  );
}
