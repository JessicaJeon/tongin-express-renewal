# CLAUDE.md — 통인익스프레스 2027 홈페이지 리뉴얼

이 저장소는 통인익스프레스(https://www.tonginexp.com/) 공식 홈페이지 리뉴얼 프로젝트다.
현재는 단일 프로토타입 `index.html`(Tailwind CDN + 인라인 style/script)만 있으며, 이를 Next.js 사이트로 이전·확장한다.
작업 순서와 단계별 요청은 `PROMPTS.md`(0~8단계)를 따른다. **모든 작업은 이 파일의 규칙을 우선한다.**

---

## 1. 기술 스택

- **Next.js** (App Router, 최신 안정판) + **TypeScript** (strict)
- **Tailwind CSS** — v4이면 `app/globals.css`의 `@theme`, v3이면 `tailwind.config.ts`에 아래 토큰 정의
- **lucide-react** (아이콘. lucide CDN·`data-lucide` 방식 사용 금지)
- 폰트: Noto Serif KR → `next/font/google`, Pretendard Variable → `next/font/local` 또는 jsDelivr CDN
- 배포: **Vercel** (프로젝트명 `tongin-express-renewal`). 프로덕션 배포·도메인 연결은 사용자 확인 후에만
- 패키지 매니저: npm

## 2. 디자인 토큰 (index.html에서 추출 — 임의 변경 금지)

### 색상
| 토큰 | 값 | 용도 |
|---|---|---|
| `ink` (DEFAULT) | `#111827` | 메인 먹색 · 본문 텍스트 · 다크 섹션 |
| `ink-800` | `#1F2937` | 다크 버튼 hover |
| `ink-700` | `#374151` | 보조 텍스트 |
| `ink-900` | `#0B1120` | 푸터 배경 · hero 그라데이션 시작 |
| `bronze` (DEFAULT) | `#9A6B32` | 헤리티지 포인트 · 주요 CTA |
| `bronze-light` | `#C49A5E` | 다크 배경 위 포인트 |
| `bronze-pale` | `#F1E6D6` | 강조 배경 (배지·배너) |
| `bronze-dark` | `#7A5225` | 브론즈 버튼 hover |
| `hanji` (DEFAULT) | `#FAF8F5` | 기본 페이지 배경 (한지 아이보리) |
| `hanji-deep` | `#F3EFE8` | 보조 배경 |
| white | `#FFFFFF` | 카드 · 교차 섹션 배경 |

### 타이포그래피
- `font-sans`: `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif` — 본문·UI·버튼·폼·계산기
- `font-serif`: `"Noto Serif KR", serif` — 헤드라인, 한자 넘버링(壹·貳·參·肆), 큰 숫자, 전화번호 강조
- body: `-webkit-font-smoothing: antialiased; word-break: keep-all;` (한국어 줄바꿈 필수)
- 섹션 라벨: `text-xs font-semibold tracking-[0.25em] text-bronze` + 영문 대문자 (예: `OUR SERVICES`)
- 섹션 제목: `font-serif text-3xl sm:text-4xl font-bold leading-snug`
- 히어로 제목: `font-serif text-[38px] sm:text-5xl lg:text-[58px] font-bold leading-[1.22]`

### 그림자
- `shadow-soft`: `0 10px 40px -12px rgba(17,24,39,.18)` — 카드 hover, 드롭다운
- `shadow-glow`: `0 0 0 1px rgba(196,154,94,.35), 0 20px 60px -20px rgba(154,107,50,.45)` — 브론즈 CTA 버튼

### 레이아웃 · 여백 · 라운드
- 컨테이너: `mx-auto max-w-7xl px-5 lg:px-8`
- 섹션 세로 여백: `py-20 lg:py-28` (지표 섹션처럼 가벼운 섹션은 `lg:py-24`)
- 헤더 높이 76px, `html { scroll-padding-top: 88px }` (앵커 이동 시 헤더 가림 방지)
- 카드: `rounded-3xl border border-ink/10` (+ `bg-hanji` 또는 `bg-white`), 큰 블록은 `rounded-[28px]~[32px]`
- 입력 필드: `rounded-xl border border-ink/15 bg-hanji`, 포커스 시 브론즈 테두리 + `0 0 0 4px rgba(154,107,50,.12)`, 오류 시 `#DC2626`
- 섹션 배경은 `hanji-texture` ↔ `bg-white` ↔ `hero-bg`(다크)를 번갈아 사용

### 버튼 (모두 `rounded-full`, `font-semibold`)
- Primary(브론즈): `bg-bronze text-white shadow-glow hover:bg-bronze-dark` — 견적·신청 등 핵심 전환
- Dark: `bg-ink text-white hover:bg-ink-800` — 보조 진행(다음, 상세)
- Outline(밝은 배경): `border border-ink/15 hover:border-ink` / Outline(다크 배경): `border border-white/20 bg-white/5 hover:bg-white/10`
- 크기: 큰 CTA `px-7 py-4 text-[15px]`, 헤더 `px-4 py-2.5 text-sm`
- 텍스트 링크형: `view detail ↗` — `border-b` 밑줄 + `arrow-up-right` 아이콘

### 커스텀 클래스 (→ `globals.css`의 `@layer components`로 이전)
- `.hero-bg`: 브론즈 radial 2개 + `#0B1120→#111827` 세로 그라데이션 (히어로·신청 섹션)
- `.grid-lines`: 56px 흰색 4% 격자 + radial mask (hero-bg 위 장식)
- `.hanji-texture`: `#FAF8F5` + 22px/37px 점 패턴 (한지 질감)
- `.glass` / `.glass-strong`: 다크 배경 위 글라스모피즘 카드 (blur 18px / 24px)
- `.gold-text`: `#E3C08A → #C49A5E → #9A6B32` 그라데이션 텍스트 (강조 1곳에만)
- `.seal`: 52px 브론즈 테두리 낙관(인장) 박스, -3° 회전, 명조 한자
- `.reveal` → `.reveal[data-in]`: `opacity 0 / translateY(24px)` → 원위치, `.8s cubic-bezier(.2,.7,.2,1)`, IntersectionObserver(threshold .12)로 1회 실행, 형제 요소는 `transition-delay` .06~.24s 계단식. 관찰은 React 가 아니라 `components/layout/RevealScript.tsx` 인라인 스크립트가 한다 (첫 화면 LCP 지연 방지)
- `.chip[aria-pressed="true"]`: ink 배경 선택 상태 / `.region[aria-pressed="true"]`: 브론즈 선택 상태
- `.flash`(값 변경 시 깜빡임), `.pulse-dot`(LIVE 점), `.floaty`(떠 있는 칩), `.route-path`(점선 경로 애니메이션)
- 헤더 `.scrolled`: 스크롤 40px 이후 `rgba(250,248,245,.88)` + blur 14px, 텍스트 흰색 → 먹색 전환
- `prefers-reduced-motion: reduce`이면 모든 애니메이션·트랜지션 끄고 `.reveal`은 즉시 표시

## 3. 브랜드 원칙

- 핵심 메시지: **Since 1924 · 100년의 신뢰 · 한국 최초 포장이사 · 프리미엄을 위한 프리미엄**
- 히어로 카피: "한 번의 의뢰, 완벽한 이사. / 프리미엄을 위한 프리미엄"
- 톤: **정중하고 절제된 고급스러움.** 합쇼체(~합니다) 기본, 과장·느낌표·이모지·"최저가" 류 표현 금지
- 헤리티지 장치: 명조 헤드라인, 한자 넘버링 壹·貳·參·肆, 낙관(`.seal`), 브론즈 포인트는 절제해서 사용
- 서비스 약속(반복 사용): 1:1 베테랑 전담팀 · 특수 포장재 100% 정품 · 7일 무상 사후 점검 · 전국 17개 시·도
- 기존 사이트 문구를 통째로 복사하지 않는다. 정보 구조만 따르고 문장은 이 톤으로 새로 쓴다
- 확인되지 않은 수치·수상·인증·가격은 사실처럼 쓰지 않는다 (필요하면 `TODO:` 표시)

## 4. 고정 정보 (한 곳 — `lib/company.ts` — 에서만 관리)

| 항목 | 값 |
|---|---|
| 상호 | (주)통인익스프레스 / Tong-in Express |
| 대표 | 고국종 |
| 사업자등록번호 | 307-81-43194 |
| 주소 | 서울특별시 서초구 마방로 48, 통인빌딩 5층 |
| 대표번호 | 1899-0123 (`tel:18990123`) |
| 이메일 | cs@tonginexp.com |
| 카카오톡 상담 | https://pf.kakao.com/_xkhIxfj |
| 저작권 | © 2026 (주)통인익스프레스 |

패밀리사이트 (index.html footer 기준, 새 탭 + `rel="noopener"`):

| 이름 | URL |
|---|---|
| 통인에이치앤씨 | https://www.tonginhnc.com/ |
| 통인엔딩컨시어지 | https://tonginending.com/ |
| 통인부동산중개네트워크 | https://tonginland.com/ |
| 무브제 | https://movjet.com/ |
| 통인익스프레스 가맹 | https://tonginpartners.com/ |
| 통인익스프레스 기업이전 | https://tonginbiz.com/ |

## 5. 사이트맵 (기존 사이트와 URL 동일 유지 — 검색 노출 보존)

URL은 바꾸지 않는다. 새 페이지를 추가해도 아래 경로는 그대로 둔다. 메뉴 데이터는 `lib/nav.ts` 한 곳에서 관리하고 Header·모바일 드로어·Footer·`app/sitemap.ts`가 함께 사용한다.

| 경로 | 페이지 | 메뉴 그룹 |
|---|---|---|
| `/` | 홈 (hero · about · services · estimator · network · apply) | — |
| `/company` | 회사소개 | 회사소개 |
| `/quote` | 실시간 무료견적 | 실시간 무료견적 |
| `/land` | 부동산서비스 | 부동산서비스 |
| `/delivery` | 국내이사 | 이사서비스 |
| `/international` | 해외이사 | 이사서비스 |
| `/indoor` | 실내창고 | 보관이사 |
| `/outdoor` | 실외창고 | 보관이사 |
| `/homecare` | 토탈홈케어 | 토탈홈케어 |
| `/blog` | 블로그 | 고객참여 |
| `/membership` | 통인멤버십 | 고객참여 |
| `/shopping` | 입주전용관 | 고객참여 |
| `/regulation` | 피해보상규정 | 고객참여 |
| `/customer/notice` | 공지사항 | 고객참여 |
| `/customer/event` | 이벤트 | 고객참여 |
| `/customer/compliment` | 칭찬합시다 | 고객참여 |
| `/customer/franchisee` | 가맹점소개 | 고객참여 |
| `/customer/contactus` | 고객의소리 | 고객참여 |
| `/customer/alliance` | 제휴문의 | 고객참여 |
| `/customer/qna` | 자주묻는질문 | 고객참여 |

홈 앵커(`#about`, `#services`, `#estimator`, `#network`, `#apply`, `#footer`)는 이전 후에도 동작해야 한다.

## 6. 코딩 규칙

### 폴더 구조
```
app/                 라우트 (page.tsx, layout.tsx, api/*/route.ts)
components/layout/   Header, Footer, SubHero, FloatingCta …
components/home/     Hero, About, Services, Estimator, Network, ApplyForm
components/ui/       Button, SectionTitle, Reveal, Modal …
hooks/               useReveal, useCountUp, useScrolled …
lib/                 company.ts, nav.ts, estimate/(data.ts, calc.ts), forms/schema.ts, content/
content/             페이지 문구·게시판 샘플·AI 지식 문서 (데이터 파일)
public/images/[slug]/  이미지 (자리표시자 허용)
_legacy/index.html   원본 프로토타입 보관 (수정 금지, 비교 기준)
```

### 원칙
- **텍스트 하드코딩 금지**: 문구·메뉴·가격표·지점 정보는 `lib/` 또는 `content/` 데이터로 분리하고 컴포넌트는 렌더링만
- 견적 계산은 `lib/estimate/calc.ts`의 **타입이 지정된 순수 함수**. 가격은 규칙 기반으로만 산출 (AI가 가격을 만들지 않음)
- 서버 컴포넌트 기본, 상호작용이 필요한 부분만 `'use client'`로 최소화
- **접근성**: 의미 있는 `alt`, 아이콘 버튼 `aria-label`, 토글 `aria-pressed`/`aria-expanded`, 키보드로 모든 메뉴·모달·드롭다운 조작, ESC 닫기, 포커스 표시 유지, 폼 오류는 `aria-describedby`로 연결
- **모바일 우선**: 기본 스타일은 모바일, `sm:` / `lg:` / `xl:`로 확장. 360px 폭에서 깨지지 않을 것
- 이미지는 `next/image` + `sizes` 지정. 기존 사이트 이미지 핫링크 금지 (자리표시자 + 필요 이미지 목록으로 대체)
- 외부 링크는 `target="_blank" rel="noopener"`
- **비밀값은 `.env.local`에만** (커밋 금지). 필요한 변수는 `.env.example`에 이름과 설명만
- 샘플 데이터에 실제 고객 개인정보 금지. 후기 이름은 마스킹(예: 김*수), 확인되지 않은 데이터는 "샘플" 표기
- AI 는 **Google Gemini**(`@google/genai`). 호출은 서버 Route Handler에서만, 키는 `GEMINI_API_KEY`, 모델명은 환경변수 `AI_MODEL_FAST`(견적 해석)·`AI_MODEL_CHAT`(챗봇)
- AI 호출은 `lib/ai/provider.ts` 의 `generateJson()`·`streamChat()` 으로만 한다 (다른 AI 로 교체 시 이 파일만 수정). 보호(요청 제한·하루 상한·길이·타임아웃·대체 문구)는 `lib/ai/guard.ts`
- 페이지마다 `metadata`(title, description, OG) 설정

### 캐시 · 렌더링 (Next.js 16, `cacheComponents: true`)
- 캐시는 **`'use cache'` + `cacheLife()`** 로만 처리한다. 옛 방식(`export const revalidate`, `fetch(..., { next: { revalidate } })`, `unstable_cache`, `export const dynamic`)은 쓰지 않는다
- `'use cache'` 를 쓴 함수·컴포넌트는 `async` 이고, **모든 `'use cache'` 범위에 `cacheLife()`를 명시**한다 (생략 시 default 프로필이 암묵 적용)
  - 예: 블로그 RSS(1시간) → `cacheLife('hours')`, 공지·이벤트 등 자주 안 바뀌는 콘텐츠 → `cacheLife('days')`
  - 무효화가 필요하면 `cacheTag()` + `revalidateTag()` (예: CMS 웹훅)
  - 프리셋 시간을 바꾸거나 커스텀 프로필이 필요하면 `next.config.ts`의 `cacheLife`에 정의하고 여기 기록한다
- `cookies()` / `headers()` 같은 요청 데이터는 캐시 범위 밖에서 읽어 인자로 넘긴다
- 렌더링 중 `Date`, `Math.random()` 사용 금지 — 클라이언트는 `useEffect`·이벤트 핸들러 안에서만
- `usePathname` 등 URL 훅은 작은 클라이언트 컴포넌트에서만 쓰고 `<Suspense>`로 감싼다 (동적 경로에서 프리렌더 실패 방지)
- 새 API를 쓰기 전에 `node_modules/next/dist/docs/` 의 해당 문서를 확인한다 (AGENTS.md)

## 7. 작업 방식

1. **큰 변경 전에는 계획을 먼저 보여주고** 확인을 받은 뒤 진행한다 (파일 구조 변경, 의존성 추가, 다수 파일 수정 등)
2. 요청 범위 밖의 파일은 건드리지 않는다
3. 작업이 끝나면 `npm run build`를 실행해 통과를 확인한다. 실패하면 실패했다고 출력과 함께 보고한다
4. 마지막에 **바뀐 파일 목록**(추가 / 수정 / 삭제)과 확인이 필요한 TODO를 요약한다
5. 시각적 변경은 `_legacy/index.html`과 비교해 달라진 점을 알린다
6. 커밋·푸시·배포는 사용자가 요청할 때만 한다
7. **응답·보고는 항상 한국어로 한다** (계획·진행 상황·최종 보고·질문 모두)
