import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Analytics | KKM Unggulan Fakultatif',
  description: 'Analisis tampilan halaman secara real-time.',
  keywords: ['analytics', 'page views', 'statistics', 'traffic', 'terravera', 'kkm unggulan', 'sukodadi'],
  openGraph: {
    title: 'Analytics | KKM Unggulan Fakultatif',
    description: 'Analisis tampilan halaman secara real-time.',
    type: 'website',
    url: 'https://terravera.com/analytics',
  },
};

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
