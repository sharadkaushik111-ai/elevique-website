import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elevique — AI-Powered Packages",
  description: "Cutting-edge solutions designed to elevate your brand, powered by AI.",
  keywords: "AI, packages, brand elevation, digital solutions",
  authors: [{ name: "Elevique" }],
  viewport: "width=device-width, initial-scale=1",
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
