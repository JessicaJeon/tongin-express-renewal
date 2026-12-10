import Link from 'next/link';
import { COMPANY, FAMILY_SITES, POLICY_LINKS, SOCIAL_LINKS } from '@/lib/company';
import { FOOTER_COLUMNS } from '@/lib/nav';
import { PHONE_UI } from '@/content/contact';
import SocialIcon from '@/components/ui/SocialIcon';
import FamilySiteDropdown from './FamilySiteDropdown';
import Logo from './Logo';
import PhoneLink from '@/components/ui/PhoneLink';

/* ===== 8. FOOTER ===== */
export default function Footer() {
  return (
    <footer id="footer" className="bg-ink-900 text-white/60 print:hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Family sites */}
        <div className="flex flex-col gap-5 border-b border-white/10 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2 text-[13px]">
            {FAMILY_SITES.map((site) => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener"
                className="rounded-full border border-white/10 px-3.5 py-1.5 transition hover:border-bronze-light hover:text-white"
              >
                {site.name}
              </a>
            ))}
          </div>
          <FamilySiteDropdown />
        </div>

        {/* 사이트 메뉴 — lib/nav.ts 기준 */}
        <nav aria-label="사이트 메뉴" className="grid gap-8 border-b border-white/10 py-10 sm:grid-cols-[1fr_1fr_2fr]">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-bronze-light">{col.title}</h2>
              <ul className={`mt-4 grid gap-x-6 gap-y-2.5 text-[13.5px]${col.links.length > 6 ? ' grid-cols-2' : ''}`}>
                {col.links.map((link) => (
                  <li key={link.path}>
                    <Link href={link.path} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="grid gap-10 py-12 lg:grid-cols-[1fr_auto]">
          <div>
            <Logo variant="white" height={40} />
            <p className="mt-6 font-serif text-[15px] text-white/80">{COMPANY.slogan}</p>
            <address className="mt-6 space-y-1.5 text-[12.5px] not-italic leading-relaxed">
              <p>
                {COMPANY.name} <span className="mx-1.5 text-white/20" aria-hidden="true">|</span> 대표 {COMPANY.ceo}{' '}
                <span className="mx-1.5 text-white/20" aria-hidden="true">|</span> 사업자등록번호 {COMPANY.bizNo}
              </p>
              <p>{COMPANY.address}</p>
              <p>
                TEL{' '}
                <PhoneLink className="text-white/80 hover:text-white">
                  {COMPANY.phone}
                </PhoneLink>{' '}
                <span className="mx-1.5 text-white/20" aria-hidden="true">|</span>{' '}
                <a href={COMPANY.emailHref} className="text-white/80 hover:text-white">
                  {COMPANY.email}
                </a>
              </p>
            </address>
          </div>
          <div className="flex flex-col gap-3 text-[13px] lg:items-end">
            <div className="flex gap-5">
              {POLICY_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={'emphasis' in link && link.emphasis ? 'font-semibold text-white/85 hover:text-white' : 'hover:text-white'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <ul className="flex gap-2" aria-label="공식 SNS">
              {SOCIAL_LINKS.map((sns) => (
                <li key={sns.id}>
                  <a
                    href={sns.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${sns.label} (새 창)`}
                    title={sns.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-bronze-light hover:text-white"
                  >
                    <SocialIcon id={sns.id} />
                  </a>
                </li>
              ))}
            </ul>
            <PhoneLink className="mt-2 font-serif text-3xl font-bold text-white">
              {COMPANY.phone}
            </PhoneLink>
            <p className="text-[12px]">{PHONE_UI.hoursLabel} {COMPANY.agentHours}</p>
            <p className="text-[12px]">{COMPANY.afterHours}</p>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-[12px] text-white/55">{COMPANY.copyright}</div>
      </div>
    </footer>
  );
}
