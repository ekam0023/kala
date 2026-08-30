import { Archivo_Black, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const archivo = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Kala Electrical Store — Electricals, Electronics & Everything In Between',
  description:
    'Kala Electrical Store — your neighbourhood shop for TVs, ACs, kitchen appliances, wiring, lighting and audio. Genuine brands, honest prices, real service.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
