import Reveal from '@/components/ui/Reveal';
import FaqList from './FaqList';
import Section, { type SectionBaseProps } from './Section';

export type FaqItem = { q: string; a: string };

export type FaqAccordionProps = SectionBaseProps & {
  items: readonly FaqItem[];
  /**
   * FAQPage 구조화 데이터(JSON-LD) 출력 여부.
   * 답변이 초안(TODO)인 동안은 false — 검색 결과에 확정되지 않은 답이 노출되지 않게.
   */
  jsonLd?: boolean;
};

/** JSON 을 <script> 안에 안전하게 넣기 (</script> 차단) */
const safeJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

/** 자주 묻는 질문 아코디언 + FAQPage JSON-LD */
export default function FaqAccordion({ items, jsonLd = true, tone = 'white', ...heading }: FaqAccordionProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
  return (
    <Section tone={tone} align="center" {...heading}>
      <Reveal className="mx-auto max-w-3xl">
        <FaqList items={items} dark={tone === 'dark'} />
      </Reveal>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />}
    </Section>
  );
}
