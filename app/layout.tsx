import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorTracker from '@/components/CursorTracker';
import ScrollReveal from '@/components/ScrollReveal';
import ToastContainer from '@/components/Toast';

export const metadata: Metadata = {
  title: 'Miel — Artisan Patisserie & Bakehouse',
  description: 'A small bakehouse making bread, pastry and cake by hand. Slow-fermented, seasonal, baked before dawn.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <CursorTracker />
          <ScrollReveal />
          <ToastContainer />
          <Navbar />
          <main className="page-enter">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
