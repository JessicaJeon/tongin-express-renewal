import type { Metadata } from 'next';
import About from '@/components/home/About';
import ApplyForm from '@/components/home/ApplyForm';
import BlogLatest from '@/components/home/BlogLatest';
import Estimator from '@/components/home/Estimator';
import { isAiEnabled } from '@/lib/ai/client';
import Hero from '@/components/home/Hero';
import Network from '@/components/home/Network';
import Services from '@/components/home/Services';
import JsonLd from '@/components/seo/JsonLd';
import { organizationJsonLd } from '@/lib/seo/jsonld';

// 홈 — title·description 은 layout 기본값, canonical 만 지정
export const metadata: Metadata = { alternates: { canonical: '/' } };

/** 홈 — 원본: _legacy/index.html <main id="top"> */
export default function Home() {
  return (
    <main id="top">
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <About />
      <Services />
      <Estimator aiEnabled={isAiEnabled()} />
      <Network />
      {/* 네이버 블로그 최신 글 3개 (원본 프로토타입에는 없음 — 기존 사이트 홈 구성 참고) */}
      <BlogLatest />
      <ApplyForm />
    </main>
  );
}
