import About from '@/components/home/About';
import ApplyForm from '@/components/home/ApplyForm';
import BlogLatest from '@/components/home/BlogLatest';
import Estimator from '@/components/home/Estimator';
import { isAiEnabled } from '@/lib/ai/client';
import Hero from '@/components/home/Hero';
import Network from '@/components/home/Network';
import Services from '@/components/home/Services';

/** 홈 — 원본: _legacy/index.html <main id="top"> */
export default function Home() {
  return (
    <main id="top">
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
