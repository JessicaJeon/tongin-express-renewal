/**
 * 메뉴 · 사이트맵 · 페이지 정보 — CLAUDE.md 5장. 이 파일 하나를
 * Header(GNB) · 모바일 드로어 · Footer · 서브페이지(SubHero·metadata) · app/sitemap.ts 가 함께 쓴다.
 *
 * URL은 기존 tonginexp.com 과 동일하게 유지한다 (검색 노출 보존, 변경 금지).
 */
import type { Metadata } from 'next';
import { COMPANY } from './company';
import type { ServiceId, ServiceModalKey } from './estimate/data';

/** 메뉴의 실제 페이지 하나 */
export type NavPage = {
  label: string;
  path: string;
  /** 서브페이지 상단(SubHero) · metadata description 에 쓰는 한 줄 설명 */
  description: string;
  /** 홈 서비스 섹션의 상세 모달과 연결되는 키 (홈 안의 버튼에서 사용) */
  openModal?: ServiceModalKey;
  /** 홈 견적기에서 미리 선택할 서비스 (홈 안의 버튼에서 사용) */
  preset?: ServiceId;
};

/** GNB 1단 메뉴: 페이지 하나(page) 또는 하위 메뉴 묶음(children) */
export type NavItem =
  | ({ kind: 'page' } & NavPage)
  | {
      kind: 'group';
      label: string;
      /** 그룹 대표 경로(푸터 등에서 그룹을 링크할 때) — 기존 사이트 푸터 기준 */
      path: string;
      children: readonly NavPage[];
      /** 항목이 많아 2열 메가메뉴로 표시 */
      mega?: boolean;
    };

export const MAIN_NAV: readonly NavItem[] = [
  {
    kind: 'page',
    label: '회사소개',
    path: '/company',
    description: '1924년부터 한 길. 한국 최초 포장이사, 통인익스프레스의 100년을 소개합니다.',
  },
  {
    kind: 'page',
    label: '실시간 무료견적',
    path: '/quote',
    description: '이사 조건을 입력하면 예상 견적과 추천 서비스를 바로 안내해 드립니다.',
  },
  {
    kind: 'page',
    label: '부동산서비스',
    path: '/land',
    description: '집을 찾는 일부터 이사까지, 통인부동산중개네트워크가 함께합니다.',
  },
  {
    kind: 'group',
    label: '이사서비스',
    path: '/delivery',
    children: [
      {
        label: '국내이사',
        path: '/delivery',
        description: '가정·기업 이사를 베테랑 전담팀이 포장부터 사후 점검까지 책임집니다.',
        openModal: 'family',
        preset: 'home',
      },
      {
        label: '해외이사',
        path: '/international',
        description: '수출 포장부터 통관·해상 운송까지, 해외 이사의 모든 과정을 안내합니다.',
        preset: 'overseas',
      },
    ],
  },
  {
    kind: 'group',
    label: '보관이사',
    path: '/indoor',
    children: [
      {
        label: '실내창고',
        path: '/indoor',
        description: '항온·항습 실내창고에서 소중한 살림을 안전하게 보관합니다.',
        openModal: 'storage',
        preset: 'storage',
      },
      {
        label: '실외창고',
        path: '/outdoor',
        description: '대형 컨테이너 실외창고로 장기·대량 보관을 합리적으로 해결합니다.',
        openModal: 'storage',
        preset: 'storage',
      },
    ],
  },
  {
    kind: 'page',
    label: '토탈홈케어',
    path: '/homecare',
    description: '입주 청소, 정리수납, 가구 재배치까지 새 집의 일상을 바로 시작하도록 돕습니다.',
    openModal: 'care',
    preset: 'care',
  },
  {
    kind: 'group',
    label: '고객참여',
    path: '/customer/notice',
    mega: true,
    children: [
      { label: '공지사항', path: '/customer/notice', description: '통인익스프레스의 새로운 소식과 안내를 전해 드립니다.' },
      { label: '블로그', path: '/blog', description: '이사 준비에 도움이 되는 정보와 현장 이야기를 나눕니다.' },
      { label: '이벤트', path: '/customer/event', description: '진행 중인 혜택과 이벤트를 확인하세요.' },
      { label: '칭찬합시다', path: '/customer/compliment', description: '고객님이 직접 남겨 주신 이사 후기입니다.' },
      { label: '가맹점소개', path: '/customer/franchisee', description: '전국 17개 시·도의 통인익스프레스 지점을 찾아보세요.' },
      { label: '고객의소리', path: '/customer/contactus', description: '서비스에 대한 의견과 불편 사항을 들려주세요.' },
      { label: '제휴문의', path: '/customer/alliance', description: '통인익스프레스와 함께할 기업·기관의 제휴 제안을 기다립니다.' },
      { label: '통인멤버십', path: '/membership', description: '통인 고객만을 위한 멤버십 혜택을 안내합니다.' },
      { label: '입주전용관', path: '/shopping', description: '새 집 입주에 필요한 상품과 서비스를 한곳에서 만나보세요.' },
      { label: '피해보상규정', path: '/regulation', description: '이사 중 발생한 피해에 대한 보상 기준과 절차를 안내합니다.' },
      { label: '자주묻는질문', path: '/customer/qna', description: '고객님들이 자주 묻는 질문과 답변을 모았습니다.' },
    ],
  },
];

/** 메뉴에는 없지만 페이지가 있는 경로 (푸터 정책 링크 등) */
export const EXTRA_PAGES: readonly NavPage[] = [
  {
    label: '개인정보처리방침',
    path: '/privacy',
    description: '통인익스프레스의 개인정보 수집·이용 및 보호 정책을 안내합니다.',
  },
];

/** 헤더 · 플로팅 · 드로어 CTA — 5단계에서 /quote(견적기 + 신청 폼) 페이지로 전환 */
export const CTA = {
  quote: { label: '실시간 무료견적', shortLabel: '무료견적', href: '/quote' },
} as const;

/** 본문 바로가기(skip link) — 키보드 사용자가 헤더 메뉴를 건너뛴다 */
export const SKIP_LINK = { label: '본문 바로가기', targetId: 'content' } as const;

/* ---------------------------------------------------------
   파생 데이터 · 도우미
--------------------------------------------------------- */
export type Crumb = { label: string; href?: string };

export type PageInfo = NavPage & {
  /** 상위 그룹 이름 (그룹 하위 페이지만) */
  group?: string;
  breadcrumb: Crumb[];
};

const pageEntries: PageInfo[] = [
  ...MAIN_NAV.flatMap((item): PageInfo[] =>
    item.kind === 'page'
      ? [{ ...item, breadcrumb: [{ label: '홈', href: '/' }, { label: item.label }] }]
      : item.children.map((child) => ({
          ...child,
          group: item.label,
          breadcrumb: [{ label: '홈', href: '/' }, { label: item.label }, { label: child.label }],
        })),
  ),
  ...EXTRA_PAGES.map((p) => ({ ...p, breadcrumb: [{ label: '홈', href: '/' }, { label: p.label }] })),
];

/** 경로 → 페이지 정보 */
export const PAGES: Readonly<Record<string, PageInfo>> = Object.fromEntries(pageEntries.map((p) => [p.path, p]));

/** 사이트맵 (홈 + 모든 페이지) — app/sitemap.ts 에서 사용 예정 */
export const SITEMAP: readonly string[] = ['/', ...pageEntries.map((p) => p.path)];

export function getPage(path: string): PageInfo {
  const page = PAGES[path];
  if (!page) throw new Error(`lib/nav.ts 에 없는 경로입니다: ${path}`);
  return page;
}

/** openGraph 공통값 — 페이지의 openGraph 는 layout 값을 통째로 덮으므로 페이지마다 함께 넣는다 */
export const OG_DEFAULTS = { siteName: COMPANY.brandKo, locale: 'ko_KR', type: 'website' } as const;

/** 서브페이지 metadata — title 은 layout 의 template('%s | 통인익스프레스')과 합쳐짐 */
export function pageMetadata(path: string): Metadata {
  const page = getPage(path);
  return {
    title: page.label,
    description: page.description,
    alternates: { canonical: path },
    openGraph: { ...OG_DEFAULTS, title: `${page.label} | ${COMPANY.brandKo}`, description: page.description, url: path },
  };
}

/** 현재 경로가 이 메뉴(또는 하위 메뉴)에 해당하는지 */
export function isPathActive(pathname: string | null, item: NavItem | NavPage): boolean {
  if (!pathname) return false;
  const match = (p: string) => pathname === p || pathname.startsWith(`${p}/`);
  if ('kind' in item && item.kind === 'group') return item.children.some((c) => match(c.path));
  return match(item.path);
}

/** 푸터 링크 칸: 단일 페이지 메뉴는 '통인익스프레스' 칸으로 묶고, 그룹은 그룹별 칸 */
export const FOOTER_COLUMNS: readonly { title: string; links: readonly NavPage[] }[] = [
  {
    title: '통인익스프레스',
    links: MAIN_NAV.filter((i): i is { kind: 'page' } & NavPage => i.kind === 'page'),
  },
  {
    title: '이사 · 보관',
    links: MAIN_NAV.flatMap((i) => (i.kind === 'group' && !i.mega ? i.children : [])),
  },
  {
    title: '고객참여',
    links: MAIN_NAV.flatMap((i) => (i.kind === 'group' && i.mega ? i.children : [])),
  },
];
