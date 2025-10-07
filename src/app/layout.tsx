import type { Metadata } from 'next';
import Header from './component/Header';
import Footer from './component/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'FormaGest',
  description: 'Gestion administrative scolaire',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col font-inter">
        <Header />
        <main className="flex-grow p-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
