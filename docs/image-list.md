# 사이트 이미지 목록

> 기준일 2026-12-08 · 코드(`content/pages/*`, `content/board/events.json`, `components/*`)에서 참조하는 이미지 전체.
> 파일이 없으면 자리표시자(또는 기본 `hero-bg`)가 나오므로, 아래 경로에 같은 이름으로 넣기만 하면 바로 반영된다(재배포 필요).

## 공통 규칙

- **용량: 장당 500KB 이하 권장** (히어로 배경 포함). 넘으면 품질 75~80%로 다시 저장한다.
- **권장 크기는 화면에 보이는 최대 폭의 2배(레티나) 기준.** 이보다 작으면 흐려지고, 크면 용량만 늘어난다.
- **형식:** 사진은 `jpg`, 투명 배경이 필요한 심볼·로고는 `png`(가능하면 `svg`). `next/image`가 브라우저에 맞춰 webp/avif로 자동 변환해 보내므로 webp로 따로 만들 필요는 없다. 파일 확장자는 표의 경로와 같아야 한다.
- 비율이 다르면 가운데 기준으로 잘린다(`object-cover`). 중요한 피사체는 가운데에 둔다.
- 기존 사이트 이미지 핫링크·무단 사용 금지. 실제 고객 얼굴·집 내부가 드러나는 사진은 동의를 받은 것만 쓴다.

## 1. 고정 이미지

| 경로 | 페이지 | 용도(label) | 비율(ratio) | 권장 크기(px, 2배) | 권장 형식 | alt 문구 |
|---|---|---|---|---|---|---|
| `/images/logo.svg` | 전체(헤더·푸터) | 로고(컬러) | 원본 비율 | 벡터 | svg | (로고 컴포넌트에서 상호명으로 처리) |
| `/images/logo-white.svg` | 전체(다크 헤더) | 로고(흰색) | 원본 비율 | 벡터 | svg | (로고 컴포넌트에서 상호명으로 처리) |
| `/images/company/hero.jpg` | `/company` | 상단 배경(SubHero) | 약 3:1 (가로로 넓게 잘림) | 2880×960 | jpg | 통인익스프레스 본사 전경 ※ 배경용이라 화면에는 alt를 비워 둠 |
| `/images/company/story.jpg` | `/company` | 인사동 통인가게 옛 사진 | 4:3 | 1600×1200 | jpg | 인사동 통인가게의 옛 모습 |
| `/images/company/symbol.png` | `/company` | 호작도 심볼 (호랑이·까치) | 1:1 | 1200×1200 | png(투명) 또는 svg | 통인익스프레스 호작도 심볼 |
| `/images/delivery/hero.jpg` | `/delivery` | 상단 배경(SubHero) | 약 3:1 | 2880×960 | jpg | 통인익스프레스 전담팀의 포장이사 현장 ※ 배경용 |
| `/images/delivery/concierge.jpg` | `/delivery` | 무브제 디렉터 현장 사진 | 4:3 | 1600×1200 | jpg | 무브제 전담 디렉터가 이사 현장을 점검하는 모습 |
| `/images/international/hero.jpg` | `/international` | 상단 배경(SubHero) | 약 3:1 | 2880×960 | jpg | 해외이사 화물을 컨테이너에 적재하는 모습 ※ 배경용 |
| `/images/international/estimate.jpg` | `/international` | 해외이사 방문 상담 사진 | 4:3 | 1600×1200 | jpg | 해외이사 방문 견적 상담 장면 |
| `/images/indoor/hero.jpg` | `/indoor` | 상단 배경(SubHero) | 약 3:1 | 2880×960 | jpg | 통인익스프레스 실내창고 내부 ※ 배경용 |
| `/images/outdoor/hero.jpg` | `/outdoor` | 상단 배경(SubHero) | 약 3:1 | 2880×960 | jpg | 통인익스프레스 실외창고 컨테이너 전경 ※ 배경용 |
| `/images/homecare/hero.jpg` | `/homecare` | 상단 배경(SubHero) | 약 3:1 | 2880×960 | jpg | 입주청소 전문 인력이 주방을 청소하는 모습 ※ 배경용 |
| `/images/homecare/cleaning.jpg` | `/homecare` | 입주청소 현장 사진 | 4:3 | 1600×1200 | jpg | 입주청소 작업 현장 |
| `/images/land/intro.jpg` | `/land` | 부동산 상담 사진 | 4:3 | 1600×1200 | jpg | 공인중개사가 고객과 매물 상담을 하는 모습 |
| `/images/shopping/intro.jpg` | `/shopping` | 입주전용관 대표 이미지 | 4:3 | 1600×1200 | jpg | 입주전용관 가구가 배치된 거실 |

## 2. 개수가 정해지지 않은 이미지 (갤러리 · 게시판)

번호(`N`)만 늘려 추가한다. 갤러리는 크게 보기(라이트박스, 최대 896px)까지 고려한 크기다.

| 경로 | 페이지 | 용도(label) | 비율(ratio) | 권장 크기(px, 2배) | 권장 형식 | alt 문구 |
|---|---|---|---|---|---|---|
| `/images/indoor/gallery-N.jpg` (현재 1~3) | `/indoor` | 실내창고 보관 현장 N | 4:3 | 1800×1350 | jpg | 실내창고 보관 현장 N → 사진마다 구체적으로 교체 권장 (예: 항온항습 실내창고 랙 보관 모습) |
| `/images/outdoor/gallery-N.jpg` (현재 1~3) | `/outdoor` | 1 컨테이너 전경 · 2 공간 분리 · 3 내부 보관 | 4:3 | 1800×1350 | jpg | 1 실외창고 컨테이너 전경 / 2 실외창고 고객별 공간 분리 모습 / 3 실외창고 컨테이너 내부 보관 모습 |
| `/images/shopping/gallery-N.jpg` (현재 1~6) | `/shopping` | 입주전용관 이미지 N | 1:1 | 1600×1600 | jpg | 통인 입주전용관 이미지 N → 상품·공간명으로 교체 권장 (예: 원목 거실장이 놓인 거실) |
| `/images/board/event-{게시글 id}.jpg` (현재 샘플 2001~2004) | `/customer/event`, 상세 | 이벤트 대표 이미지(목록 썸네일 겸용) | 16:9 | 1792×1008 | jpg | 이벤트마다 내용을 설명하는 문구 (예: 겨울 이사 고객 감사 이벤트 대표 이미지) — `events.json`의 `thumbnail.alt` |

추가 방법
- 실내창고·입주전용관 갤러리: 파일을 넣고 `content/pages/indoor.ts` · `shopping.ts`의 번호 배열(`[1, 2, 3]` 등)에 숫자를 추가한다.
- 실외창고 갤러리: `content/pages/outdoor.ts`의 `images` 목록에 한 줄(경로·alt·label·ratio)을 추가한다.
- 이벤트: `content/board/events.json`에 게시글과 함께 `thumbnail`(src·alt)을 적는다. 이미지 안에 글자를 넣었다면 그 내용을 alt나 본문에 반드시 다시 적는다.

## 3. 7단계(SEO)에서 추가 예정

| 경로 | 페이지 | 용도(label) | 비율(ratio) | 권장 크기(px, 2배) | 권장 형식 | alt 문구 |
|---|---|---|---|---|---|---|
| `app/opengraph-image.jpg` | 전체(공유 미리보기) | 카카오톡·SNS 공유 썸네일 | 1.91:1 | 1200×630 (공유 규격 고정) | jpg | 통인익스프레스 — Since 1924, 프리미엄을 위한 프리미엄 |
| `app/apple-icon.png` | 전체 | 홈 화면 아이콘 | 1:1 | 180×180 | png | (없음) |
| `app/icon.png` 또는 `icon.svg` | 전체 | 브라우저 탭 아이콘 (현재 `favicon.ico`만 있음) | 1:1 | 512×512 | png 또는 svg | (없음) |

## 참고

- **이미지가 필요 없는 곳:** 홈(히어로·회사 소개·서비스·견적·네트워크·신청)은 그라데이션·패턴·아이콘으로 구성돼 사진이 없다.
- **블로그 썸네일**은 네이버 블로그 RSS에서 자동으로 가져오므로 따로 준비하지 않는다.
- **현재 들어 있는 파일:** `logo.svg`, `logo-white.svg`, `logo.png`, `logo-white.png`. 나머지는 모두 자리표시자 상태다.
