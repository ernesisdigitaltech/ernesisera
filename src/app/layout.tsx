import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CurrencyProvider } from '@/context/CurrencyContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import NativeCapacitorBridge from '@/components/NativeCapacitorBridge'; // <-- ADDED
import NetworkStatusBanner from '@/components/NetworkStatusBanner';       // <-- ADDED
import MobileBottomNav from '@/components/MobileBottomNav';               // <-- ADDED

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://ernesisera.vercel.app'
  ),
  title: 'Ernesisera | Websites & Web Apps by Ernesis Digital Tech',
  description:
    'Solo web developer building responsive, animated, high-converting websites across all industries. Powered by Ernesis Digital Tech (CAC).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">
        <NativeCapacitorBridge />  {/* ADDED */}
        <NetworkStatusBanner />    {/* ADDED */}

        <CurrencyProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            {/* CHANGED: pb-20 md:pb-0 so content never hides behind MobileBottomNav */}
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </CurrencyProvider>

        <MobileBottomNav /> {/* ADDED */}
      </body>
    </html>
  );
}