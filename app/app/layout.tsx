import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KRKDL Radio - Alternative Web Radio 24/7",
  description: "KRKDL Radio - An alternative web radio streaming 24/7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
