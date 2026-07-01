import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Economy — Admin",
  robots: { index: false },
};

export default function AdminEconomyPage() {
  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Economy</h1>
        <p className="pageSubtitle">Track income, expenses, and reports.</p>
      </header>
    </div>
  );
}
