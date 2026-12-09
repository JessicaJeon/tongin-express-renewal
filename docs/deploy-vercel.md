# Vercel 연결 · 미리보기 배포 안내

> 목표: GitHub 저장소를 Vercel 프로젝트 `tongin-express-renewal` 에 연결해 **push 할 때마다 미리보기(Preview) 배포**가 되게 한다.
> 실제 도메인(tonginexp.com) 연결·정식 오픈은 하지 않는다.
> 값(키·비밀번호)은 직접 입력한다. 이 문서와 저장소에는 값을 적지 않는다.

## 먼저 알아둘 점

- **Import 직후 첫 배포는 '프로덕션'으로 나간다.** Vercel 은 기본 브랜치(`master`)를 프로덕션으로 배포하고 `tongin-express-renewal.vercel.app` 주소를 붙인다. (실제 도메인과는 무관)
- 이 주소는 Vercel 배포 보호(Standard)로 가려지지 않으므로, **Import 화면에서 `SITE_PASSWORD` 를 먼저 넣고 배포**한다. 그러면 첫 배포부터 비밀번호 창이 뜬다.
- 검색 수집은 `SITE_INDEXABLE` 이 비어 있는 한 모든 배포에서 차단된다 (robots 전체 차단 + noindex).
- Import 후 **프로덕션 브랜치를 `production`(아직 없는 브랜치)으로 바꾸면** 그 뒤 `master` push 는 모두 미리보기 배포가 된다.

## 1. 프로젝트 만들기 (Import)

1. https://vercel.com 로그인 → 오른쪽 위 **Add New…** → **Project**
2. **Import Git Repository** 목록에서 `tongin-express-renewal` 옆 **Import**
   - 목록에 없으면 **Adjust GitHub App Permissions**(또는 Configure GitHub App) → 저장소 접근에 `JessicaJeon/tongin-express-renewal` 추가 → 돌아와서 새로고침
3. **Configure Project** 화면
   - **Project Name**: `tongin-express-renewal`
   - **Framework Preset**: Next.js (자동 선택 확인)
   - **Root Directory**: `./` (그대로)
   - **Build and Output Settings**: 건드리지 않음 (`npm run build`)
4. 같은 화면의 **Environment Variables** 를 펼쳐 아래 '2. 환경변수' 의 이름으로 값을 넣는다.
   - **최소한 `SITE_PASSWORD` 는 여기서 꼭 넣는다** (첫 배포 잠금)
   - 이 화면에서 넣은 값은 Production·Preview·Development 모두에 들어간다. 환경별로 나누고 싶으면 배포 후 Settings 에서 고친다.
5. **Deploy** → 1~2분 뒤 완료 화면. 주소를 열면 비밀번호 창이 뜨는지 확인한다 (아이디는 아무 값, 비밀번호만 확인).

## 2. 환경변수 (Settings → Environment Variables)

값은 직접 입력. 형식은 `README.md` 환경변수 표 참고. **바꾼 뒤에는 Redeploy 해야 반영된다.**

| 이름 | Preview | Production(오픈 전) | 비고 |
|---|---|---|---|
| `SITE_PASSWORD` | 넣기 | 넣기 | 오픈 때 Production 에서 지운다 |
| `SITE_INDEXABLE` | 비움 | 비움 | 오픈 때 Production 에만 `true` |
| `GEMINI_API_KEY` | 넣기 | 넣기 | 없으면 AI 기능이 숨겨진다 |
| `AI_MODEL_FAST` | 선택 | 선택 | 비우면 기본값 |
| `AI_MODEL_CHAT` | `gemini-3.5-flash-lite` 권장 | 같음 | 무료 등급 동안. 유료 전환 후 상위 모델 |
| `AI_MODEL_CHAT_FALLBACK` | 선택 | 선택 | 비우면 `gemini-3.6-flash` |
| `AI_DAILY_LIMIT` | 선택 | 선택 | 비우면 500 |
| `INQUIRY_TARGET` | `sheet` | `sheet` | 비우면 운영에서 접수 실패로 처리 |
| `SHEET_WEBHOOK_URL` | 넣기 | 넣기 | `scripts/google-apps-script/README.md` |
| `SHEET_WEBHOOK_SECRET` | 넣기 | 넣기 | Apps Script 속성과 같은 값 |
| `CS_API_URL` · `CS_API_KEY` | 비움 | 비움 | CS 연동 구현 후 |
| `NAVER_SITE_VERIFICATION` | 비움 | 오픈 직전 | 실제 도메인 연결 후 등록 |
| `GOOGLE_SITE_VERIFICATION` | 비움 | 오픈 직전 | 실제 도메인 연결 후 등록 |

> 미리보기에서 접수 테스트를 하면 **실제 구글시트에 행이 쌓인다.** 테스트 시트를 따로 쓰려면 Preview 에만 다른 `SHEET_WEBHOOK_URL`·`SHEET_WEBHOOK_SECRET` 을 넣는다.

## 3. push 마다 미리보기 배포로 바꾸기

1. 프로젝트 → **Settings** → **Environments** → **Production** → **Branch Tracking** 의 브랜치를 `master` → `production` 으로 바꾸고 저장
   - 화면 구성이 다르면 **Settings → Git → Production Branch** 에서 바꾼다
2. 이후 `master` 에 push 하면 **Preview** 배포가 만들어진다 (Deployments 목록의 Environment 열이 Preview).
3. 정식 오픈 때 프로덕션 브랜치를 다시 정하고(예: `master`) 실제 도메인을 연결한다 — 별도 확인 후 진행.

## 4. 배포 보호 (Deployment Protection)

1. **Settings → Deployment Protection → Vercel Authentication** 켜기 → **Standard Protection** 선택 → Save
2. 미리보기 주소를 열면 Vercel 로그인 화면이 뜨고, 프로젝트에 접근 권한이 있는 계정만 볼 수 있다.
3. 함께 볼 사람
   - 팀(Pro) 계정이면 **Team Settings → Members → Invite** 로 직원 초대
   - 개인(Hobby) 계정이면 본인만 볼 수 있다 → 다른 사람에게는 `SITE_PASSWORD` 를 알려 주는 방식으로 보여 준다
4. Standard Protection 은 프로덕션 주소(`tongin-express-renewal.vercel.app`)는 가리지 않는다 → 그 주소는 `SITE_PASSWORD` 가 가린다.

## 5. Firewall 요청 제한 (8단계 체크리스트)

코드 안의 요청 제한은 서버 메모리 기준이라 Vercel 에서는 대략적이다. 1차 방어를 Vercel Firewall 에 둔다.
**요금제에 따라 요청 제한(Rate Limit) 규칙의 제공 여부·개수가 다르므로 화면에서 확인한다.**

1. 프로젝트 → **Firewall** → **Configure**(또는 Rules) → **New Rule**
2. 규칙 3개 (코드의 제한과 같은 값 권장)

| 규칙 이름 | 조건 (If) | 동작 (Then) |
|---|---|---|
| chat-rate-limit | Request Path **starts with** `/api/chat` | Rate Limit · IP 기준 · 60초에 10회 · 초과 시 429 |
| estimate-parse-rate-limit | Request Path **starts with** `/api/estimate/parse` | Rate Limit · IP 기준 · 60초에 5회 · 초과 시 429 |
| inquiry-rate-limit | Request Path **starts with** `/api/inquiry` | Rate Limit · IP 기준 · 60초에 5회 · 초과 시 429 |

3. **Save** → 오른쪽 위 **Review Changes** → **Publish** (게시해야 적용)
4. 하루 AI 호출 상한(`AI_DAILY_LIMIT`)은 Firewall 로 대신할 수 없다 → 정확히 세려면 KV(Upstash Redis 등) 도입 필요. 코드는 `lib/ai/usage.ts`(UsageStore)·`lib/rate-limit.ts`(RateLimitStore) 의 저장소만 바꾸면 되도록 나눠 두었다. **KV 도입은 확인 후 진행.**

## 6. 기타 확인

- **Settings → Build and Deployment → Node.js Version** 이 22.x 이상인지 확인 (`@google/genai` 요구사항)
- 환경변수를 바꾸면 **Deployments → 최신 배포 ⋯ → Redeploy**
- 배포가 실패하면 Deployments → 해당 배포 → **Build Logs** 의 마지막 오류를 확인
