'use client';

import { useState } from 'react';
import { Building, MapPinned, Phone, Radar } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import Reveal from '@/components/ui/Reveal';
import { NETWORK } from '@/content/home';
import { DEFAULT_REGION_ID, REGIONS } from '@/content/regions';
import PhoneLink from '@/components/ui/PhoneLink';

/** 전국 네트워크 — 권역 버튼을 누르면 지점 안내 전환 (원본 renderRegion) */
export default function RegionExplorer() {
  const [regionId, setRegionId] = useState(DEFAULT_REGION_ID);
  const r = REGIONS.find((x) => x.id === regionId) ?? REGIONS[0];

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

        <div className="no-scrollbar mt-7 flex flex-wrap gap-2" role="group" aria-label="권역 선택">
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
              <p className="font-serif text-2xl font-bold">{r.name} 권역</p>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-5">
            <p className="text-[12px] text-ink/65">권역 거점</p>
            <p className="mt-1 font-semibold">{r.hub}</p>
          </div>
          <p className="mt-6 text-[12px] font-semibold tracking-wider text-ink/65">주요 지점</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {r.centers.map((c) => (
              <li key={c} className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white/70 px-4 py-3 text-[14px]">
                <Building className="h-4 w-4 text-bronze" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-[14px] text-ink-700">
              <Radar className="h-4 w-4 text-bronze" aria-hidden="true" />
              커버리지: <strong>{r.cover}</strong>
            </p>
            <PhoneLink
              phone={r.tel}
              className="inline-flex items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {r.tel}
            </PhoneLink>
          </div>
        </div>
        <p className="mt-8 text-[11px] text-ink/65">{NETWORK.sampleNotice}</p>
      </div>
    </Reveal>
  );
}
