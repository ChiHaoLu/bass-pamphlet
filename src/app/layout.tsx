import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { appName, siteUrl } from '@/lib/shared';
import { Provider } from '@/components/provider';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: appName, template: `%s | ${appName}` },
  description: '個人 bass 練習筆記：學習路線、樂理、編曲手法、曲目與教學資源。',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-Hant-TW" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
