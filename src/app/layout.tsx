import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Letter Editor Prototype",
  description: "Tiptap-based letter editor prototype with tokens and signatures.",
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
