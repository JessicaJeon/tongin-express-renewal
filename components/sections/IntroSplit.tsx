import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import SiteImage, { type ImageSpec } from '@/components/ui/SiteImage';
import Section, { type SectionBaseProps } from './Section';

export type IntroAction = { label: string; href: string; external?: boolean };

export type IntroSplitProps = SectionBaseProps & {
  /** 본문 문단 */
  body: readonly string[];
  image: ImageSpec;
  /** true 면 이미지가 왼쪽 */
  reverse?: boolean;
  /** 본문 아래 짧은 강조 목록 */
  points?: readonly string[];
  actions?: readonly IntroAction[];
};

/** 텍스트 + 이미지 2단 (모바일은 텍스트 → 이미지 순) */
export default function IntroSplit({ id, tone = 'white', label, title, body, image, reverse, points, actions }: IntroSplitProps) {
  const dark = tone === 'dark';
  return (
    <Section id={id} tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={reverse ? 'lg:order-2' : undefined}>
          {title && (
            <SectionTitle label={label ?? ''} title={title} tone={dark ? 'dark' : 'light'} />
          )}
          <div className={`mt-6 space-y-4 text-[15px] leading-[1.85] ${dark ? 'text-white/70' : 'text-ink-700'}`}>
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {points && points.length > 0 && (
            <ul className="mt-6 space-y-2.5">
              {points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[15px]">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dark ? 'bg-bronze-light' : 'bg-bronze'}`} aria-hidden="true" />
                  {pt}
                </li>
              ))}
            </ul>
          )}
          {actions && actions.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((a, i) => (
                <Button
                  key={a.href}
                  href={a.href}
                  external={a.external}
                  variant={i === 0 ? 'primary' : dark ? 'outlineDark' : 'outline'}
                  className="px-6 py-3.5 text-[14px]"
                >
                  {a.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  {a.external && <span className="sr-only">(새 창)</span>}
                </Button>
              ))}
            </div>
          )}
        </Reveal>
        <Reveal delay={0.12} className={reverse ? 'lg:order-1' : undefined}>
          <SiteImage image={image} sizes="(min-width: 1024px) 50vw, 100vw" className="rounded-[28px]" />
        </Reveal>
      </div>
    </Section>
  );
}
