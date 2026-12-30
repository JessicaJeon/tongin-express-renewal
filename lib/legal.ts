import { readFileSync } from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/**
 * 법적 문서(약관·규정·개인정보) — content/legal/*.md 를 읽어 HTML 과 목차로 변환.
 * 개정되면 md 파일만 교체한다 (본문 문장은 원본 그대로, 형식만 마크다운).
 *
 * fs.readFileSync 는 요청과 무관한 "예측 가능한 값"이라 프리렌더 때 정적 셸에 포함된다
 * (node_modules/next/dist/docs/app/getting-started/caching.md) — 'use cache' 불필요.
 * marked 는 서버에서만 실행되므로 클라이언트 번들에 들어가지 않는다.
 */

export type LegalSlug = 'regulation' | 'privacy';

export type LegalVersion = { label: string; href: string };

type LegalSource = {
  /** content/legal/ 안의 파일 이름 */
  file: string;
  /** 이전 버전 목록 — 개정 시 이전 md 를 보관하고 여기에 추가 (지금은 비어 있음) */
  previousVersions: readonly LegalVersion[];
};

const LEGAL_SOURCES: Record<LegalSlug, LegalSource> = {
  regulation: { file: 'regulation.md', previousVersions: [] },
  privacy: { file: 'privacy.md', previousVersions: [] },
};

/** level 2: 01·02·03 구분, 3: 제n장, 4: 제n조 (md 의 #, ##, ### , #### 기준) */
export type LegalHeading = { id: string; level: 2 | 3 | 4; text: string };

export type LegalDoc = {
  title: string;
  /** 게시 기준일 (YYYY-MM-DD) — 공식 시행일 확인 전까지 사용 */
  postedDate: string;
  html: string;
  toc: LegalHeading[];
  previousVersions: readonly LegalVersion[];
};

const decode = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const stripTags = (s: string) => decode(s.replace(/<[^>]+>/g, '')).trim();

function parseFrontmatter(src: string): { data: Record<string, string>; body: string } {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return { data: {}, body: src };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (line.trim().startsWith('#')) continue; // 주석 (TODO 등)
    const kv = line.match(/^(\w+):\s*"?(.*?)"?\s*$/);
    if (kv) data[kv[1]] = kv[2];
  }
  return { data, body: src.slice(m[0].length) };
}

/** 제목 문구로 앵커 id 생성 — 01. → section-1, 제2장 → chapter-2, 제14조 → article-14 */
function headingId(text: string, fallback: number): string {
  const sec = text.match(/^0?(\d+)\.\s/);
  if (sec) return `section-${sec[1]}`;
  const ch = text.match(/^제(\d+)장/);
  if (ch) return `chapter-${ch[1]}`;
  const art = text.match(/^제(\d+)조/);
  if (art) return `article-${art[1]}`;
  return `heading-${fallback}`;
}

export function getLegalDoc(slug: LegalSlug): LegalDoc {
  const source = LEGAL_SOURCES[slug];
  // 경로를 content/legal 로 고정해 빌드 추적 범위를 좁힌다 (프로젝트 전체 추적 경고 방지)
  const raw = readFileSync(path.join(process.cwd(), 'content', 'legal', source.file), 'utf8');
  const { data, body } = parseFrontmatter(raw);

  const rendered = marked.parse(body, { async: false, gfm: true }) as string;

  let title = '';
  const toc: LegalHeading[] = [];
  let n = 0;
  const html = rendered
    // 제목: 페이지 h1 은 SubHero 이므로 한 단계씩 내린다 (# → h2 …) + 앵커 id
    .replace(/<h([1-4])>([\s\S]*?)<\/h\1>/g, (_, lv: string, inner: string) => {
      const level = Number(lv);
      const text = stripTags(inner);
      if (level === 1) {
        title = text;
        return `<h2 class="legal-title">${inner}</h2>`;
      }
      const id = headingId(text, ++n);
      toc.push({ id, level: level as 2 | 3 | 4, text });
      return `<h${level + 1} id="${id}">${inner}</h${level + 1}>`;
    })
    // 표: 모바일 가로 스크롤 영역 (키보드로도 스크롤되게 tabindex)
    .replace(/<table>/g, '<div class="legal-table" role="region" aria-label="표 — 좁은 화면에서는 가로로 스크롤" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>');

  return { title, postedDate: data.postedDate ?? '', html, toc, previousVersions: source.previousVersions };
}
