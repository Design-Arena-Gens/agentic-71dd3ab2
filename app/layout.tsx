import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PDF Analysis Assistant",
  description: "Upload and analyze PDFs with AI-powered insights",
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
