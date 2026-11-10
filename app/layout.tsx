import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata = {
  title: "Ernesisera — Software, Digital Solutions & Technology Insights",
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
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}