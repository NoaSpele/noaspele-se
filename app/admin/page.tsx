import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false },
};

export default function AdminDashboardPage() {
  return (
    <div className="page">
      <header className="pageHeader">
        <h1 className="pageTitle">Dashboard</h1>
        <p className="pageSubtitle">Overview and quick actions.</p>
      </header>
    </div>
  );
}
