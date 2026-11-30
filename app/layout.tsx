import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://uae.ielts-vibe.com"),
  title: {
    default: "IELTS Preparation UAE | Private Online Classes from AED 49 - Vibe IELTS",
    template: "%s | Vibe IELTS UAE",
  },
  description:
    "Join online IELTS Academic, General Training and UKVI preparation across the UAE. Private 1-on-1 classes from AED 49. Book your free diagnostic assessment.",
  keywords: [
    "IELTS preparation UAE",
    "IELTS coaching UAE",
    "online IELTS classes UAE",
    "IELTS training UAE",
    "IELTS private tutor UAE",
    "IELTS course fees UAE",
    "IELTS Academic UAE",
    "IELTS General Training Dubai",
    "IELTS UKVI UAE",
    "IELTS classes Abu Dhabi",
    "IELTS test booking UAE"
  ],
  authors: [{ name: "Vibe Training" }],
  creator: "Vibe Training",
  publisher: "Vibe Training",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://uae.ielts-vibe.com",
    title: "IELTS Preparation UAE | Private Online Classes from AED 49",
    description:
      "Join online IELTS Academic, General Training and UKVI preparation across the UAE. Private 1-on-1 classes from AED 49. Book a free assessment.",
    siteName: "Vibe IELTS UAE",
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Preparation UAE | Private Classes from AED 49",
    description:
      "Private 1-on-1 online IELTS coaching and official exam guidance across Dubai, Abu Dhabi & all UAE emirates.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-white text-navy-900 selection:bg-sky-100 selection:text-sky-900">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton floating />
      </body>
    </html>
  );
}
