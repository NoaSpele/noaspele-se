import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Admin",
  robots: { index: false },
};

export default function AdminContactPage() {
  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Contact</h1>
        <p className="pageSubtitle">
          Manage contact details and inbound messages.
        </p>
      </header>
    </div>
  );
}
