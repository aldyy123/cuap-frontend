import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://cuap.id";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Cuap — Kenalan Lewat Suara",
    template: "%s | Cuap",
  },
  description:
    "Cuap adalah aplikasi kenalan berbasis audio untuk Gen-Z Indonesia. Ungkapkan dirimu lewat suara, bukan foto. Unduh sekarang!",
  keywords: [
    "cuap",
    "audio dating",
    "kenalan",
    "aplikasi kenalan",
    "gen-z",
    "indonesia",
    "social audio",
  ],
  authors: [{ name: "Cuap" }],
  creator: "Cuap",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: BASE_URL,
    siteName: "Cuap",
    title: "Cuap — Kenalan Lewat Suara",
    description:
      "Cuap adalah aplikasi kenalan berbasis audio untuk Gen-Z Indonesia. Ungkapkan dirimu lewat suara, bukan foto.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cuap — Kenalan Lewat Suara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cuap — Kenalan Lewat Suara",
    description:
      "Aplikasi kenalan berbasis audio untuk Gen-Z Indonesia. Ungkapkan dirimu lewat suara.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
