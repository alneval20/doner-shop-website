import type { Metadata } from 'next';
import { Inter, Anton } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Öncü Döner - Lezzetin Öncüsü',
  description: 'Modern ve lezzetli döner deneyimi. Öncü Döner\'in eşsiz lezzetlerini keşfedin.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${anton.variable}`}>
      <body className="font-sans antialiased bg-[#fdfcfb] text-[#1a1a1a]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
