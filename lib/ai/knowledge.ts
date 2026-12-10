/**
 * 챗봇 지식 문서 — 사이트에 이미 있는 콘텐츠로 자동 조립한다 (따로 쓰는 knowledge.md 없음)
 *
 * 재료: lib/company.ts · content/home.ts(서비스·절차) · content/pages/* · content/legal/regulation.md(요약) · lib/nav.ts · content/board/faq.json
 * 제외: 'TODO' 가 들어간 문장, '샘플' 표기 문장, 확인되지 않은 FAQ(confirmed:false), 이미지·아이콘·주소(URL) 값, 지점 샘플 데이터
 *
 * 콘텐츠가 바뀌면 다음 캐시 갱신(cacheLife 'days') 때 자동 반영된다. 즉시 반영은 revalidateTag('ai-knowledge').
 * FAQ 는 전부 넣지 않고, 질문마다 관련 있는 것만 골라 붙인다 (pickFaqs — 요청을 가볍게 유지).
 */
import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { cacheLife, cacheTag } from 'next/cache';
import { PROCESS, SERVICE_CARDS } from '@/content/home';
import * as company from '@/content/pages/company';
import * as delivery from '@/content/pages/delivery';
import * as homecare from '@/content/pages/homecare';
import * as indoor from '@/content/pages/indoor';
import * as international from '@/content/pages/international';
import * as land from '@/content/pages/land';
import * as membership from '@/content/pages/membership';
import * as outdoor from '@/content/pages/outdoor';
import * as shopping from '@/content/pages/shopping';
import * as storage from '@/content/pages/storage';
import { getFaqs } from '@/lib/content/board';
import { COMPANY, WAREHOUSES } from '@/lib/company';
import { PAGES, SITEMAP } from '@/lib/nav';

export type KnowledgeFaq = { id: string; category: string; q: string; a: string; link?: { label: string; href: string } };

export type ChatKnowledge = {
  /** 항상 넣는 본문 (회사·서비스·페이지·규정 요약) */
  core: string;
  /** 확인된 FAQ (질문마다 일부만 골라 붙임) */
  faqs: KnowledgeFaq[];
  /** 링크로 안내해도 되는 경로 */
  paths: string[];
};

/* ---------- 문장 거르기 ---------- */

const SKIP_KEYS = new Set(['src', 'alt', 'href', 'url', 'mapUrl', 'icon', 'eng', 'ratio', 'image', 'images', 'heroImage', 'id', 'seal', 'modal', 'dark', 'step']);

/** 지식으로 쓰지 않는 문장 */
function usable(s: string): boolean {
  const t = s.trim();
  if (t.length < 2) return false;
  if (/TODO|샘플|자리표시자|placeholder/i.test(t)) return false;
  if (/^https?:\/\//.test(t) || t.startsWith('/')) return false;
  if (/^[A-Z0-9 &·.\-/]+$/.test(t)) return false; // 영문 대문자 라벨 (OUR SERVICES 등)
  return true;
}

/** 콘텐츠 객체에서 화면 문장만 꺼낸다 (구조가 페이지마다 달라도 동작하도록 일반적으로 훑음) */
function collectText(value: unknown, out: string[], depth = 0): void {
  if (depth > 8 || value == null) return;
  if (typeof value === 'string') {
    if (usable(value)) out.push(value.replace(/\s*\n\s*/g, ' ').trim());
    return;
  }
  if (Array.isArray(value)) {
    for (const v of value) collectText(v, out, depth + 1);
    return;
  }
  if (typeof value === 'object') {
    // React 컴포넌트(아이콘) 등은 건너뛴다
    if ('$$typeof' in (value as object)) return;
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SKIP_KEYS.has(k) || typeof v === 'function') continue;
      collectText(v, out, depth + 1);
    }
  }
}

function section(title: string, modules: Record<string, unknown>[]): string {
  const lines: string[] = [];
  for (const m of modules) collectText(m, lines);
  const unique = [...new Set(lines)];
  return unique.length ? `## ${title}\n${unique.map((l) => `- ${l}`).join('\n')}` : '';
}

/* ---------- 피해보상규정 요약 ---------- */

/** 01·02 절(절차·분쟁 해결 기준) 본문 + 03 표준약관은 조항 제목만 (판단은 하지 않고 /regulation 으로 안내) */
function regulationSummary(): string {
  const raw = readFileSync(path.join(process.cwd(), 'content', 'legal', 'regulation.md'), 'utf8');
  const body = raw
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .split(/\r?\n/)
    .filter((l) => !/^#\s/.test(l) && usable(l) || /^#{2,4}\s/.test(l))
    .join('\n');
  const idx3 = body.search(/^##\s+03\./m);
  const head = (idx3 > 0 ? body.slice(0, idx3) : body).replace(/\n{3,}/g, '\n\n').trim();
  const articles = idx3 > 0 ? [...body.slice(idx3).matchAll(/^####\s+(.+)$/gm)].map((m) => m[1].trim()) : [];
  return [
    '## 피해보상규정 요약 (자세한 내용·판단은 /regulation 페이지와 상담원 안내)',
    head.replace(/^#+\s*/gm, '### '),
    articles.length ? `### 이사화물 표준약관 조항 목록\n${articles.join(' · ')}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/* ---------- 조립 ---------- */

export async function getChatKnowledge(): Promise<ChatKnowledge> {
  'use cache';
  cacheLife('days');
  cacheTag('ai-knowledge', 'faq');

  const companyInfo = [
    '## 회사 정보',
    `- 상호: ${COMPANY.name} (${COMPANY.brandKo}, ${COMPANY.brandEn})`,
    `- ${COMPANY.tagline} · ${COMPANY.slogan}`,
    `- 대표번호: ${COMPANY.phone} · 이메일: ${COMPANY.email} · 카카오톡 상담: 채널 '통인익스프레스'`,
    `- 전화 상담: 상담원 ${COMPANY.agentHours}. ${COMPANY.afterHours} (AI 상담사는 대표번호로 받는 전화 접수이며, 이 홈페이지 챗봇과는 별개)`,
    `- 본사: ${COMPANY.address}`,
    `- 실외창고: ${WAREHOUSES.outdoor.name} (${WAREHOUSES.outdoor.address})`,
    '- 서비스 약속: 1:1 베테랑 전담팀 · 특수 포장재 100% 정품 · 7일 무상 사후 점검 · 전국 17개 시·도',
  ].join('\n');

  const pageList = [
    '## 사이트 페이지 (링크 안내용 — 이 경로만 사용)',
    ...SITEMAP.filter((p) => p !== '/').map((p) => `- ${p} : ${PAGES[p].label} — ${PAGES[p].description}`),
  ].join('\n');

  const parts = [
    companyInfo,
    section('주요 서비스와 진행 절차', [{ SERVICE_CARDS, PROCESS }]),
    section('회사소개 (/company)', [company]),
    section('국내이사 (/delivery)', [delivery]),
    section('해외이사 (/international)', [international]),
    section('보관이사 공통 (/indoor, /outdoor)', [storage]),
    section('실내창고 (/indoor)', [indoor]),
    section('실외창고 (/outdoor)', [outdoor]),
    section('토탈홈케어 (/homecare)', [homecare]),
    section('부동산서비스 (/land)', [land]),
    section('통인멤버십 (/membership)', [membership]),
    section('입주전용관 (/shopping)', [shopping]),
    regulationSummary(),
    pageList,
  ].filter(Boolean);

  const faqs = (await getFaqs())
    .filter((f) => f.confirmed && usable(f.q) && usable(f.a))
    .map((f) => ({ id: f.id, category: f.category, q: f.q, a: f.a, link: f.link }));

  return { core: parts.join('\n\n'), faqs, paths: SITEMAP.filter((p) => p !== '/') };
}

/* ---------- 질문별 관련 FAQ 고르기 (새 패키지 없이 글자 2-gram 겹침 점수) ---------- */

function grams(s: string): Set<string> {
  const t = s.toLowerCase().replace(/[^0-9a-z가-힣]+/g, ' ');
  const out = new Set<string>();
  for (const w of t.split(' ').filter(Boolean)) {
    if (w.length === 1) out.add(w);
    for (let i = 0; i < w.length - 1; i++) out.add(w.slice(i, i + 2));
  }
  return out;
}

/** 이번 질문(과 직전 대화 몇 줄)과 겹치는 FAQ 상위 n개 */
export function pickFaqs(faqs: KnowledgeFaq[], query: string, n = 8): KnowledgeFaq[] {
  const q = grams(query);
  if (q.size === 0) return [];
  const scored = faqs.map((f) => {
    const qg = grams(f.q);
    const ag = grams(f.a);
    let score = 0;
    for (const g of q) {
      if (qg.has(g)) score += 2;
      else if (ag.has(g)) score += 0.5;
    }
    return { f, score: score / Math.sqrt(qg.size + 4) };
  });
  return scored
    .filter((s) => s.score > 0.6)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((s) => s.f);
}

export function faqBlock(faqs: KnowledgeFaq[]): string {
  if (!faqs.length) return '';
  return [
    '## 관련 자주묻는질문 (/customer/qna)',
    ...faqs.map((f) => `Q. ${f.q}\nA. ${f.a.replace(/\s*\n\s*/g, ' ')}${f.link ? ` (관련: ${f.link.href})` : ''}`),
  ].join('\n\n');
}
