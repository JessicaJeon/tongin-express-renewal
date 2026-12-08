import { ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import { COMING_SOON } from '@/content/subpage';

/** "콘텐츠 준비 중" 안내 — 3단계에서 페이지 내용이 채워지면 이 컴포넌트를 빼면 된다 */
export default function ComingSoon() {
  return (
    <section className="hanji-texture py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-ink/10 bg-white px-6 py-12 text-center sm:px-12">
          <div className="seal mx-auto" aria-hidden="true">
            準
          </div>
          <p className="mt-8 text-xs font-semibold tracking-[0.25em] text-bronze">{COMING_SOON.label}</p>
          <h2 className="mt-3 font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">{COMING_SOON.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-700">{COMING_SOON.description}</p>
          <Button href="/" variant="outline" className="mt-8 px-6 py-3 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {COMING_SOON.homeLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
