import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zentryx Nexus",
  description:
    "Zentryx Nexus is an AI and data engineering company in Hillsboro, Oregon focused on intelligent systems, enterprise modernization, and scalable software solutions.",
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