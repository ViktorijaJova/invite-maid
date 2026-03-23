import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A special question just for you 🌸",
  description: "Open me...",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
