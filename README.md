# 통인익스프레스 2027 홈페이지 리뉴얼

Next.js 16 사이트. 실행·배포 방법과 환경변수 표는 8단계(Vercel 배포)에서 정리한다.

## AI 모델 전환

- 유료 등급으로 바꾼 뒤에는 코드 수정 없이 환경변수 `AI_MODEL_CHAT` 값만 상위 모델(예: `gemini-3.8-flash`, 비우면 기본값)로 바꾸고 재배포하면 된다 (`AI_MODEL_CHAT_FALLBACK`·`AI_MODEL_FAST`도 같은 방식).
