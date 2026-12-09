import { NextResponse, type NextRequest } from 'next/server';

/**
 * 공개 전 비밀번호 잠금 — 환경변수 SITE_PASSWORD 가 있을 때만 켜진다 (없으면 그대로 통과).
 * 브라우저 기본 로그인 창(HTTP Basic). 아이디는 아무 값이나, 비밀번호만 확인한다.
 * Vercel 배포 보호가 막지 못하는 프로덕션 주소(*.vercel.app)까지 가리는 용도. 오픈 때 SITE_PASSWORD 를 지우고 재배포.
 */
export function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return NextResponse.next();

  const header = request.headers.get('authorization') ?? '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (safeEqual(given, password)) return NextResponse.next();
    } catch {
      // 잘못된 형식 → 아래에서 다시 요청
    }
  }
  return new NextResponse('비밀번호가 필요합니다.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="tongin-preview", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

/** 길이가 같을 때 글자마다 비교 시간이 같도록 */
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const config = {
  // 정적 파일(_next/static·_next/image)과 파비콘은 제외 — 페이지·API·이미지 원본은 잠금
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
