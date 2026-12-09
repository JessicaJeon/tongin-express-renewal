/** JSON-LD 출력 — `<` 를 이스케이프해 스크립트 주입을 막는다 (Next.js JSON-LD 가이드 방식) */
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }} />;
}
