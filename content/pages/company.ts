/**
 * /company 회사소개 콘텐츠
 * - 정보 구조·사실(연도·수상·인증·수치·Pantone)은 기존 tonginexp.com/company 기준 (2026-12-08 확인)
 * - 문장은 CLAUDE.md 톤으로 새로 작성. 기존 문구를 옮기지 않음
 * - 이미지: public/images/company/ (파일이 없으면 자리표시자)
 */
import { Building2, Clock, Crown, Feather, Handshake, Hammer, Mail, MapPin, Phone, Sparkles, Sprout, Truck } from 'lucide-react';
import type { BrandColor } from '@/components/sections/ColorPalette';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { InfoRow } from '@/components/sections/InfoPanel';
import type { ProcessStep } from '@/components/sections/ProcessSteps';
import type { StatItem } from '@/components/sections/StatBand';
import type { TabItem } from '@/components/sections/TabNav';
import type { TimelineItem } from '@/components/sections/Timeline';
import type { ImageSpec } from '@/components/ui/SiteImage';
import { COMPANY, FAMILY_SITES } from '@/lib/company';

const site = (name: string) => FAMILY_SITES.find((s) => s.name === name)?.url;

export const COMPANY_PAGE = {
  lead: '1924년 인사동 통인가게에서 시작해 1972년 법인을 세우고, 1987년 국내 최초로 포장이사를 도입했습니다. 한 세기 동안 이어 온 손끝의 기술로 오늘의 이사를 책임집니다.',
  description:
    '1924년 인사동 통인가게에서 시작된 통인익스프레스의 역사, CI·BI, 브랜드 가치와 100년의 연혁, 본사 안내를 소개합니다.',
  heroImage: { src: '/images/company/hero.jpg', alt: '나무 대문 너머로 보이는 전통 한옥 마당' },
} as const;

export const COMPANY_TABS: TabItem[] = [
  { label: '시작 이야기', href: '#story' },
  { label: 'CI · BI', href: '#identity' },
  { label: '브랜드', href: '#brands' },
  { label: '가치', href: '#values' },
  { label: '100년의 여정', href: '#century' },
  { label: '연혁', href: '#history' },
  { label: '오시는 길', href: '#location' },
];

/* ---------- 시작 이야기 (IntroSplit) ---------- */
export const STORY = {
  label: 'SINCE 1924 · OUR ROOTS',
  title: '고미술품을 옮기던 손길에서\n한국 이사의 기준이 시작되었습니다',
  body: [
    '통인익스프레스의 뿌리는 1924년 서울 인사동의 통인가게입니다. 골동과 서화, 민예품을 다루던 이곳에서는 깨지기 쉽고 다시 구할 수 없는 물건을 국내외로 안전하게 보내는 일이 일상이었습니다.',
    '한 점의 작품을 싸고 옮기며 쌓은 그 기술이 1972년 (주)통인익스프레스로 이어졌고, 1987년에는 국내 최초의 고급 포장이사 서비스로 자리 잡았습니다. 고객의 살림을 작품처럼 대하는 태도는 지금도 변하지 않았습니다.',
  ],
  points: ['1924 · 인사동 통인가게', '1972 · (주)통인익스프레스 설립', '1987 · 국내 최초 고급 포장이사 도입'],
  image: {
    src: '/images/company/story.jpg',
    alt: '고가구와 공예품이 진열된 전통 상점 내부',
    label: '인사동 통인가게 옛 사진',
    ratio: '4/3',
  } satisfies ImageSpec,
} as const;

/* ---------- CI · BI ---------- */
export const IDENTITY = {
  label: 'CI · BI',
  title: '마음까지 통하는 사람들',
  description: '통인의 모든 서비스가 향하는 한 문장입니다. 짐을 옮기는 일을 넘어, 새로운 시작을 맞는 가정의 마음까지 헤아리겠다는 다짐을 담았습니다.',
  symbol: {
    label: 'SYMBOL · 虎鵲圖',
    title: '호작도, 집을 지키고\n좋은 소식을 전하는 그림',
    body: [
      '통인의 심볼은 한국 민화 호작도(虎鵲圖)에서 왔습니다. 호랑이는 나쁜 기운을 막고 집을 지키는 수호자이고, 까치는 반가운 소식을 먼저 전하는 길조입니다.',
      '1924년 통인가게가 아끼던 민화의 정신을 이어, 이사하는 모든 가정에 평안과 좋은 소식을 함께 옮기겠다는 약속을 심볼에 담았습니다. 심볼 아래의 SINCE 1924는 100년의 뿌리를, 위의 문구는 통인이 지향하는 방향을 뜻합니다.',
    ],
    image: {
      src: '/images/company/symbol.png',
      alt: '통인익스프레스 호작도 심볼',
      label: '호작도 심볼 (호랑이·까치)',
      ratio: '1/1',
    } satisfies ImageSpec,
  },
  colorsTitle: '전용 컬러',
  colorsNote: '※ CI 컬러는 브랜드 표기용 색상이며, 웹사이트 화면 색상과는 별도로 관리합니다.',
  // Pantone·HEX: 기존 페이지 표기 그대로. TODO: CMYK 값은 기존 페이지 텍스트에 없음 (CI 매뉴얼 확인 필요)
  colors: [
    { role: 'PRIMARY', name: '통인 오렌지', pantone: 'PANTONE 1655C', hex: '#FC4C02', meaning: '열정 · 신뢰' },
    { role: 'SUB', name: '통인 그린', pantone: 'PANTONE 375U', hex: '#73C92D', meaning: '성장 · 새로움', light: true },
    { role: 'SUB', name: '통인 옐로우', pantone: 'PANTONE 123C', hex: '#FFC72C', meaning: '활력 · 친근함', light: true },
    { role: 'ANCHOR', name: '먹빛 차콜', pantone: 'PANTONE 7540C', hex: '#4B4F54', meaning: '깊이 · 무게감' },
  ] satisfies BrandColor[],
} as const;

/* ---------- 브랜드 아키텍처 (FeatureGrid) ---------- */
export const BRANDS = {
  label: 'BRAND ARCHITECTURE',
  title: '삶의 공간을 잇는 통인그룹',
  description: '이사에서 시작한 신뢰를 생활의 다른 순간으로 넓혀 왔습니다. 각 브랜드는 저마다의 전문성으로 고객의 삶 곁에 있습니다.',
  items: [
    { icon: Truck, eng: 'TONG-IN EXPRESS', title: '통인익스프레스', desc: '100년의 노하우와 디지털 기술로 이사의 기준을 세우는 통인의 본업입니다.' },
    {
      icon: Sparkles,
      eng: 'TONG-IN H&C',
      title: '통인에이치앤씨',
      desc: '입주 청소부터 생활 공간 관리까지, 머무는 집을 늘 깨끗하게 지키는 토탈홈케어 브랜드입니다.',
      link: { label: '사이트 바로가기', href: site('통인에이치앤씨') ?? '#', external: true },
    },
    {
      icon: Feather,
      eng: 'TONG-IN ENDING CONCIERGE',
      title: '통인엔딩컨시어지',
      desc: '삶의 마지막 정리를 품위 있게 준비하도록 곁에서 돕는 컨시어지 서비스입니다.',
      link: { label: '사이트 바로가기', href: site('통인엔딩컨시어지') ?? '#', external: true },
    },
    {
      icon: Building2,
      eng: 'TONG-IN REAL ESTATE',
      title: '통인부동산중개네트워크',
      desc: '집을 찾는 일부터 입주까지, 사람과 공간을 이어 주는 부동산 중개 네트워크입니다.',
      link: { label: '사이트 바로가기', href: site('통인부동산중개네트워크') ?? '#', external: true },
    },
    {
      icon: Crown,
      eng: 'MOVJET',
      title: '무브제',
      desc: '이사에 드는 수많은 시간과 결정을 전담 디렉터가 대신하는 하이엔드 컨시어지입니다.',
      link: { label: '사이트 바로가기', href: site('무브제') ?? '#', external: true },
    },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 브랜드 가치 (FeatureGrid) ---------- */
export const VALUES = {
  label: 'OUR VALUES',
  title: '통인이 지켜 온 세 가지',
  slogan: '고객의 행복을 나릅니다',
  items: [
    { icon: Sprout, eng: 'ROOTS', title: '근본', desc: '1924년 통인가게에서 시작된 한 세기의 뿌리. 귀한 것을 다루던 마음가짐이 오늘의 서비스를 지탱합니다.' },
    { icon: Hammer, eng: 'CRAFT', title: '장인', desc: '국내 최초로 고급 포장이사를 연 손끝의 기술. 한 번의 포장, 한 줄의 매듭에도 정성을 다합니다.' },
    { icon: Handshake, eng: 'TRUST', title: '신뢰', desc: '약속한 시간과 장소, 약속한 내용을 그대로 지킵니다. 서두름보다 믿음으로 움직이는 기업이 되겠습니다.' },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 100년의 여정 (ProcessSteps + StatBand) ---------- */
export const CENTURY = {
  label: '100TH ANNIVERSARY · 1924 — 2024',
  title: '네 번의 세대, 하나의 이름',
  description: '골동을 옮기던 가게에서 생활 전체를 잇는 플랫폼까지, 통인은 시대의 필요에 맞춰 모습을 바꾸며 같은 약속을 지켜 왔습니다.',
  generations: [
    { meta: '1924 ~', title: '1세대 · 통인가게', desc: '인사동에서 고미술품을 전시하고 판매하며, 귀한 물건을 안전하게 옮기는 기술을 쌓았습니다.' },
    { meta: '1972 ~', title: '2세대 · 통인 포장이사', desc: '(주)통인익스프레스를 세우고, 1987년 국내 최초의 고급 포장이사 서비스를 선보였습니다.' },
    { meta: '2010 ~ 2019', title: '3세대 · 토탈홈케어', desc: '입주 청소와 정리수납, 홈케어로 이사 전후의 생활까지 서비스를 넓혔습니다.' },
    { meta: '2019 ~ 현재', title: '4세대 · 홈앤무브', desc: '디지털 견적과 실시간 매칭, 통합 멤버십으로 이사와 생활을 하나로 잇는 플랫폼을 만들고 있습니다.' },
  ] satisfies ProcessStep[],
  statsTitle: '숫자로 보는 통인',
  stats: [
    { value: 100, unit: '+', label: '년의 헤리티지', desc: '1924년 통인가게부터' },
    { value: 1987, label: '국내 최초 포장이사', desc: '고급 포장이사 서비스 도입', count: false },
    { value: 4, unit: '세대', label: '브랜드의 진화', desc: '통인가게에서 홈앤무브까지' },
    // TODO: "200만+ 고객" — 기존 페이지 표기. 집계 기준·시점 확인 필요
    { value: 200, unit: '만+', label: '고객의 신뢰', desc: '통인과 함께한 고객' },
  ] satisfies StatItem[],
} as const;

/* ---------- 연혁 (Timeline) — 기존 페이지 연혁, 중복 제거 · 연도별로 묶음 ---------- */
// TODO: 1972년 표기 — 기존 페이지에 '창립'·'설립'·'분사'가 섞여 있음. 공식 표현 확인 필요
export const HISTORY = {
  label: 'OUR HISTORY',
  title: '100년의 발자취',
  items: [
    { year: '2025', events: ['통인홈케어네트웍스 설립', '통인부동산중개네트워크 설립', '100여 개 대기업 전속 업체로 지정되어 서비스 중'] },
    {
      year: '2024',
      events: ['「가맹하고 싶은 프랜차이즈 300」 선정', '고객 선호 브랜드 대상 (이사 부문)', '통인엔딩컨시어지 설립', '한국 경제를 빛낸 인물 & 경영 대상'],
    },
    { year: '2023', events: ['KMA(한국우수이사업체연합) 1,000개사 참여'] },
    { year: '2022', events: ['CTS 기독교TV · 한국교회봉사단 MOU 체결', '삼성전자 등 국내 기업과 홈앤무브 입주전용관 입점 계약'] },
    { year: '2021', events: ['매일경제 대한민국 최고의 경영대상 (디지털혁신경영 부문)'] },
    { year: '2020', events: ['한국산업의 1등 브랜드 대상', '제로퍼센트 방역소독 · 탈취살균 서비스 개시'] },
    { year: '2019', events: ['(주)통인에이치앤씨로 법인명 변경 (구 마음까지통하는사람(주))', '조선일보 최고경영대상 (신뢰경영 부문)', '(주)홈앤무브 설립'] },
    { year: '2018', events: ['조선일보 서비스부문 브랜드 대상', '생중계 이사 서비스 실시', '대한민국 좋은기업 최고경영자상'] },
    { year: '2017', events: ['대한민국 윤리경영 대상 (고객만족 부문)'] },
    { year: '2016', events: ['소비자 중심 3.0 브랜드 대상'] },
    { year: '2015', events: ['창조경영인 대상', '대한민국 고객가치 경영대상'] },
    { year: '2014', events: ['통인그룹 제2창업 선포'] },
    { year: '2013', events: ['창조브랜드 도시(생활)산업 부문 대상'] },
    { year: '2011', events: ['마음까지통하는사람(주) 설립', '(주)통인환경물류 서비스 개시', '한국 프랜차이즈 대상 지식경제부 장관상'] },
    { year: '2010', events: ['중소기업진흥공단 벤처기업 인증'] },
    { year: '2006', events: ['토탈홈케어 서비스 전국 온라인 네트워크 구축'] },
    { year: '2001', events: ['건설교통부 장관상 (종합물류시스템)'] },
    { year: '2000', events: ['ISO 9002 인증'] },
    { year: '1988', events: ['한국로지스틱스 대상 (중소기업 부문)'] },
    { year: '1987', events: ['국내 최초 고급 포장이사 서비스 도입'] },
    { year: '1985', events: ['「한국미술오천년전」 문화재 해외 이송'] },
    { year: '1983', events: ['(주)통인인터내셔날 법인 설립'] },
    { year: '1972', events: ['(주)통인익스프레스 설립'] },
    { year: '1924', events: ['인사동 통인가게 설립 (고미술품 전시·판매)'] },
  ] satisfies TimelineItem[],
} as const;

/* ---------- 오시는 길 (InfoPanel) ---------- */
export const LOCATION = {
  label: 'HEADQUARTERS',
  title: '본사 안내',
  rows: [
    { icon: MapPin, label: '주소', value: COMPANY.address },
    { icon: Phone, label: '대표전화', value: COMPANY.phone, href: COMPANY.phoneHref },
    { icon: Mail, label: '이메일', value: COMPANY.email, href: COMPANY.emailHref },
    { icon: Clock, label: '운영시간', value: COMPANY.officeHours },
  ] satisfies InfoRow[],
  actions: [
    { label: '카카오맵에서 보기', href: COMPANY.mapUrl, external: true },
    { label: `전화 ${COMPANY.phone}`, href: COMPANY.phoneHref },
  ],
} as const;

/** 페이지에 필요한 이미지 목록 (보고용) */
export const COMPANY_IMAGES = [STORY.image, IDENTITY.symbol.image];
