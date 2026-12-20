import type { Metadata } from 'next';
import { Chakra_Petch, Noto_Sans_Thai, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/lib/store-context';

const chakraPetch = Chakra_Petch({
  subsets: ['latin', 'thai'],
  weight: ['500', '600', '700'],
  variable: '--font-chakra-petch',
  display: 'swap',
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ['latin', 'thai'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-thai',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MU-FAC — อะไหล่แต่งมอเตอร์ไซค์สมรรถนะสูง',
  description:
    'อะไหล่แต่ง CNC 5 แกน อลูมิเนียมซีรี่ย์ 7 มาตรฐานโรงงานไทย ตรงรุ่น Lead 125 / Giorno+ / PCX 160 / Wave 125i / Mio / Fino จัดจำหน่ายร่วมกับ บริษัท วีไบค์',
  openGraph: {
    title: 'MU-FAC — อะไหล่แต่งมอเตอร์ไซค์สมรรถนะสูง',
    description:
      'อะไหล่แต่ง CNC 5 แกน อลูมิเนียมซีรี่ย์ 7 มาตรฐานโรงงานไทย พร้อมระบบจัดการสต็อก ออกบิล และวิเคราะห์ยอดขายครบวงจร',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MU-FAC — อะไหล่แต่งมอเตอร์ไซค์สมรรถนะสูง',
    description:
      'อะไหล่แต่ง CNC 5 แกน อลูมิเนียมซีรี่ย์ 7 มาตรฐานโรงงานไทย',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="th"
      className={`dark ${chakraPetch.variable} ${notoSansThai.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-dark-surface text-dark-on-surface antialiased min-h-screen" suppressHydrationWarning>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
