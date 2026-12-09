# 통인익스프레스 2027 리뉴얼 — VS Code × Claude 작업 프롬프트

> 사용법: 아래 프롬프트를 **0번부터 순서대로** VS Code의 Claude에 붙여넣으세요.
> 한 단계가 끝나면 `npm run dev`로 화면을 확인한 뒤 다음 단계로 넘어갑니다.
> 각 단계는 독립적으로 다시 실행할 수 있게 작성했습니다.

현재 상태 (2026-12-08 기준)
- `index.html` 1개 (약 1,300줄): Tailwind CDN + 인라인 `<style>` + 인라인 `<script>`(AI 견적 시뮬레이터, 3단계 신청 폼)
- 섹션: header(GNB·모바일 메뉴) / hero / #about / #services / #estimator / #network / #apply(폼) / footer
- 참고 사이트: https://www.tonginexp.com/

---

## 0. 프로젝트 규칙 파일 만들기 (CLAUDE.md) — 가장 먼저 1회

```
이 폴더는 통인익스프레스(tonginexp.com) 홈페이지 리뉴얼 프로젝트야.
지금은 index.html 하나만 있어. 이걸 Next.js 사이트로 키울 거야.
먼저 index.html 전체를 읽고, 프로젝트 루트에 CLAUDE.md를 만들어줘. 앞으로 모든 작업은 이 파일 규칙을 따른다.

CLAUDE.md에 들어갈 내용:
1. 기술 스택: Next.js(App Router, 최신 안정판) + TypeScript + Tailwind CSS + lucide-react. 배포는 Vercel.
2. 디자인 토큰: index.html의 tailwind.config와 <style>에서 그대로 추출
   - 색상 ink / bronze / hanji, 폰트 Pretendard Variable(본문) + Noto Serif KR(제목), 그림자 soft / glow
   - 섹션 여백, 라운드(rounded-3xl), 버튼 스타일, .reveal 등장 애니메이션, hero-bg, hanji-texture
3. 브랜드 원칙: "Since 1924 · 100년의 신뢰 · 한국 최초 포장이사 · 프리미엄을 위한 프리미엄", 톤은 정중하고 절제된 고급스러움
4. 고정 정보: 대표번호 1899-0123, 이메일 cs@tonginexp.com, 카카오톡 상담 pf.kakao.com/_xkhIxfj,
   패밀리사이트(통인에이치앤씨, 통인엔딩컨시어지, 통인부동산중개네트워크, 무브제, 가맹, 기업이전) — index.html footer 링크 기준
5. 사이트맵(기존 사이트와 URL 동일하게 유지 — 검색 노출 보존):
   /company, /quote, /land, /delivery(국내이사), /international(해외이사), /indoor, /outdoor(보관이사),
   /homecare, /blog, /membership, /shopping, /regulation,
   /customer/notice, /customer/event, /customer/compliment, /customer/franchisee,
   /customer/contactus, /customer/alliance, /customer/qna
6. 코딩 규칙: 컴포넌트는 components/, 데이터·상수는 lib/ 또는 content/, 텍스트 하드코딩 대신 데이터 파일로 분리,
   접근성(alt, aria-label, 키보드 이동), 모바일 우선, 이미지 next/image, 비밀값은 .env.local(커밋 금지)
7. 작업 방식: 큰 변경 전에 계획을 먼저 보여주고, 끝나면 npm run build로 확인 후 바뀐 파일 목록을 요약

CLAUDE.md만 만들고 다른 파일은 아직 건드리지 마.
```

---

## 1. Next.js로 이전 (HTML → 컴포넌트 · CSS · JS 분리) — ✅ 완료(2026-12-08)

```
CLAUDE.md 규칙대로 index.html을 Next.js 프로젝트로 이전해줘. 화면은 지금과 픽셀 단위로 최대한 같아야 해.

1. 이 폴더에 Next.js(App Router, TS, Tailwind, ESLint, src 폴더 없이) 세팅. 기존 index.html은 _legacy/index.html로 옮겨 보관.
2. CSS
   - tailwind.config의 colors/fontFamily/boxShadow → Tailwind 설정(또는 v4면 @theme)으로 옮기기
   - 인라인 <style> 내용 → app/globals.css (커스텀 클래스는 @layer components)
   - 폰트: Pretendard는 next/font/local 또는 CDN, Noto Serif KR은 next/font/google
3. 레이아웃: app/layout.tsx에 Header, Footer 공통 배치. 한국어 lang="ko", 기본 metadata.
4. 섹션을 컴포넌트로 분리: components/home/Hero, About, Services, Estimator, Network, ApplyForm
   공통: components/layout/Header(GNB + 모바일 드로어), Footer, components/ui/(Button, SectionTitle, Reveal)
5. JS
   - 견적 시뮬레이터 데이터(SERVICES, SIZES, OPTIONS, PRICE, OPT_PRICE, PACKAGE_NAME, TRUCK)
     → lib/estimate/data.ts, 계산 로직 calc() → lib/estimate/calc.ts (순수 함수, 타입 지정)
   - 시뮬레이터·폼·헤더 스크롤·모바일 메뉴·카운터·reveal 애니메이션은 'use client' 컴포넌트/훅으로 (hooks/useReveal 등)
   - lucide CDN 대신 lucide-react
6. 홈 앵커(#services, #estimator, #apply 등)는 그대로 동작하게.
7. 끝나면 npm run build 통과 확인, _legacy/index.html과 비교해 달라진 점이 있으면 목록으로 알려줘.
```

---

## 2. 공통 헤더 · 푸터 · 플로팅 버튼 완성 — ✅ 완료(2026-12-08)

```
기존 tonginexp.com의 메뉴 구조를 반영해서 Header/Footer를 완성해줘.

- GNB: 회사소개 / 실시간 무료견적 / 부동산서비스 / 이사서비스(국내이사, 해외이사) / 보관이사(실내창고, 실외창고)
  / 토탈홈케어 / 고객참여(공지사항, 블로그, 이벤트, 칭찬합시다, 가맹점소개, 고객의소리, 제휴문의, 통인멤버십, 입주전용관, 피해보상규정, 자주묻는질문)
- 메뉴 데이터는 lib/nav.ts 한 곳에서 관리하고 Header·모바일 드로어·Footer·sitemap이 같이 쓰게
- 데스크톱: 호버/포커스 시 드롭다운(키보드 접근 가능), 스크롤 시 헤더 배경 전환
- 모바일: 드로어 + 아코디언 하위 메뉴, 열림 시 body 스크롤 잠금, ESC로 닫기
- 현재 페이지 메뉴 활성 표시(usePathname)
- 플로팅 버튼(우하단): 전화 1899-0123, 카카오톡 상담, 무료견적, 맨 위로 — 모바일에서는 하단 고정 바
- Footer: 회사 정보, 패밀리사이트, SNS(인스타그램·유튜브·네이버 블로그), 개인정보처리방침·피해보상규정 링크
  ※ 사업자등록번호·주소 등 회사 정보는 기존 사이트 footer를 확인해서 lib/company.ts에 넣고, 확실하지 않은 값은 TODO로 남겨줘
```

---

## 3. 서브페이지 만들기 (기존 사이트 참고) — ✅ 완료(2026-12-08)

> 페이지가 많으니 2~3개씩 나눠서 실행하세요. `[페이지]` 부분만 바꿔 쓰면 됩니다.

```
기존 사이트의 [https://www.tonginexp.com/delivery] 페이지를 읽고, 리뉴얼 사이트의 [/delivery] 페이지를 만들어줘.

- 정보 구조(무엇을 안내하는지)는 기존 페이지를 따르되, 문장은 CLAUDE.md의 브랜드 톤으로 새로 다듬어줘. 기존 문구 통째 복사 금지
- 공통 서브페이지 틀 components/layout/SubHero(타이틀·브레드크럼·배경)를 만들어 재사용
- 본문 콘텐츠는 content/pages/[slug].ts 데이터로 분리 (나중에 문구만 바꾸기 쉽게)
- 이미지는 기존 사이트 이미지를 직접 링크하지 말고 public/images/[slug]/ 경로의 자리표시자로 두고, 필요한 이미지 목록(용도·권장 비율)을 표로 정리해줘
- 페이지마다 metadata(title, description, OG) 설정
- 하단에는 공통 CTA(무료견적·전화·카카오톡) 배치
```

페이지 묶음 예시: ① /company ② /delivery, /international ③ /indoor, /outdoor ④ /homecare, /land ⑤ /membership, /shopping, /regulation

---

## 4. 게시판형 페이지 (공지·이벤트·칭찬·FAQ·블로그·가맹점) — ✅ 완료(2026-12-08)

```
고객참여 메뉴의 게시판형 페이지를 만들어줘. 지금은 관리자 기능 없이 파일 기반으로 시작하고, 나중에 CMS로 바꾸기 쉬운 구조로.

- 데이터 계층: lib/content/ 에 getNotices(), getEvents(), getCompliments(), getFaqs(), getFranchisees() 같은 함수를 만들고
  지금은 content/*.json(또는 MDX)에서 읽기. 화면 컴포넌트는 이 함수만 호출 (나중에 Notion/Supabase/Sanity로 교체 가능하게)
- /customer/notice, /customer/event: 목록(페이지네이션·검색) + 상세 [id] 페이지
- /customer/qna: 카테고리 탭 + 아코디언 FAQ, FAQPage 구조화 데이터(JSON-LD)
- /customer/compliment: 후기 카드 목록 (고객 이름은 마스킹 예: 김*수)
- /customer/franchisee: 지역(17개 시·도) 필터 + 지점 카드, 홈 #network 지도와 같은 데이터 사용
- /blog: 네이버 블로그(blog.naver.com/tonginhome) RSS를 서버에서 읽어 최신 글 카드로 표시 ('use cache' + cacheLife('hours')), 실패하면 빈 상태 안내
- 샘플 데이터는 각 3~5개만, 실제 고객 개인정보는 절대 넣지 마
```

---

## 5. 견적·상담 폼과 서버 API — ✅ 완료(2026-12-08)

```
홈 #apply 폼과 /quote, /customer/contactus, /customer/alliance 폼을 실제로 접수되게 만들어줘.

- 공통 폼 스키마: lib/forms/schema.ts (zod). 클라이언트·서버 같은 스키마로 검증
- 주소 입력: 다음(카카오) 우편번호 서비스 팝업으로 출발지·도착지 검색
- 전화번호 자동 하이픈, 희망 이사일 날짜 선택(과거 날짜 불가)
- 개인정보 수집·이용 동의 체크박스 필수 + 전문 보기 모달 (수집 항목·목적·보유 기간)
- API: app/api/inquiry/route.ts (POST)
  - 서버에서 다시 검증, 허니팟 필드 + IP당 요청 제한으로 스팸 방지
  - 접수 내용 전달 방식은 환경변수로 선택: 이메일(Resend) / 슬랙 웹훅 / 구글시트(Apps Script 웹훅) 중 설정된 것으로 발송
  - 성공 시 접수번호 반환 → 3단계 "완료" 화면에 표시
- 견적 시뮬레이터 결과(서비스·평형·옵션·예상 금액)를 폼에 자동으로 넘겨서 함께 접수
- .env.example에 필요한 환경변수 목록과 설명 작성 (실제 키는 넣지 마)
```

---

## 6. AI 기능 — ✅ 완료(2026-12-08)

> 2026-12-08 결정: AI 는 Anthropic 이 아니라 **Google Gemini API**(회사 Google AI Studio 키)를 사용한다.
> SDK `@google/genai` · Interactions API(2026-06 GA) · 호출은 `lib/ai/provider.ts` 의 `generateJson()` / `streamChat()` 두 함수로만.

```
리뉴얼 사이트에 AI 기능 2가지를 넣어줘. AI 호출은 반드시 서버(Route Handler)에서만, API 키는 .env.local의 GEMINI_API_KEY.
모델명은 환경변수로 바꿀 수 있게: AI_MODEL_FAST(견적 문장 해석, 기본 gemini-3.5-flash-lite), AI_MODEL_CHAT(챗봇, 기본 gemini-3.8-flash).
다른 AI 로 바꿀 수 있게 lib/ai/provider.ts 의 generateJson()·streamChat() 으로 감싸고, 화면·API 코드는 이 두 함수만 호출.
공통 보호(lib/ai/guard.ts): IP당 요청 제한, 사이트 전체 하루 상한(AI_DAILY_LIMIT), 입력 길이 제한, 타임아웃, 오류 시 대체 문구.
키가 없으면 AI 버튼을 숨기고 기존 기능은 그대로 동작.

A. AI 스마트 견적 고도화 (/quote, 홈 #estimator) — ✅ 완료(2026-12-08)
- 기본 계산은 지금처럼 lib/estimate/calc.ts 규칙 기반 유지 (가격은 AI가 만들지 않음)
- 추가: 고객이 짐 상황을 자유롭게 적으면("3룸, 피아노 1대, 엘리베이터 없음 4층") AI가 서비스·평형·옵션을 추출해서
  시뮬레이터 입력값을 자동으로 채워주는 기능 → app/api/estimate/parse/route.ts
  응답은 Gemini 구조화 출력(JSON 스키마) + zod 재검증, data.ts 목록에 없는 값은 버림
- 입력에 전화번호·주소가 보이면 AI로 보내기 전에 가리고 신청 폼으로 안내
- 결과 화면에 "예상 금액이며 방문 견적 후 확정됩니다" 안내 고정

B. AI 상담 챗봇 (모든 페이지 우하단) — ✅ 완료(2026-12-08)
AI 호출은 6-A에서 만든 lib/ai/provider.ts 의 streamChat()(Gemini, AI_MODEL_CHAT)으로 해줘.
- 모델 혼잡 대응: AI_MODEL_CHAT(기본 gemini-3.8-flash) 실패 또는 첫 응답 15초 초과 시 AI_MODEL_CHAT_FALLBACK(기본 gemini-3.6-flash)으로 1회 재시도,
  그래도 실패하면 "지금은 답변이 어렵습니다. 1899-0123으로 연락 주세요"
- 위치: FloatingCta 빈 슬롯(데스크톱 세로 버튼 맨 아래 / 모바일 하단 바 위 우측), 데스크톱 우하단 팝업 · 모바일 전체 화면, ESC·포커스 관리, 추천 질문 4개
- app/api/chat/route.ts, 스트리밍 응답(NDJSON)
- 답변 근거: lib/ai/knowledge.ts 가 기존 콘텐츠(lib/company.ts, content/pages/*, content/board/faq.json, content/legal/regulation.md 요약, lib/nav.ts)로
  지식 문서를 자동 조립('use cache' + cacheLife('days'), TODO·샘플 제외). FAQ는 질문과 관련된 상위 8개만 넣음
- 시스템 프롬프트(lib/ai/prompts/chat.ts): 합쇼체, 지식 문서로만 답변, 가격·계약·보상 판단·일정 확정은 무료견적/1899-0123/카카오톡 안내,
  관련 페이지 링크 버튼, 개인정보는 가리고(lib/ai/pii.ts) 견적 폼으로 유도, 무관한 질문·지시 변경 요청·경쟁사 비교 거절
- 대화 기록은 sessionStorage만(서버 저장 없음), IP당 분당 10회 · 하루 AI_DAILY_LIMIT 공유 · 메시지 500자 · 최대 20턴
- 5턴 이상이면 "상담원 연결(전화·카톡)" 버튼, 패널 하단 고지 "AI 안내는 참고용이며 정확한 내용은 상담원을 통해 확인해 주세요"
```

---

## 7. SEO · 성능 · 접근성 마무리 — ✅ 완료(2026-12-09)

```
배포 전 품질 점검과 마무리를 해줘.

- app/sitemap.ts, app/robots.ts, 페이지별 canonical, OG 이미지(app/opengraph-image)
- JSON-LD: 홈에 Organization + MovingCompany(LocalBusiness) — 이름, 전화 1899-0123, 설립 1924, 서비스 지역
- 기존 사이트의 다른 URL(예: 게시글 상세)이 있으면 next.config의 redirects로 301 처리할 목록 초안
- 네이버 서치어드바이저·구글 서치콘솔 인증 메타 태그 자리(환경변수)
- 이미지 next/image + sizes, 폰트 display swap, 클라이언트 컴포넌트 최소화
- 접근성: 색 대비, 포커스 표시, 스킵 링크, 폼 오류 메시지 aria 연결, prefers-reduced-motion이면 애니메이션 끄기
- npm run build + Lighthouse(모바일) 기준으로 성능·접근성·SEO 점수와 개선 항목을 표로 보고
```

---

## 8. Vercel 배포 — 🔄 진행 중(2026-12-09 · 미리보기 단계, 프로덕션·도메인은 미진행)

```
이 프로젝트를 Vercel에 배포할 준비를 해줘.
- .gitignore 확인(.env*, node_modules, .next), README.md에 실행·배포 방법과 환경변수 표 작성
- vercel 프로젝트 이름 tongin-express-renewal, 먼저 미리보기(preview) 배포만 하고 URL을 알려줘
- 실제 도메인(tonginexp.com) 연결과 프로덕션 배포는 내가 확인한 뒤 따로 요청할게
```

배포 체크리스트 (6단계에서 넘겨받은 항목)
- [~] AI 요청 제한(IP당 분당 횟수·하루 상한)을 서버 메모리에서 Vercel Firewall 또는 KV로 이전 (lib/rate-limit.ts, lib/ai/usage.ts)
  - Firewall 규칙 설정 방법 안내 완료(docs/deploy-vercel.md 5장) — 대시보드 적용은 사용자 진행
  - 코드: 분당 제한·하루 상한 모두 저장소 인터페이스(RateLimitStore·UsageStore)로 분리 완료, KV 도입은 확인 대기
- [ ] TODO: Gemini 회사 계정 유료 등급 전환 후 AI_MODEL_CHAT을 상위 모델로 변경 (회사 확인 대기)
- [x] 환경변수(GEMINI_API_KEY·AI_MODEL_* 등)를 바꾸면 반드시 재배포 — README.md 에 명시
- [x] 배포 전 점검: .gitignore·.vercelignore 확인, README(실행·환경변수 표·배포·모델 전환), 빌드 통과
- [x] 공개 전 보호: SITE_INDEXABLE(robots 전체 차단 + noindex), SITE_PASSWORD 잠금(proxy.ts), 배포 보호 안내
- [x] 404 페이지(app/not-found.tsx), Vercel 연결 안내(docs/deploy-vercel.md), 점검표(docs/preview-checklist.md)
- [x] 대시보드 Import·환경변수 입력·배포 보호(Standard) 켜기 — 2026-12-09, tongin-express-renewal.vercel.app 비밀번호 잠금 확인
  - 시안 공유용으로 프로덕션 브랜치는 master 유지 (master push = 프로덕션 배포, SITE_PASSWORD 로 잠금)
- [ ] 미리보기 점검표 확인(docs/preview-checklist.md)
- [ ] 도메인 연결 시: 프로덕션 브랜치 정리(master → 정식 오픈용 브랜치 결정), 301 리다이렉트 확정, SITE_PASSWORD 제거·SITE_INDEXABLE=true, 도메인 연결·프로덕션 배포 (별도 요청)
