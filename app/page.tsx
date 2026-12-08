import About from '@/components/home/About';
import ApplyForm from '@/components/home/ApplyForm';
import Estimator from '@/components/home/Estimator';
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
      <Estimator />
      <Network />
      <ApplyForm />
    </main>
  );
}
