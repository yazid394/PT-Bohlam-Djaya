import type { Metadata } from "next";
import "./globals.css";
import { fontBody, fontDisplay, fontMono } from "@/lib/fonts";
import { createMetadata } from "@/lib/metadata";
import { id } from "@/data/dictionaries/id";

export const metadata: Metadata = {
  ...createMetadata({
    title: id.meta.title,
    description: id.meta.description,
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}>
      <body className="bg-mist text-text-dark antialiased">{children}</body>
    </html>
  );
}
