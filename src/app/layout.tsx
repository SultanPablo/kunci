import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/SEO/StructuredData";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "Ahli Kunci Kupang Terbaik | Duplikat Kunci Mobil & Motor 24 Jam",
  description: "Layanan ahli kunci Kupang terdekat. Duplikat kunci rumah, motor, immobilizer, smartkey, keyless mobil. Panggilan 24 jam proses cepat <15 menit.",
  keywords: ["ahli kunci kupang", "tukang kunci kupang", "duplikat kunci kupang", "immobilizer kupang", "smartkey kupang"],
  openGraph: {
    title: "Ahli Kunci Kupang Terbaik | Duplikat Kunci Mobil & Motor 24 Jam",
    description: "Layanan ahli kunci Kupang terdekat. Panggilan 24 jam.",
    url: "https://kunci-kupang.vercel.app", // Placeholder, useful for OG
    siteName: "Ahli Kunci Kupang",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
