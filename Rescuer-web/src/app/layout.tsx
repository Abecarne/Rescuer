import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';

const inter = Inter({ subsets: ['latin'] });

// Force dynamic rendering to avoid SSR issues with client components
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Rescuer - Retrouvez les animaux perdus',
  description:
    'Plateforme collaborative pour signaler et retrouver les animaux perdus ou errants.',
  keywords: ['animaux perdus', 'chien perdu', 'chat perdu', 'animaux errants', 'rescue'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
