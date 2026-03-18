import type { CSSProperties } from 'react';

import type { Metadata } from 'next';
import { Baloo_2, Jua, Noto_Sans_KR } from 'next/font/google';

import { designTokenCssVariables } from '@/design/tokens';

import './globals.css';

const displayFont = Jua({
  subsets: ['latin'],
  variable: '--font-display',
  weight: '400',
});

const labelFont = Baloo_2({
  subsets: ['latin'],
  variable: '--font-label',
  weight: ['600', '700'],
});

const bodyFont = Noto_Sans_KR({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: {
    default: '이웃집수달',
    template: '%s | 이웃집수달',
  },
  description: '수달 체험, 방문 정보, 동물 친구들을 한곳에서 만나는 이웃집수달 홈페이지',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body
        className={`${displayFont.variable} ${labelFont.variable} ${bodyFont.variable} antialiased`}
        style={designTokenCssVariables as CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}
