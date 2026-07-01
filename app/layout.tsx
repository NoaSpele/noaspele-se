import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noa Spele",
  description: "Personal website at noaspele.se",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
