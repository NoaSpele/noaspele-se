"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { CloseIcon } from "./icons";
import { SocialLinks } from "./SocialLinks";
import styles from "./ContactModal.module.css";

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    const subject = encodeURIComponent(`Contact from ${name}`);
    const body = encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className={styles.dialog}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Get in touch</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={styles.closeButton}
        >
          <CloseIcon />
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Name
          <input type="text" name="name" required className={styles.input} />
        </label>

        <label className={styles.label}>
          Email
          <input type="email" name="email" required className={styles.input} />
        </label>

        <label className={styles.label}>
          Message
          <textarea
            name="message"
            required
            rows={4}
            className={styles.textarea}
          />
        </label>

        <button type="submit" className={styles.submitButton}>
          Send message
        </button>
      </form>

      <div className={styles.footer}>
        <p className={styles.footerText}>Or reach out directly</p>
        <SocialLinks />
      </div>
    </dialog>
  );
}
