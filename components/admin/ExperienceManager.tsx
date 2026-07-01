"use client";

import { useActionState } from "react";
import type { Experience } from "@/data/experience";
import {
  createExperienceAction,
  deleteExperienceFormAction,
  type ExperienceFormState,
  updateExperienceAction,
} from "@/app/admin/cv/actions";
import styles from "./ExperienceManager.module.css";

const initialState: ExperienceFormState = {};

type ExperienceManagerProps = {
  experience: Experience[];
};

export function ExperienceManager({ experience }: ExperienceManagerProps) {
  return (
    <div className={styles.manager}>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Entries</h2>
          <p className={styles.sectionHint}>
            These appear on the public CV page, newest first.
          </p>
        </div>

        {experience.length === 0 ? (
          <p className={styles.empty}>No experience entries yet.</p>
        ) : (
          <ul className={styles.list}>
            {experience.map((job) => (
              <ExperienceEditor key={job.id} job={job} />
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Add entry</h2>
        <NewExperienceForm />
      </section>
    </div>
  );
}

function ExperienceEditor({ job }: { job: Experience }) {
  const [state, formAction, pending] = useActionState(
    updateExperienceAction,
    initialState,
  );

  return (
    <li className={styles.card}>
      <form className={styles.form} action={formAction}>
        <input type="hidden" name="id" value={job.id} />

        <div className={styles.fieldRow}>
          <label className={styles.label}>
            Title
            <input
              name="title"
              defaultValue={job.title}
              required
              className={styles.input}
            />
          </label>
          <label className={styles.label}>
            Company
            <input
              name="company"
              defaultValue={job.company}
              required
              className={styles.input}
            />
          </label>
        </div>

        <label className={styles.label}>
          Period
          <input
            name="period"
            defaultValue={job.period}
            required
            className={styles.input}
          />
        </label>

        <label className={styles.label}>
          Summary
          <textarea
            name="summary"
            defaultValue={job.summary}
            required
            rows={3}
            className={styles.textarea}
          />
        </label>

        <label className={styles.label}>
          Details
          <span className={styles.hint}>One bullet per line</span>
          <textarea
            name="details"
            defaultValue={job.details.join("\n")}
            rows={5}
            className={styles.textarea}
          />
        </label>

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

      <DeleteExperienceButton id={job.id} company={job.company} />
    </li>
  );
}

function DeleteExperienceButton({
  id,
  company,
}: {
  id: string;
  company: string;
}) {
  return (
    <form className={styles.deleteForm} action={deleteExperienceFormAction}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className={styles.deleteButton}>
        Delete {company}
      </button>
    </form>
  );
}

function NewExperienceForm() {
  const [state, formAction, pending] = useActionState(
    createExperienceAction,
    initialState,
  );

  return (
    <form className={styles.form} action={formAction}>
      <div className={styles.fieldRow}>
        <label className={styles.label}>
          Title
          <input name="title" required className={styles.input} />
        </label>
        <label className={styles.label}>
          Company
          <input name="company" required className={styles.input} />
        </label>
      </div>

      <label className={styles.label}>
        Period
        <input
          name="period"
          placeholder="2022 — Present"
          required
          className={styles.input}
        />
      </label>

      <label className={styles.label}>
        Summary
        <textarea name="summary" required rows={3} className={styles.textarea} />
      </label>

      <label className={styles.label}>
        Details
        <span className={styles.hint}>One bullet per line</span>
        <textarea name="details" rows={5} className={styles.textarea} />
      </label>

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
        {pending ? "Adding…" : "Add entry"}
      </button>
    </form>
  );
}
