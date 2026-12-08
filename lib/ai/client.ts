/**
 * Google Gemini 클라이언트 (서버 전용)
 * - 키: GEMINI_API_KEY (회사 Google AI Studio 키, .env.local / Vercel 환경변수)
 * - 모델: AI_MODEL_FAST(견적 문장 해석) · AI_MODEL_CHAT(챗봇). 비우면 아래 기본값
 *   기본값은 2026-12 Google AI 문서(aistudio.google.com/docs/models) 기준 Stable 모델
 *   쉼표로 여러 개를 적으면 앞의 모델이 과부하(503)일 때 다음 모델로 넘어간다 (예: gemini-3.5-flash-lite,gemini-3.1-flash-lite)
 * 화면·API 코드는 이 파일을 직접 쓰지 않고 lib/ai/provider.ts 의 함수만 부른다.
 */
import 'server-only';
import { GoogleGenAI } from '@google/genai';

export type AiModelKind = 'fast' | 'chat';

/** [기본 모델, 과부하 시 대체 모델…] — 2026-12-08 측정에서 3.5-flash-lite 가 503(high demand)을 자주 돌려 3.1-flash-lite 를 대체로 둔다 */
export const AI_DEFAULT_MODELS: Record<AiModelKind, readonly string[]> = {
  fast: ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'],
  chat: ['gemini-3.8-flash'],
};

/** 키가 설정되어 있는지 — 없으면 AI 버튼을 숨기고 기존 기능만 동작 */
export function isAiEnabled(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

/** 시도할 모델 순서 */
export function aiModels(kind: AiModelKind): string[] {
  const env = kind === 'fast' ? process.env.AI_MODEL_FAST : process.env.AI_MODEL_CHAT;
  const list = (env ?? '')
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);
  return list.length ? list : [...AI_DEFAULT_MODELS[kind]];
}

let client: GoogleGenAI | null = null;

export function geminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error('GEMINI_API_KEY 미설정');
  client ??= new GoogleGenAI({ apiKey });
  return client;
}
