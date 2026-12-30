'use client';

import { useState, type MouseEvent } from 'react';
import Image from 'next/image';
import { ChevronDown, Crosshair, Phone } from 'lucide-react';
import PhoneLink from '@/components/ui/PhoneLink';
import { FRANCHISEE_UI } from '@/content/board/ui';
import { FRANCHISE_MAP, SIDO_POSITIONS } from '@/content/map-positions';
import { SIDO_BY_REGION, branchTel, branchesBySido, type Branch, type Sido } from '@/content/regions';

const UI = FRANCHISEE_UI;
/** 위치 조정 모드 — 개발 서버에서만 (프로덕션 빌드에서는 코드째 빠진다) */
const DEV = process.env.NODE_ENV === 'development';
/** 지점이 이보다 많은 시·도는 구·시별로 접어서 보여 준다 */
const NEST_OVER = 10;

type Area = { area: string; branches: Branch[] };

/** 권역 순서 (수도권 → 강원 → 충청 → 호남 → 영남 → 제주) */
const DATA = SIDO_BY_REGION.map((sido) => {
  const branches = branchesBySido(sido);
  const areas = branches.reduce<Area[]>((acc, b) => {
    const last = acc.at(-1);
    if (last?.area === b.area) last.branches.push(b);
    else acc.push({ area: b.area, branches: [b] });
    return acc;
  }, []);
  return { sido, branches, areas };
});

const sidoId = (s: Sido) => `franchise-${s}`;
const areaKey = (s: Sido, a: string) => `${s}/${a}`;

/** 가맹점 지도 — 배경 이미지 위 시·도 표시(% 위치) + 시·도별 지점 목록(글자로 페이지에 포함) */
export default function FranchiseMap() {
  const [active, setActive] = useState<Sido>('서울');
  const [openSido, setOpenSido] = useState<Set<Sido>>(() => new Set<Sido>(['서울']));
  const [openAreas, setOpenAreas] = useState<Set<string>>(() => new Set());

  const toggle = <T,>(set: Set<T>, key: T, on: boolean) => {
    const next = new Set(set);
    if (on) next.add(key);
    else next.delete(key);
    return next;
  };

  const select = (sido: Sido) => {
    setActive(sido);
    setOpenSido((prev) => toggle(prev, sido, true));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => document.getElementById(sidoId(sido))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-14">
      {/* 지도 */}
      <div className="mx-auto w-full max-w-md lg:sticky lg:top-28 lg:self-start">
        <MapCanvas active={active} onSelect={select} />
      </div>

      {/* 지점 목록 — 모든 시·도를 글자로 렌더 (검색엔진용), 펼치기·접기 */}
      <div>
        <h3 className="font-serif text-xl font-bold">{UI.listTitle}</h3>
        <div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
          {DATA.filter((d) => d.branches.length > 0).map(({ sido, branches, areas }) => {
            const nested = branches.length > NEST_OVER;
            const allOpen = nested && areas.every((a) => openAreas.has(areaKey(sido, a.area)));
            return (
              <details
                key={sido}
                id={sidoId(sido)}
                open={openSido.has(sido)}
                onToggle={(e) => {
                  const on = e.currentTarget.open;
                  setOpenSido((prev) => (prev.has(sido) === on ? prev : toggle(prev, sido, on)));
                }}
                className="group scroll-mt-24"
              >
                <summary
                  onClick={() => setActive(sido)}
                  className={`flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden ${active === sido ? 'text-bronze' : ''}`}
                >
                  <span className="flex items-baseline gap-2">
                    <span className="text-[16px] font-semibold">{sido}</span>
                    <span className="text-[13px] text-ink-700/80">{UI.count(branches.length)}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" aria-hidden="true" />
                </summary>

                <div className="pb-5">
                  {nested ? (
                    <>
                      <div className="mb-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenAreas((prev) => {
                              const next = new Set(prev);
                              areas.forEach((a) => (allOpen ? next.delete(areaKey(sido, a.area)) : next.add(areaKey(sido, a.area))));
                              return next;
                            })
                          }
                          className="border-b border-ink/30 text-[12.5px] font-semibold text-ink-700 transition hover:border-bronze hover:text-bronze"
                        >
                          {allOpen ? UI.collapseAll : UI.expandAll}
                        </button>
                      </div>
                      <ul className="space-y-2">
                        {areas.map((a) => {
                          const key = areaKey(sido, a.area);
                          return (
                            <li key={a.area}>
                              <details
                                open={openAreas.has(key)}
                                onToggle={(e) => {
                                  const on = e.currentTarget.open;
                                  setOpenAreas((prev) => (prev.has(key) === on ? prev : toggle(prev, key, on)));
                                }}
                                className="group/area rounded-2xl border border-ink/10 bg-white"
                              >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                                  <span className="flex items-baseline gap-2">
                                    <span className="text-[14px] font-semibold">{a.area}</span>
                                    <span className="text-[12.5px] text-ink-700/80">{UI.count(a.branches.length)}</span>
                                  </span>
                                  <ChevronDown className="h-4 w-4 shrink-0 text-ink/50 transition group-open/area:rotate-180" aria-hidden="true" />
                                </summary>
                                <BranchRows branches={a.branches} className="border-t border-ink/10 px-4" />
                              </details>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-ink/10 bg-white px-4">
                      <BranchRows branches={branches} showArea={areas.length > 1 || areas[0]?.area !== sido} />
                    </div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
        <p className="mt-5 text-[12.5px] leading-relaxed text-ink-700/80">{UI.note}</p>
      </div>
    </div>
  );
}

/** 지점 한 줄씩 — 지점명 · (지역) · 전화 */
function BranchRows({ branches, showArea = false, className = '' }: { branches: Branch[]; showArea?: boolean; className?: string }) {
  return (
    <ul className={`divide-y divide-ink/10 ${className}`}>
      {branches.map((b) => {
        const tel = branchTel(b);
        return (
          <li key={b.name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3">
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
              <span className="text-[14px] font-medium">{b.name}</span>
              {b.partner && <span className="rounded-full bg-bronze-pale px-2 py-0.5 text-[11px] font-semibold text-bronze-dark">{UI.partner}</span>}
              {showArea && <span className="text-[12px] text-ink-700/70">{b.area}</span>}
            </span>
            <PhoneLink
              phone={tel}
              label={b.name}
              aria-label={UI.callLabel(b.name, tel)}
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-ink-700 transition hover:text-bronze"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              {tel}
            </PhoneLink>
          </li>
        );
      })}
    </ul>
  );
}

/** 배경 지도 + 시·도 표시 (+ 개발용 위치 조정 모드) */
function MapCanvas({ active, onSelect }: { active: Sido; onSelect: (s: Sido) => void }) {
  const [calibrating, setCalibrating] = useState(false);
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const pick = (e: MouseEvent<HTMLDivElement>) => {
    if (!calibrating) return;
    const r = e.currentTarget.getBoundingClientRect();
    const round = (v: number) => Math.round(v * 10) / 10;
    setPoint({ x: round(((e.clientX - r.left) / r.width) * 100), y: round(((e.clientY - r.top) / r.height) * 100) });
    setCopied(false);
  };
  const snippet = point ? `{ x: ${point.x}, y: ${point.y} }` : '';

  return (
    <div>
      {DEV && (
        <div className="mb-3 rounded-2xl border border-dashed border-bronze/50 bg-bronze-pale/40 p-3 text-[12px]">
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" checked={calibrating} onChange={(e) => setCalibrating(e.target.checked)} className="accent-[#9A6B32]" />
            <Crosshair className="h-3.5 w-3.5" aria-hidden="true" /> {UI.calibrate.toggle} (dev)
          </label>
          {calibrating && (
            <div className="mt-2 space-y-1.5 text-ink-700">
              <p>{UI.calibrate.help}</p>
              {point && (
                <p className="flex items-center gap-2">
                  <code className="rounded bg-white px-2 py-1">{snippet}</code>
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(snippet).then(() => setCopied(true))}
                    className="rounded-full bg-ink px-2.5 py-1 font-semibold text-white"
                  >
                    {copied ? UI.calibrate.copied : 'copy'}
                  </button>
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <div
        role="group"
        aria-label={UI.mapLabel}
        onClick={pick}
        className={`relative select-none ${calibrating ? 'cursor-crosshair' : ''}`}
      >
        <Image
          src={FRANCHISE_MAP.src}
          alt={FRANCHISE_MAP.alt}
          width={FRANCHISE_MAP.width}
          height={FRANCHISE_MAP.height}
          sizes="(min-width: 1024px) 416px, (min-width: 448px) 448px, 100vw"
          className="h-auto w-full"
          priority
        />
        {DATA.map(({ sido, branches }) => {
          const pos = SIDO_POSITIONS[sido];
          const n = branches.length;
          const on = active === sido;
          return (
            <button
              key={sido}
              type="button"
              disabled={n === 0}
              onClick={() => onSelect(sido)}
              aria-pressed={n ? on : undefined}
              aria-controls={n ? sidoId(sido) : undefined}
              aria-label={UI.badgeLabel(sido, n)}
              title={UI.badgeLabel(sido, n)}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-semibold leading-none shadow-md transition sm:px-2.5 sm:text-[12px] ${
                calibrating ? 'pointer-events-none opacity-60' : ''
              } ${
                n === 0
                  ? 'cursor-default border border-ink/10 bg-white/70 text-ink/35 shadow-none'
                  : on
                    ? 'z-10 bg-bronze text-white ring-2 ring-white'
                    : 'bg-ink text-white hover:bg-bronze-dark'
              }`}
            >
              {sido}
              <span className={n === 0 ? '' : on ? 'text-white/90' : 'text-bronze-light'}>{n}</span>
            </button>
          );
        })}
        {calibrating && point && (
          <span
            aria-hidden="true"
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-red-600 shadow"
          />
        )}
      </div>
    </div>
  );
}
