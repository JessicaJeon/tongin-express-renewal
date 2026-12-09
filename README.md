# 통인익스프레스 2027 홈페이지 리뉴얼

Next.js 16(App Router) · TypeScript · Tailwind CSS v4 사이트. 작업 규칙은 `CLAUDE.md`, 단계별 진행은 `PROMPTS.md`.

## 실행

Node.js **22 이상**이 필요하다 (`@google/genai` 요구사항).

```bash
npm install
cp .env.example .env.local   # 값 채우기 (아래 표) — .env.local 은 커밋하지 않는다
npm run dev                  # http://localhost:3000
npm run build && npm run start   # 운영과 같은 모드로 확인
```

## 환경변수

로컬은 `.env.local`, Vercel 은 **Settings → Environment Variables** 에 같은 이름으로 넣는다. 형식 설명은 `.env.example` 에 있다.

> **환경변수를 바꾸면 반드시 재배포한다.** AI 버튼 표시 여부, 검색 차단, 사이트 인증 태그는 빌드할 때 정해진다.
> Vercel: Deployments → 최신 배포 ⋯ → **Redeploy**.

| 이름 | 용도 | 필수 | 형식 예시 (실제 값 아님) |
|---|---|---|---|
| `GEMINI_API_KEY` | Gemini API 키. 없으면 AI 견적 도우미·챗봇이 숨겨진다 | AI 사용 시 | `AIza…` 형태의 긴 문자열 |
| `AI_MODEL_FAST` | 견적 문장 해석 모델. 쉼표로 예비 모델 | 선택 | `gemini-3.5-flash-lite,gemini-3.1-flash-lite` |
| `AI_MODEL_CHAT` | 챗봇 모델 | 선택 | `gemini-3.5-flash-lite` (유료 등급 후 `gemini-3.8-flash`) |
| `AI_MODEL_CHAT_FALLBACK` | 챗봇 예비 모델(1회 재시도) | 선택 | `gemini-3.6-flash` |
| `AI_DAILY_LIMIT` | 사이트 전체 하루 AI 호출 상한 (기본 500) | 선택 | `500` |
| `INQUIRY_TARGET` | 접수 폼 전달처 | **운영 필수** | `sheet` / `cs` / `sheet,cs` |
| `SHEET_WEBHOOK_URL` | 구글시트 Apps Script 웹앱 주소 | `sheet` 사용 시 | `https://script.google.com/macros/s/…/exec` |
| `SHEET_WEBHOOK_SECRET` | 구글시트 웹앱 공유 비밀값 | `sheet` 사용 시 | 긴 무작위 문자열 |
| `CS_API_URL` · `CS_API_KEY` | 회사 CS 시스템 연동 (구현 대기) | `cs` 사용 시 | — |
| `NAVER_SITE_VERIFICATION` | 네이버 서치어드바이저 소유 확인 | 선택(오픈 전) | HTML 태그의 `content` 값 |
| `GOOGLE_SITE_VERIFICATION` | 구글 서치콘솔 소유 확인 | 선택(오픈 전) | HTML 태그의 `content` 값 |
| `SITE_INDEXABLE` | 검색엔진 수집 허용 (프로덕션 + `true` 일 때만) | 오픈 때 | `true` |
| `SITE_PASSWORD` | 사이트 비밀번호 잠금 (값이 있으면 켜짐) | 오픈 전 권장 | 팀에서 정한 비밀번호 |

## 배포 (Vercel)

- 프로젝트 이름 `tongin-express-renewal`, GitHub `JessicaJeon/tongin-express-renewal` 연결.
- 연결 순서·환경변수 입력·배포 보호·Firewall 설정: **`docs/deploy-vercel.md`**
- 미리보기 배포 후 확인 목록: **`docs/preview-checklist.md`**
- 오픈 전에는 `SITE_INDEXABLE` 을 비워 두고 `SITE_PASSWORD` 를 켜 둔다. 실제 도메인 연결·프로덕션 배포는 별도 확인 후 진행.

## AI 모델 전환

- 유료 등급으로 바꾼 뒤에는 코드 수정 없이 환경변수 `AI_MODEL_CHAT` 값만 상위 모델(예: `gemini-3.8-flash`, 비우면 기본값)로 바꾸고 재배포하면 된다 (`AI_MODEL_CHAT_FALLBACK`·`AI_MODEL_FAST`도 같은 방식).
- AI 호출은 `lib/ai/provider.ts` 한 곳에서만 한다. 다른 AI 로 바꿀 때도 이 파일만 고친다.

## 참고 문서

| 문서 | 내용 |
|---|---|
| `docs/image-list.md` | 필요한 사진 목록·권장 크기·용량 |
| `docs/redirects-draft.md` | 기존 사이트 주소 301 리다이렉트 초안 (확정 전) |
| `scripts/google-apps-script/README.md` | 구글시트 접수 설정 |
