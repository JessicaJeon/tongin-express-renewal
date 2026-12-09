import Form from 'next/form';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { BOARD_UI } from '@/content/board/ui';

/** 목록 URL — 빈 값은 빼고, 1페이지는 page 를 생략 */
export function boardHref(path: string, params: Record<string, string | number | undefined>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === '' || (k === 'page' && Number(v) <= 1)) continue;
    sp.set(k, String(v));
  }
  const qs = sp.toString();
  return qs ? `${path}?${qs}` : path;
}

/** 쿼리 값 하나 꺼내기 (?q=a&q=b 면 첫 값) */
export function firstParam(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v) ?? '';
}

/** 분류 탭 — 링크라서 뒤로가기·새 탭 열기가 그대로 동작 */
export function CategoryTabs({
  path,
  label,
  options,
  current,
  keep,
  param = 'category',
}: {
  path: string;
  label: string;
  /** 쿼리 이름 (기본 category) */
  param?: string;
  /** value '' = 전체 */
  options: readonly { value: string; label: string }[];
  current: string;
  /** 탭을 바꿔도 유지할 쿼리 (예: 검색어) */
  keep?: Record<string, string>;
}) {
  return (
    <nav aria-label={label}>
      <ul className="no-scrollbar relative -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {options.map((o) => {
          const active = o.value === current;
          return (
            <li key={o.value || 'all'} className="shrink-0">
              <Link
                href={boardHref(path, { ...keep, [param]: o.value })}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex rounded-full px-4 py-2 text-[13.5px] font-semibold transition ${
                  active ? 'bg-ink text-white' : 'border border-ink/15 bg-white text-ink-700 hover:border-ink'
                }`}
              >
                {o.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** 제목 검색 — next/form: 제출하면 ?q= 로 이동 (클라이언트 내비게이션, JS 없이도 동작) */
export function BoardSearch({
  path,
  q,
  hidden,
  label = BOARD_UI.searchLabel,
  placeholder = BOARD_UI.searchPlaceholder,
}: {
  path: string;
  q: string;
  hidden?: Record<string, string>;
  label?: string;
  placeholder?: string;
}) {
  return (
    <Form action={path} role="search" className="flex w-full items-center gap-2 sm:w-auto">
      {hidden &&
        Object.entries(hidden).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
      <label htmlFor="board-q" className="sr-only">
        {label}
      </label>
      <div className="relative flex-1 sm:w-72">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
        <input
          id="board-q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder={placeholder}
          className="field w-full rounded-full border border-ink/15 bg-white py-2.5 pl-10 pr-4 text-[14px]"
        />
      </div>
      <button type="submit" className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-ink-800">
        {BOARD_UI.searchButton}
      </button>
      {q && (
        <Link
          href={boardHref(path, hidden ?? {})}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ink-700 transition hover:border-ink"
          aria-label={BOARD_UI.resetSearch}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </Form>
  );
}

/** 페이지 번호 */
export function Pagination({
  path,
  page,
  totalPages,
  params,
}: {
  path: string;
  page: number;
  totalPages: number;
  params: Record<string, string>;
}) {
  if (totalPages <= 1) return null;
  // 첫·끝 페이지와 현재 ±1 만 보이고 사이는 … (좁은 화면에서도 한 줄)
  const pages: (number | 'gap')[] = [];
  for (let n = 1; n <= totalPages; n++) {
    if (n === 1 || n === totalPages || Math.abs(n - page) <= 1) pages.push(n);
    else if (pages[pages.length - 1] !== 'gap') pages.push('gap');
  }
  const arrow = 'grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:border-ink';
  return (
    <nav aria-label={BOARD_UI.pagination} className="mt-10 flex items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link href={boardHref(path, { ...params, page: page - 1 })} className={arrow} aria-label={BOARD_UI.prevPage}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={`${arrow} pointer-events-none opacity-30`} aria-hidden="true">
          <ChevronLeft className="h-4 w-4" />
        </span>
      )}
      {pages.map((n, i) =>
        n === 'gap' ? (
          <span key={`gap-${i}`} className="px-1 text-ink/40" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={n}
            href={boardHref(path, { ...params, page: n })}
            aria-current={n === page ? 'page' : undefined}
            className={`grid h-10 min-w-10 place-items-center rounded-full px-3 text-[14px] font-semibold transition ${
              n === page ? 'bg-ink text-white' : 'text-ink-700 hover:bg-ink/5'
            }`}
          >
            {/* 보이는 숫자가 접근 가능한 이름에 포함되도록 aria-label 대신 숨김 글자 */}
            {n}
            <span className="sr-only">{BOARD_UI.pageSuffix}</span>
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={boardHref(path, { ...params, page: page + 1 })} className={arrow} aria-label={BOARD_UI.nextPage}>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={`${arrow} pointer-events-none opacity-30`} aria-hidden="true">
          <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}

/** 결과 없음 */
export function BoardEmpty({ title = BOARD_UI.emptyTitle, desc = BOARD_UI.emptyDesc }: { title?: string; desc?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
      <p className="font-serif text-lg font-bold">{title}</p>
      <p className="mt-2 text-[14px] text-ink-700/80">{desc}</p>
    </div>
  );
}

/** 샘플 데이터 배지 */
export function SampleBadge() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-ink/15 px-2 py-0.5 text-[11px] font-semibold text-ink-700/80">
      {BOARD_UI.sampleBadge}
    </span>
  );
}

/** 2026-12-08 → 2026.12.08 */
export const formatDate = (d: string) => d.replaceAll('-', '.');
