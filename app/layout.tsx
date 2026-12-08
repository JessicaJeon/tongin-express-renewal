import type { Metadata } from 'next';
import { Noto_Serif_KR } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingCta from '@/components/layout/FloatingCta';
import { isAiEnabled } from '@/lib/ai/client';
import './globals.css';

// 제목·한자 넘버링용 명조. 한글 subset은 preload 대상이 아니라 preload: false (next/font 문서 기준)
const notoSerifKR = Noto_Serif_KR({
  weight: ['400', '500', '600', '700', '900'],
  display: 'swap',
  preload: false,
  variable: '--font-noto-serif-kr',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tonginexp.com'),
  title: {
    default: '통인익스프레스 | 100년의 신뢰, 한국 최초 포장이사 — 프리미엄을 위한 프리미엄',
    // 하위 페이지: pageMetadata() 의 title 이 '%s' 자리에 들어감
    template: '%s | 통인익스프레스',
  },
  description:
    'Since 1924. 통인익스프레스 — 포장·운송·배치·7일 무상 사후관리까지 단 하나의 베테랑 전담팀이 끝까지 책임집니다.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={notoSerifKR.variable}>
      <head>
        {/* 본문 폰트 Pretendard Variable — 한글 dynamic subset CDN (원본과 동일) */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      {/* 모바일 하단 고정 바(h-16 + safe-area)가 본문 끝을 가리지 않도록 여백 */}
      <body className="bg-hanji pb-[calc(4rem+env(safe-area-inset-bottom))] text-ink md:pb-0 print:bg-white print:pb-0">
        <Header />
        {children}
        <Footer />
        <FloatingCta aiEnabled={isAiEnabled()} />
      </body>
    </html>
  );
}
