# 301 리다이렉트 초안 (확정 전 — 아직 next.config.ts 에 넣지 않음)

> 조사일 2026-12-09 · 기존 tonginexp.com 의 `sitemap.xml`(sitemap-main 1,020개 · sitemap-blog 656개)과 공개 페이지 링크 기준.
> 메뉴 페이지 20개는 주소가 같아 그대로 연결된다. 아래는 리뉴얼에서 **없어지는 주소**만 정리했다.

## 없어지는 주소

| 기존 주소 형태 | 개수(사이트맵) | 예시 | 옮길 곳 | 이유 |
|---|---|---|---|---|
| `/board/compliment/{번호}/{제목}` | 994 | `/board/compliment/1842/이사의-걱정을-…` | `/customer/compliment` | 칭찬 게시글은 옮기지 않음(샘플만 유지) — 목록으로 |
| `/blog/{번호}/{제목}` | 656 | `/blog/721/…` | `/blog` | 블로그는 네이버 블로그 RSS 로 대체 — 목록으로 |
| `/board/notices/{번호}/{제목}` | (사이트맵 없음, 공지 목록에서 확인) | `/board/notices/5/…` | `/customer/notice` | 공지 게시글은 옮기지 않음 |
| `/customer/event/{번호}/{제목}` | 6 | `/customer/event/1757/한샘-쌤페스타-…` | `/customer/event` | 이벤트 게시글은 옮기지 않음. 리뉴얼 상세(`/customer/event/{번호}`)와 형태가 달라 겹치지 않음 |
| `/support` | 1 | `/support` | `/customer/qna` (또는 `/customer/notice`) | 기존 '고객지원' 모음 페이지 — 리뉴얼에는 없음 |

## next.config.ts 에 넣을 코드 (확정 후)

301 을 요청하셨으므로 `permanent`(308) 대신 `statusCode: 301` 을 쓴다 (Next.js `redirects` 문서 기준).

```ts
async redirects() {
  return [
    { source: '/board/compliment/:id/:slug*', destination: '/customer/compliment', statusCode: 301 },
    { source: '/board/notices/:id/:slug*', destination: '/customer/notice', statusCode: 301 },
    { source: '/blog/:id/:slug+', destination: '/blog', statusCode: 301 },
    { source: '/customer/event/:id/:slug+', destination: '/customer/event', statusCode: 301 },
    { source: '/support', destination: '/customer/qna', statusCode: 301 },
  ];
},
```

## 확인할 점

1. `/support` 를 어디로 보낼지 — 자주묻는질문(권장) 또는 공지사항.
2. 칭찬 후기 994건을 목록 한 곳으로 모으면, 검색에서 후기 글로 들어오던 방문은 목록으로 가게 된다. 후기를 일부라도 옮길지 결정이 필요하다 (현재 결정: 옮기지 않음).
3. `http://` · `tonginexp.com`(www 없음) → `https://www.tonginexp.com` 은 코드가 아니라 Vercel 도메인 설정에서 처리한다 (8단계).
4. 공지·FAQ·기타 게시판의 다른 주소 형태가 있으면 운영 쪽에서 알려 주시면 추가한다 (사이트맵에 없는 주소는 조사 범위 밖).
