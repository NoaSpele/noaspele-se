"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import styles from "./Header.module.css";

const navLinks = [
  { href: "/admin/cv", label: "CV" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/contact", label: "Contact" },
  { href: "/admin/economy", label: "Economy" },
];

export function AdminHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/admin" className={styles.logo}>
          Admin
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
          <form action={logoutAction}>
            <button type="submit" className={styles.contactButton}>
              Log out
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
