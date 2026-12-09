'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUpRight, Headset, Loader2, MessageCircle, Phone, RotateCcw, Send, ShieldCheck, X } from 'lucide-react';
import { CHAT_FALLBACK, CHAT_UI as T } from '@/content/ai/chat';
import { maskPii } from '@/lib/ai/pii';
import { COMPANY } from '@/lib/company';
import { PAGES } from '@/lib/nav';
import PhoneLink from '@/components/ui/PhoneLink';

/** lib/ai/prompts/chat.ts CHAT_LIMITS 와 같은 값 (서버 전용 파일이라 여기서 다시 둔다) */
const MAX_CHARS = 500;
const MAX_TURNS = 20;
const AGENT_AFTER = 5;
const MAX_LINKS = 2;
const STORAGE_KEY = 'tongin:chat:v1';

type Msg = {
  role: 'user' | 'assistant';
  /** 고객 메시지는 가린 뒤의 내용만 보관 */
  text: string;
  /** 고객 메시지에서 개인정보를 가렸는지 */
  pii?: boolean;
  /** AI 답변이 실패 문구인지 (다음 요청 이력에서 뺀다) */
  error?: boolean;
};

type Props = { open: boolean; onClose: () => void };

const LINK_RE = /\[\[\s*(\/[a-z0-9/_-]*)\s*\]\]/gi;

/** 답변에서 [[/경로]] 표시를 떼어 링크 목록으로 — 사이트에 있는 경로만 */
function splitLinks(text: string): { body: string; links: { href: string; label: string }[] } {
  const links: { href: string; label: string }[] = [];
  for (const m of text.matchAll(LINK_RE)) {
    const href = m[1].replace(/\/+$/, '') || '/';
    const page = PAGES[href];
    if (page && !links.some((l) => l.href === href) && links.length < MAX_LINKS) links.push({ href, label: page.label });
  }
  const body = text
    .replace(LINK_RE, '')
    .replace(/\[\[[^\]]*$/, '') // 스트리밍 중 덜 들어온 표시
    .replace(/\*\*/g, '')
    .replace(/^#+\s*/gm, '')
    .trim();
  return { body, links };
}

function loadHistory(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Msg[]).filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * AI 상담 창 — 데스크톱: 우하단 팝업 / 모바일: 전체 화면
 * 대화 기록은 이 브라우저 탭의 sessionStorage 에만 (창을 닫으면 삭제, 서버 저장 없음)
 */
export default function ChatPanel({ open, onClose }: Props) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // 기록 불러오기 (브라우저에서만)
  useEffect(() => {
    setMessages(loadHistory());
  }, []);

  useEffect(() => {
    try {
      if (messages.length) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
      else sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* 저장 불가(사생활 보호 모드 등) — 무시 */
    }
  }, [messages]);

  // 열릴 때 입력칸으로 포커스, 모바일 전체 화면이면 뒤 페이지 스크롤 잠금
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    if (mobile) document.documentElement.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      if (mobile) document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  // 새 내용이 오면 아래로
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  const userTurns = messages.filter((m) => m.role === 'user').length;
  const limitReached = userTurns >= MAX_TURNS;

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, MAX_CHARS);
      if (!text || busy || limitReached) return;
      const masked = maskPii(text);
      const userMsg: Msg = { role: 'user', text: masked.text, pii: masked.phone || masked.address || undefined };
      const history = [...messages, userMsg];
      setMessages([...history, { role: 'assistant', text: '' }]);
      setInput('');
      setBusy(true);

      const setAnswer = (fn: (prev: Msg) => Msg) =>
        setMessages((prev) => {
          const next = prev.slice();
          next[next.length - 1] = fn(next[next.length - 1]);
          return next;
        });

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          // 실패 문구는 이력에서 빼고, 최근 턴만 보낸다 (서버 제한: 20턴)
          body: JSON.stringify({ messages: history.filter((m) => !m.error && m.text).map(({ role, text }) => ({ role, text })).slice(-MAX_TURNS * 2) }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body || !res.headers.get('content-type')?.includes('ndjson')) {
          const data = (await res.json().catch(() => null)) as { message?: string } | null;
          setAnswer(() => ({ role: 'assistant', text: data?.message ?? CHAT_FALLBACK.default, error: true }));
          return;
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = '';
        let got = false;
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split('\n');
          buf = lines.pop() ?? '';
          for (const l of lines) {
            if (!l.trim()) continue;
            const ev = JSON.parse(l) as { type: string; text?: string; message?: string; pii?: boolean };
            if (ev.type === 'meta' && ev.pii) {
              setMessages((prev) => prev.map((m, i) => (i === prev.length - 2 ? { ...m, pii: true } : m)));
            } else if (ev.type === 'delta' && ev.text) {
              got = true;
              setAnswer((m) => ({ ...m, text: m.text + ev.text }));
            } else if (ev.type === 'error') {
              setAnswer((m) => (got ? { ...m, text: `${m.text}\n\n${ev.message ?? CHAT_FALLBACK.default}` } : { role: 'assistant', text: ev.message ?? CHAT_FALLBACK.default, error: true }));
            }
          }
        }
        if (!got) setAnswer((m) => (m.text ? m : { role: 'assistant', text: CHAT_FALLBACK.default, error: true }));
      } catch {
        if (!ctrl.signal.aborted) setAnswer(() => ({ role: 'assistant', text: CHAT_FALLBACK.default, error: true }));
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, limitReached, messages],
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const onInputKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter 보내기 · Shift+Enter 줄바꿈 (한글 조합 중에는 보내지 않음)
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  };

  const onPanelKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    // 모바일 전체 화면에서는 Tab 이 창 밖으로 나가지 않게
    if (e.key === 'Tab' && window.matchMedia('(max-width: 767px)').matches && panelRef.current) {
      const f = [...panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea:not([disabled])')];
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setBusy(false);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      hidden={!open}
      onKeyDown={onPanelKey}
      className="fixed inset-0 z-[60] flex flex-col bg-hanji text-ink md:inset-auto md:bottom-6 md:right-6 md:h-[min(640px,calc(100dvh-3rem))] md:w-[400px] md:overflow-hidden md:rounded-3xl md:border md:border-ink/10 md:shadow-2xl print:hidden"
    >
      {/* 머리 */}
      <div className="flex items-center gap-3 bg-ink px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] text-white">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-bronze-light/40 font-serif text-sm font-bold text-bronze-light">通</span>
        <div className="min-w-0 flex-1">
          <h2 id="chat-title" className="font-serif text-[17px] font-bold">
            {T.title}
          </h2>
          <p className="truncate text-[12px] text-white/60">{T.subtitle}</p>
        </div>
        {messages.length > 0 && (
          <button type="button" onClick={reset} aria-label={T.reset} title={T.reset} className="grid h-9 w-9 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button type="button" onClick={onClose} aria-label={T.close} className="grid h-9 w-9 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* 대화 */}
      <div ref={listRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5" role="log" aria-live="polite" aria-relevant="additions text">
        <Bubble role="assistant">{T.greeting}</Bubble>

        {userTurns === 0 && (
          <div>
            <p className="mb-2 px-1 text-[12px] font-semibold text-ink/65">{T.suggestionsTitle}</p>
            <div className="flex flex-wrap gap-2">
              {T.suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void send(q)}
                  disabled={busy}
                  className="rounded-full border border-ink/15 bg-white px-3.5 py-2 text-[13px] font-medium transition hover:border-bronze hover:text-bronze"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => {
          if (m.role === 'user') {
            return (
              <div key={i}>
                <Bubble role="user">{m.text}</Bubble>
                {m.pii && (
                  <p className="ml-auto mt-2 max-w-[88%] rounded-2xl border border-bronze/30 bg-bronze-pale/60 px-3.5 py-2.5 text-[12px] leading-relaxed text-ink-700">
                    <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                    {T.piiNotice}{' '}
                    <Link href="/quote" onClick={onClose} className="font-semibold underline underline-offset-2">
                      {T.piiLink}
                    </Link>
                  </p>
                )}
              </div>
            );
          }
          const { body, links } = splitLinks(m.text);
          const pending = busy && i === messages.length - 1 && !body;
          return (
            <div key={i}>
              {pending ? (
                <Bubble role="assistant">
                  <span className="inline-flex items-center gap-2 text-ink/65">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> {T.thinking}
                  </span>
                </Bubble>
              ) : (
                <Bubble role="assistant" error={m.error}>
                  {body}
                </Bubble>
              )}
              {links.length > 0 && !(busy && i === messages.length - 1) && (
                <div className="mt-2 flex flex-wrap gap-2 pl-1" aria-label={T.linksTitle}>
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-full border border-bronze/40 bg-white px-3 py-1.5 text-[12px] font-semibold text-bronze-dark transition hover:bg-bronze hover:text-white"
                    >
                      {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {userTurns >= AGENT_AFTER && !busy && (
          <div className="rounded-2xl border border-ink/10 bg-white p-4">
            <p className="flex items-center gap-2 text-[13px] font-semibold">
              <Headset className="h-4 w-4 text-bronze" aria-hidden="true" /> {T.agentTitle}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <PhoneLink className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink-800">
                <Phone className="h-4 w-4" aria-hidden="true" /> {T.agentPhone}
              </PhoneLink>
              <a
                href={COMPANY.kakao}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FEE500] px-3 py-2.5 text-[13px] font-semibold text-[#191919]"
              >
                <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" /> {T.agentKakao}
              </a>
            </div>
          </div>
        )}

        {limitReached && !busy && <Bubble role="assistant">{T.limitReached}</Bubble>}
      </div>

      {/* 입력 */}
      <form onSubmit={submit} className="border-t border-ink/10 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        <div className="flex items-end gap-2">
          <label htmlFor="chat-input" className="sr-only">
            {T.inputLabel}
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            rows={1}
            maxLength={MAX_CHARS}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onInputKey}
            disabled={limitReached}
            placeholder={T.placeholder}
            className="field max-h-28 min-h-11 flex-1 resize-none rounded-2xl border border-ink/15 bg-hanji px-3.5 py-2.5 text-[14px] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={busy || !input.trim() || limitReached}
            aria-label={T.send}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-bronze text-white shadow-glow transition hover:bg-bronze-dark disabled:opacity-40 disabled:shadow-none"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
        <div className="mt-2 flex items-start justify-between gap-3 text-[11px] text-ink/65">
          <p>{T.disclaimer}</p>
          <span className="shrink-0 tabular-nums">{T.counter(input.length, MAX_CHARS)}</span>
        </div>
      </form>
    </div>
  );
}

function Bubble({ role, error, children }: { role: 'user' | 'assistant'; error?: boolean; children: React.ReactNode }) {
  if (role === 'user') {
    return (
      <p className="ml-auto w-fit max-w-[88%] whitespace-pre-line rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14px] leading-relaxed text-white">{children}</p>
    );
  }
  return (
    <p
      className={`w-fit max-w-[92%] whitespace-pre-line rounded-2xl rounded-bl-md border px-4 py-3 text-[14px] leading-relaxed ${
        error ? 'border-red-200 bg-red-50 text-red-800' : 'border-ink/10 bg-white'
      }`}
    >
      {children}
    </p>
  );
}
