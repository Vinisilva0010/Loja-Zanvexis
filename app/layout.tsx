import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/contexts/AppContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Zanvexis Tech Store - Sua Loja de Tecnologia',
  description: 'Encontre os melhores gadgets, eletrônicos e acessórios tech com preços competitivos. Smartphones, laptops, gaming, áudio e muito mais.',
  keywords: 'tecnologia, gadgets, eletrônicos, smartphones, laptops, gaming, áudio, acessórios tech',
  authors: [{ name: 'Zanvexis Tech Store' }],
  creator: 'Zanvexis',
  publisher: 'Zanvexis Tech Store',
  robots: 'index, follow',
  metadataBase: new URL('https://zanvexis-tech.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://zanvexis-tech.vercel.app',
    title: 'Zanvexis Tech Store - Sua Loja de Tecnologia',
    description: 'Encontre os melhores gadgets, eletrônicos e acessórios tech com preços competitivos.',
    siteName: 'Zanvexis Tech Store',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zanvexis Tech Store - Sua Loja de Tecnologia',
    description: 'Encontre os melhores gadgets, eletrônicos e acessórios tech com preços competitivos.',
    creator: '@zanvexis',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#a855f7',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={inter.className}>
        <AppProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}

