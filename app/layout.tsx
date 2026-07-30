import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://cohestra.dev"),
  title: "Cohestra — Open data systems. Built to move.",
  description: "Cohestra DataFlow turns intent into durable visual pipelines. Cohestra Control Plane operates Apache Flink as a separate open-source product.",
  openGraph: {
    title: "Cohestra — Open data systems. Built to move.",
    description: "Two independent open-source products: DataFlow for visual data pipelines and Control Plane for Apache Flink operations.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Cohestra — Open data systems. Built to move.",
    description: "DataFlow and Cohestra Control Plane: two independent open-source data products.",
  },
  alternates: {
    canonical: "/",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#07101f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
