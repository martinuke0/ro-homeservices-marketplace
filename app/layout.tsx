import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Servicii Casa Romania',
  description: 'Gaseste profesionisti de incredere pentru curatenie, reparatii si imbunatatiri casa',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
