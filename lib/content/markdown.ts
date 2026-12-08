import { marked } from 'marked';

/**
 * 게시판 본문 마크다운 → HTML (서버 전용, 클라이언트 번들에 들어가지 않음)
 * - 페이지 h1 은 SubHero, 글 제목은 h2 이므로 본문 제목은 한 단계 내린다 (## → h3)
 * - 표는 모바일 가로 스크롤 영역으로 감싼다
 *
 * TODO: CMS 로 바꿔 외부 입력을 받게 되면 HTML 정화(sanitize) 추가 — 지금은 저장소 안의 신뢰된 파일만 렌더링
 */
export function renderMarkdown(md: string): string {
  const html = marked.parse(md, { async: false, gfm: true }) as string;
  return html
    .replace(/<(\/?)h([1-5])>/g, (_, slash: string, lv: string) => `<${slash}h${Math.min(Number(lv) + 1, 6)}>`)
    .replace(/<table>/g, '<div class="board-table" role="region" aria-label="표 — 좁은 화면에서는 가로로 스크롤" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
}

/** 마크다운 → 메타 설명용 평문 요약 (표 구분선·기호 제거) */
export function excerpt(md: string, max = 110): string {
  const text = md
    .replace(/^\|?\s*-{3,}.*$/gm, ' ')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
