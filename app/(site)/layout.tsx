import { ContactProvider } from "@/components/ContactProvider";
import { Header } from "@/components/Header";
import styles from "./layout.module.css";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ContactProvider>
      <Header />
      <main className={styles.main}>{children}</main>
    </ContactProvider>
  );
}
