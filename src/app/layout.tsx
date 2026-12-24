import type { Metadata, Viewport } from 'next';
import '@fontsource/great-vibes/400.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/orbitron/500.css';
import '@fontsource/orbitron/800.css';
import './globals.css';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
  title: 'Para Paul ✨',
  description: 'Tienes algo esperándote.',
  openGraph: { title: 'Para Paul ✨', description: 'Tienes algo esperándote.', type: 'website', locale: 'es_PE' },
  // Contiene fotos personales: que no aparezca en buscadores
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#03050a' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
