import type { Metadata } from "next";
import "./globals.css";

const title = "Export Sales AI Agent | Omni-Channel Outreach";
const description = "AI-driven outreach cockpit for export businesses to manage LinkedIn, WhatsApp, and Gmail conversations in one place.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://agentic-719f9f0c.vercel.app",
    siteName: "Export Sales AI Agent",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
