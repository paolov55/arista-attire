import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import { getUser } from '@/lib/queries';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'Arista Attire',
  description: 'Quiet luxury. Timeless silhouettes and considered fabrications.',
};

export default async function RootLayout({ children }) {
  const user = await getUser();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      style={{
        '--serif': `var(--font-cormorant), 'Didot', 'Times New Roman', serif`,
        '--sans': `var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif`,
      }}
    >
      <body>
        <Providers user={user}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
