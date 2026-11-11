import { Inter, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata = {
  title: {
    default: "Ernesisera — Software, Digital Solutions & Technology Insights",
    template: "%s | Ernesisera",
  },
  description:
    "We build digital solutions that help businesses grow. Web development, custom software, e-commerce, school systems, and final year project support in Nigeria.",
  metadataBase: new URL("https://ernesisera.vercel.app"),
  openGraph: {
    title: "Ernesisera — Software, Digital Solutions & Technology Insights",
    description:
      "Digital solutions for Nigerian businesses. Websites, custom software, final year projects, and technology insights.",
    url: "https://ernesisera.vercel.app",
    siteName: "Ernesisera",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Ernesisera Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ernesisera — Software, Digital Solutions & Technology Insights",
    description: "Digital solutions for Nigerian businesses.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased bg-dot-grid flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}