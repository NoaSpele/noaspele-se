"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContact } from "./ContactProvider";
import styles from "./Header.module.css";

const navLinks = [
  { href: "/cv", label: "CV" },
  { href: "/projects", label: "Projects" },
];

export function Header() {
  const pathname = usePathname();
  const { openContact } = useContact();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Noa Spele
        </Link>

        <nav className={styles.nav}>
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                pathname === href ? styles.navLinkActive : styles.navLink
              }
            >
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openContact}
            className={styles.contactButton}
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
