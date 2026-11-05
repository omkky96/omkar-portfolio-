import type { Metadata } from "next";
import "./globals.css";
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://omkky96.github.io";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: "Omkar Tekale | Excel & AI Data Specialist | Web Research & Data Management",
  description: "Omkar Tekale offers Excel data management, web research, lead generation support and AI-assisted research for clients worldwide.",
  openGraph: { title: "Omkar Tekale | Excel & AI Data Specialist", description: "Accurate Excel, research and data work for clients.", type: "website", url },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
