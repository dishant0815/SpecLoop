import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpecLoop: meeting notes to a versioned PRD",
  description:
    "SpecLoop reads meeting notes, proposes PRD changes that quote their source, and lets the PM accept, edit or reject each one. Portfolio project on fictional data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
