/**
 * 서브페이지 공유(OG) 이미지 — 1200×630, 브랜드 배경 + 로고 + 슬로건 + 페이지 제목.
 * 각 페이지 폴더의 opengraph-image.tsx 가 경로만 넘겨 호출한다. 홈은 app/opengraph-image.jpg(직접 제작본).
 * 폰트: assets/fonts/og-serif-*.ttf (Noto Serif KR 서브셋 — scripts/og-font.mts 로 생성)
 */
import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getPage } from '@/lib/nav';
import { OG_TEXT, ogAlt } from '@/content/og';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function ogPageAlt(pagePath: string) {
  return ogAlt(getPage(pagePath).label);
}

export async function renderOgImage(pagePath: string) {
  const page = getPage(pagePath);
  const [bold, regular, logo] = await Promise.all([
    readFile(path.join(process.cwd(), 'assets/fonts/og-serif-700.ttf')),
    readFile(path.join(process.cwd(), 'assets/fonts/og-serif-400.ttf')),
    readFile(path.join(process.cwd(), 'public/images/logo-white.svg')),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString('base64')}`;
  const group = page.group;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          color: '#FFFFFF',
          fontFamily: 'Noto Serif KR',
          backgroundColor: '#0B1120',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(196,154,94,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(154,107,50,0.25), transparent 50%), linear-gradient(180deg, #0B1120 0%, #111827 100%)',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 6, color: '#C49A5E' }}>{OG_TEXT.eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {group && <div style={{ display: 'flex', fontSize: 30, color: 'rgba(255,255,255,0.6)', marginBottom: 12 }}>{group}</div>}
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 700, lineHeight: 1.2 }}>{page.label}</div>
          <div style={{ display: 'flex', width: 96, height: 3, backgroundColor: '#C49A5E', margin: '32px 0 28px' }} />
          <div style={{ display: 'flex', fontSize: 32, color: 'rgba(255,255,255,0.82)' }}>
            {OG_TEXT.slogan} — {OG_TEXT.claim}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse(satori) 안에서는 img 만 쓸 수 있다 */}
          <img src={logoSrc} width={242} height={80} alt="" />
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, color: '#C49A5E' }}>{OG_TEXT.phone}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Noto Serif KR', data: bold, weight: 700, style: 'normal' },
        { name: 'Noto Serif KR', data: regular, weight: 400, style: 'normal' },
      ],
    },
  );
}
