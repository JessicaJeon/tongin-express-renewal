/**
 * 개발용 일회성 스크립트 — 법적 문서 docx → content/legal/*.md
 *   node scripts/docx-to-md.mjs _docs/regulation.docx content/legal/regulation.md
 *
 * 원칙: 문장·조항 번호·표 내용은 한 글자도 바꾸지 않는다. 형식만 바꾼다.
 *  - 1행 1칸 표(제목 박스) → 첫 문단은 문서 제목(#), 나머지는 머리말 문단
 *  - 문단 전체가 굵은 글씨이고 "0n." / "제n장" / "제n조" 로 시작 → 제목(## / ### / ####)
 *  - 그 밖의 표 → GFM 표 (첫 행 = 머리글)
 *  - 문단 첫머리 "1." 은 마크다운 목록으로 바뀌지 않게 "1\." 로 이스케이프 (렌더 결과는 같음)
 * mammoth 는 devDependencies 에만 있다.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import mammoth from 'mammoth';

const [, , src, out] = process.argv;
if (!src || !out) {
  console.error('사용법: node scripts/docx-to-md.mjs <입력.docx> <출력.md>');
  process.exit(1);
}

const decode = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** <p> 안쪽 HTML → 마크다운 인라인 (굵게만 처리) */
function inline(html) {
  return decode(
    html.replace(/<strong>([\s\S]*?)<\/strong>/g, (_, t) => {
      // CommonMark: ** 바로 안쪽에 공백이 있으면 굵게가 안 되므로 공백은 ** 바깥으로 (글자는 그대로)
      const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/);
      return m[2] ? `${m[1]}**${m[2]}**${m[3]}` : t;
    }),
  ).replace(/<[^>]+>/g, '');
}

const plain = (html) => decode(html.replace(/<[^>]+>/g, ''));
const isAllBold = (html) => /^<strong>[\s\S]*<\/strong>$/.test(html.trim()) && !/<\/strong>[\s\S]+<strong>/.test(html);
const escapeStart = (md) => md.replace(/^(\d+)\.(\s)/, '$1\\.$2');
const cell = (html) => {
  const ps = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => inline(m[1]));
  return (ps.length ? ps.join('<br>') : inline(html)).replace(/\|/g, '\\|');
};

const { value: html, messages } = await mammoth.convertToHtml({ path: src });
if (messages.length) console.warn('mammoth 경고:', messages);

const lines = [];
const tokens = html.match(/<table>[\s\S]*?<\/table>|<p>[\s\S]*?<\/p>|<h\d>[\s\S]*?<\/h\d>/g) ?? [];

for (const tok of tokens) {
  if (tok.startsWith('<table>')) {
    const rows = [...tok.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map((c) => c[1]));
    if (rows.length === 1 && rows[0].length === 1) {
      // 제목 박스 → 문서 제목 + 머리말
      const ps = [...rows[0][0].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => m[1]);
      ps.forEach((p, i) => lines.push(i === 0 ? `# ${plain(p)}` : escapeStart(inline(p)), ''));
      continue;
    }
    const [head, ...body] = rows;
    lines.push(`| ${head.map(cell).join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`);
    body.forEach((r) => lines.push(`| ${r.map(cell).join(' | ')} |`));
    lines.push('');
    continue;
  }
  const inner = tok.replace(/^<(p|h\d)>|<\/(p|h\d)>$/g, '');
  const text = plain(inner);
  if (isAllBold(inner)) {
    if (/^0\d\.\s/.test(text)) { lines.push(`## ${text}`, ''); continue; }
    if (/^제\d+장\s/.test(text)) { lines.push(`### ${text}`, ''); continue; }
    if (/^제\d+조\(/.test(text)) { lines.push(`#### ${text}`, ''); continue; }
  }
  lines.push(escapeStart(inline(inner)), '');
}

const front = [
  '---',
  `# 원본: ${src} (scripts/docx-to-md.mjs 로 변환 — 본문 문장은 원본 그대로)`,
  '# TODO: 공식 시행일 확인 필요 — 원본에 시행일이 없어 "게시 기준일"로 표시 중. 확인되면 날짜만 바꾼다',
  'postedDate: "2026-12-08"',
  '---',
  '',
].join('\n');

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, front + lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n', 'utf8');
console.log(`완료: ${out} (${tokens.length}개 블록)`);
