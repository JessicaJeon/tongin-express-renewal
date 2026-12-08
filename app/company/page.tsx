import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import ColorPalette from '@/components/sections/ColorPalette';
import FeatureGrid from '@/components/sections/FeatureGrid';
import InfoPanel from '@/components/sections/InfoPanel';
import IntroSplit from '@/components/sections/IntroSplit';
import ProcessSteps from '@/components/sections/ProcessSteps';
import Section from '@/components/sections/Section';
import StatBand from '@/components/sections/StatBand';
import TabNav from '@/components/sections/TabNav';
import Timeline from '@/components/sections/Timeline';
import Reveal from '@/components/ui/Reveal';
import SiteImage from '@/components/ui/SiteImage';
import { BRANDS, CENTURY, COMPANY_PAGE, COMPANY_TABS, HISTORY, IDENTITY, LOCATION, STORY, VALUES } from '@/content/pages/company';
import { pageMetadata } from '@/lib/nav';

const PATH = '/company';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: COMPANY_PAGE.description,
  openGraph: { ...base.openGraph, description: COMPANY_PAGE.description },
};

/** /company — 회사소개 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={COMPANY_PAGE.lead} image={COMPANY_PAGE.heroImage} />
      <TabNav items={COMPANY_TABS} label="회사소개 목차" />

      {/* 시작 이야기 */}
      <IntroSplit id="story" tone="hanji" {...STORY} />

      {/* CI · BI — 정체성 문구 + 호작도 심볼 */}
      <Section id="identity" tone="white" label={IDENTITY.label} title={IDENTITY.title} description={IDENTITY.description} align="center">
        <div className="grid items-center gap-10 rounded-[32px] border border-ink/10 bg-hanji p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <Reveal>
            <SiteImage image={IDENTITY.symbol.image} sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-[28px] bg-white" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-semibold tracking-[0.25em] text-bronze">{IDENTITY.symbol.label}</p>
            <h3 className="mt-3 whitespace-pre-line font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">{IDENTITY.symbol.title}</h3>
            <div className="mt-5 space-y-4 text-[15px] leading-[1.85] text-ink-700">
              {IDENTITY.symbol.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <h3 className="mb-6 mt-16 font-serif text-2xl font-bold">{IDENTITY.colorsTitle}</h3>
        <ColorPalette colors={IDENTITY.colors} />
        <p className="mt-4 text-[13px] text-ink-700/70">{IDENTITY.colorsNote}</p>
      </Section>

      {/* 브랜드 아키텍처 */}
      <FeatureGrid id="brands" tone="hanji" label={BRANDS.label} title={BRANDS.title} description={BRANDS.description} items={BRANDS.items} columns={3} />

      {/* 브랜드 가치 */}
      <FeatureGrid
        id="values"
        tone="white"
        label={VALUES.label}
        title={VALUES.title}
        description={VALUES.slogan}
        items={VALUES.items}
        columns={3}
      />

      {/* 100년의 여정 — 4세대 + 지표 */}
      <ProcessSteps id="century" tone="hanji" label={CENTURY.label} title={CENTURY.title} description={CENTURY.description} steps={CENTURY.generations} />
      <StatBand label="BY THE NUMBERS" title={CENTURY.statsTitle} stats={CENTURY.stats} />

      {/* 연혁 */}
      <Timeline id="history" tone="white" label={HISTORY.label} title={HISTORY.title} items={HISTORY.items} />

      {/* 오시는 길 */}
      <InfoPanel id="location" tone="hanji" label={LOCATION.label} title={LOCATION.title} rows={LOCATION.rows} actions={LOCATION.actions} />

      <PageCta />
    </main>
  );
}
