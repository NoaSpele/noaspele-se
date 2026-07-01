import type { Metadata } from "next";
import { AdminHeader } from "@/components/AdminHeader";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AdminHeader />
      <main className={styles.main}>{children}</main>
    </>
  );
}
