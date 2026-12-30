'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Handshake, MapPinned, Phone, Radar } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import Reveal from '@/components/ui/Reveal';
import { NETWORK } from '@/content/home';
import { DEFAULT_REGION_ID, REGIONS } from '@/content/regions';
import PhoneLink from '@/components/ui/PhoneLink';
import { COMPANY } from '@/lib/company';

/** 전국 네트워크 — 권역 버튼을 누르면 그 권역의 가맹점 목록으로 전환 (원본 renderRegion) */
export default function RegionExplorer() {
  const [regionId, setRegionId] = useState(DEFAULT_REGION_ID);
  const r = REGIONS.find((x) => x.id === regionId) ?? REGIONS[0];
  const franchise = r.branches.filter((b) => !b.partner);
  const partners = r.branches.filter((b) => b.partner);
  /** 지역(구·시)별 묶음 — content/regions.ts 순서 유지 */
  const areas = franchise.reduce<{ area: string; names: string[] }[]>((acc, b) => {
    const last = acc.at(-1);
    if (last?.area === b.area) last.names.push(b.name);
    else acc.push({ area: b.area, names: [b.name] });
    return acc;
  }, []);

  return (
    <Reveal className="mt-20 grid overflow-hidden rounded-[32px] border border-ink/10 lg:grid-cols-[1fr_1.1fr]">
      <div className="bg-ink p-7 text-white sm:p-10">
        <SectionTitle
          as="h3"
          tone="dark"
          label={NETWORK.label}
          title={
            <>
              {NETWORK.titleLines[0]}
              <br />
              {NETWORK.titleLines[1]}
            </>
          }
          titleClassName="font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-9"
          description={NETWORK.description}
          descriptionClassName="mt-4 text-[14px] leading-relaxed text-white/60"
        />

        <div className="no-scrollbar mt-7 flex flex-wrap gap-2" role="group" aria-label={NETWORK.regionsLabel}>
          {REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setRegionId(reg.id)}
              aria-pressed={reg.id === regionId}
              className="region rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white/85 transition hover:border-bronze-light"
            >
              {reg.name}
            </button>
          ))}
        </div>
      </div>

      <div className="hanji-texture relative p-7 sm:p-10">
        {/* key 변경 → .flash 재생 */}
        <div key={r.id} className="flash" aria-live="polite">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
              <MapPinned className="h-6 w-6 text-bronze-light" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-bronze">REGION</p>
              <p className="font-serif text-2xl font-bold">
                {r.name} {NETWORK.regionSuffix}
              </p>
            </div>
            <p className="ml-auto text-right text-[13px] font-semibold text-ink-700">{NETWORK.count(franchise.length, partners.length)}</p>
          </div>
          <p className="mt-5 flex items-center gap-2 text-[13.5px] text-ink-700">
            <Radar className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
            {NETWORK.coverLabel}: <strong>{r.cover}</strong>
          </p>

          {franchise.length > 0 && (
            <>
              <p className="mt-6 text-[12px] font-semibold tracking-wider text-ink/65">{NETWORK.listLabel}</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-4">
                {areas.map((a) => (
                  <li key={a.area} className={`flex min-w-0 flex-col gap-1 sm:flex-row sm:items-start sm:gap-3 ${a.names.length >= 3 ? 'col-span-2' : a.names.length === 2 ? 'col-span-2 sm:col-span-1' : ''}`}>
                    <span className="shrink-0 text-[12px] font-semibold text-bronze sm:w-14 sm:pt-1.5">{a.area}</span>
                    <ul className="flex flex-wrap gap-1.5" aria-label={a.area}>
                      {a.names.map((n) => (
                        <li key={n} className="rounded-full border border-ink/10 bg-white px-3 py-1 text-[13px]">
                          {n}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </>
          )}

          {partners.length > 0 && (
            <>
              <p className="mt-6 text-[12px] font-semibold tracking-wider text-ink/65">{NETWORK.partnerTitle}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {partners.map((b) => (
                  <li key={b.name} className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white/70 px-4 py-3 text-[14px]">
                    <Handshake className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                    <span>
                      {b.name}
                      <span className="ml-1.5 text-[12px] text-ink-700/80">{b.area}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <PhoneLink
              phone={COMPANY.phone}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink-800"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {NETWORK.phoneLabel} {COMPANY.phone}
            </PhoneLink>
            <Link
              href={NETWORK.mapLink.href}
              className="inline-flex items-center gap-1 self-start border-b border-ink/30 pb-0.5 text-[13.5px] font-semibold hover:border-ink"
            >
              {NETWORK.mapLink.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <p className="mt-8 text-[11px] text-ink/65">{NETWORK.note}</p>
      </div>
    </Reveal>
  );
}
