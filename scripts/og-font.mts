/**
 * 공유(OG) 이미지용 Noto Serif KR 서브셋 폰트를 만든다 (Google Fonts text= 서브셋, OFL 라이선스).
 * 사용: node scripts/og-font.mts   → assets/fonts/og-serif-700.ttf, og-serif-400.ttf
 * 메뉴 이름(lib/nav.ts)이나 content/og.ts 문구를 바꾸면 다시 실행한다.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { PAGES } from '../lib/nav.ts';

const text = [...Object.values(PAGES).map((p) => p.label), // content/og.ts 는 회사 정보를 가져다 쓰므로, 두 파일의 글자를 통째로 넣는다(여유분 포함)
  readFileSync('content/og.ts', 'utf8'),
  readFileSync('lib/company.ts', 'utf8'),
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ·—-|()&,.:/']
  .join('');
const chars = [...new Set(text.replace(/\s+/g, ' '))].filter((c) => c >= ' ').sort().join('');

for (const weight of [700, 400]) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@${weight}&text=${encodeURIComponent(chars)}`)).text();
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  if (!url) throw new Error(`폰트 주소를 찾지 못했습니다:\n${css}`);
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  writeFileSync(`assets/fonts/og-serif-${weight}.ttf`, buf);
  console.log(`og-serif-${weight}.ttf ${Math.round(buf.length / 1024)}KB · ${chars.length}자`);
}
