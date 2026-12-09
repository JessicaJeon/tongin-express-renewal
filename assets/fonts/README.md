# 공유(OG) 이미지용 폰트

- `og-serif-700.ttf`, `og-serif-400.ttf` — **Noto Serif KR** (Google Fonts) 의 글자 서브셋. 라이선스: SIL Open Font License 1.1 (https://openfontlicense.org)
- 공유 이미지(`lib/og.tsx`)에 쓰는 글자만 들어 있다. 메뉴 이름(`lib/nav.ts`)이나 `content/og.ts` 문구를 바꾸면 `node scripts/og-font.mts` 로 다시 만든다.
- 웹페이지 본문 폰트는 이 파일을 쓰지 않는다 (`app/layout.tsx` 의 next/font · Pretendard CDN).
