import type { Metadata } from 'next';
import { Noto_Serif_KR } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingCta from '@/components/layout/FloatingCta';
import RevealScript from '@/components/layout/RevealScript';
import { isAiEnabled } from '@/lib/ai/client';
import { COMPANY } from '@/lib/company';
import { OG_DEFAULTS, SKIP_LINK } from '@/lib/nav';
import { isIndexable } from '@/lib/site';
import './globals.css';

// 제목·한자 넘버링용 명조. 한글 subset은 preload 대상이 아니라 preload: false (next/font 문서 기준)
const notoSerifKR = Noto_Serif_KR({
  // 실제 쓰는 굵기만 (본문 400 · 제목 700 · 강조 900)
  weight: ['400', '700', '900'],
  display: 'swap',
  preload: false,
  variable: '--font-noto-serif-kr',
});

export const metadata: Metadata = {
  verification: {
    google: '04baEWILbtie9KpipnCJ3ldrwybERiWM3vI7WoJUmgs',
  },
  metadataBase: new URL(COMPANY.url),
  title: {
    default: '통인익스프레스 | 100년의 신뢰, 한국 최초 포장이사 — 프리미엄을 위한 프리미엄',
    // 하위 페이지: pageMetadata() 의 title 이 '%s' 자리에 들어감
    template: '%s | 통인익스프레스',
  },
  description:
    'Since 1924. 통인익스프레스 — 포장·운송·배치·7일 무상 사후관리까지 단 하나의 베테랑 전담팀이 끝까지 책임집니다.',
  openGraph: { ...OG_DEFAULTS, url: '/' },
  twitter: { card: 'summary_large_image' },
  // 공개 전(미리보기·오픈 전 프로덕션)에는 검색엔진 수집 금지 — lib/site.ts
  ...(!isIndexable() && { robots: { index: false, follow: false } }),
  // 네이버 서치어드바이저 · 구글 서치콘솔 소유 확인 — 값이 있을 때만 출력 (.env.example)
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION && { google: process.env.GOOGLE_SITE_VERIFICATION }),
    ...(process.env.NAVER_SITE_VERIFICATION && { other: { 'naver-site-verification': process.env.NAVER_SITE_VERIFICATION } }),
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={notoSerifKR.variable}>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* 본문 폰트 Pretendard Variable — 한글 dynamic subset CDN (원본과 동일) */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      {/* 모바일 하단 고정 바(h-16 + safe-area)가 본문 끝을 가리지 않도록 여백 */}
      <body className="bg-hanji pb-[calc(4rem+env(safe-area-inset-bottom))] text-ink md:pb-0 print:bg-white print:pb-0">
        <a
          href={`#${SKIP_LINK.targetId}`}
          className="sr-only rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:outline-2 focus:outline-offset-2 focus:outline-bronze"
        >
          {SKIP_LINK.label}
        </a>
        <Header />
        <div id={SKIP_LINK.targetId} tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Footer />
        <RevealScript />
        <FloatingCta aiEnabled={isAiEnabled()} />
      </body>
    </html>
  );
}


