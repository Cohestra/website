import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://cohestra.dev"),
  title: "Cohestra — Data doesn't just move here. It drives everything.",
  description: "Cohestra DataFlow is a visual, durable data pipeline platform powered by Go and Temporal, with AI-assisted authoring and an open core.",
  openGraph: {
    title: "Cohestra — Data doesn't just move here. It drives everything.",
    description: "A visual, durable data pipeline platform powered by Go and Temporal, with AI-assisted authoring and an open core.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cohestra — Visual, durable data pipelines" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cohestra DataFlow",
    description: "A visual, durable data pipeline platform powered by Go and Temporal.",
    images: ["/og.png"],
  },
  alternates: {
    canonical: "/",
  },
  icons: { icon: "/favicon.svg?v=2" },
};

export const viewport = { themeColor: "#f5f5f7" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
