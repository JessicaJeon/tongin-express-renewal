import Reveal from '@/components/ui/Reveal';
import FaqList from './FaqList';
import Section, { type SectionBaseProps } from './Section';

export type FaqItem = {
  q: string;
  /** 문단은 빈 줄(

)로 구분 */
  a: string;
  /** 답변 아래 링크 (예: 피해보상규정) */
  link?: { label: string; href: string };
  /** 질문 앞 분류 표시 (선택) */
  tag?: string;
};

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

/** FAQPage 구조화 데이터 — 확정된 답변만 넘길 것 */
export function FaqJsonLd({ items }: { items: readonly FaqItem[] }) {
  if (items.length === 0) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />;
}

/** 자주 묻는 질문 아코디언 + FAQPage JSON-LD */
export default function FaqAccordion({ items, jsonLd = true, tone = 'white', ...heading }: FaqAccordionProps) {
  return (
    <Section tone={tone} align="center" {...heading}>
      <Reveal className="mx-auto max-w-3xl">
        <FaqList items={items} dark={tone === 'dark'} />
      </Reveal>
      {jsonLd && <FaqJsonLd items={items} />}
    </Section>
  );
}
