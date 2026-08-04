import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://cohestra.dev"),
  title: "Cohestra — DataFlow: pipelines that resume, not restart",
  description: "DataFlow is a durable, visual data pipeline platform on Go + Temporal. Crashes resume instead of restarting — with lineage, monitoring, and audit built in. Open core, self-hostable.",
  openGraph: {
    title: "Cohestra — DataFlow: pipelines that resume, not restart",
    description: "DataFlow is a durable, visual data pipeline platform on Go + Temporal. Crashes resume instead of restarting — with lineage, monitoring, and audit built in. Open core, self-hostable.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cohestra — Visual, durable data pipelines" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cohestra — DataFlow: pipelines that resume, not restart",
    description: "DataFlow is a durable, visual data pipeline platform on Go + Temporal. Crashes resume instead of restarting — with lineage, monitoring, and audit built in. Open core, self-hostable.",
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
