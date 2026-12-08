import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'Gantungan Kenangan — Nama Kecil, Kenangan Besar.',
  description:
    'Gantungan kunci custom nama yang dibuat khusus untukmu, serta bahan-bahan DIY untuk membuatnya sendiri. Pesan mudah lewat WhatsApp.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={playfair.variable + ' ' + jakarta.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
