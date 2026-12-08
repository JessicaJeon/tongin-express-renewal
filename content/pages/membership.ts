/**
 * /membership 통인멤버십 콘텐츠
 * - 기존 tonginexp.com/membership 기준 (2026-12-08 확인): "총 22종의 서비스", 해시태그 #서비스 #라이프 #여행 #의료, 카테고리 카드 이미지 5장
 * - 카테고리 이름·22개 항목은 이미지에만 있어 텍스트로 확인 불가
 *   → 해시태그 4개를 카테고리 카드로 사용. TODO: 실제 카테고리(5종) 이름과 22개 서비스 항목 확인 후 교체
 * - 할인율·이용 조건·가입 방법은 쓰지 않음
 */
import { Compass, HeartPulse, Plane, Sparkles } from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';

export const MEMBERSHIP_PAGE = {
  lead: '통인익스프레스를 이용하신 고객께만 드리는 혜택입니다. 이사가 끝난 뒤에도 생활 곳곳에서 통인의 서비스가 이어집니다.',
  description: '통인익스프레스 이용 고객께 제공하는 22종의 프리미엄 혜택, 통인멤버십을 소개합니다.',
} as const;

export const MEMBERSHIP_CATEGORIES = {
  label: 'MEMBERSHIP BENEFITS',
  title: '이사 이후의 일상까지\n세심하게 챙기는 22종의 서비스',
  description: '서비스와 라이프, 여행, 의료까지 생활 전반에 걸친 혜택을 준비했습니다. 카테고리별 세부 서비스와 이용 방법은 상담 시 안내해 드립니다.',
  items: [
    { icon: Sparkles, eng: 'SERVICE', title: '서비스', desc: '새 집에서의 생활을 돕는 생활 서비스 혜택입니다.' },
    { icon: Compass, eng: 'LIFE', title: '라이프', desc: '여가와 문화, 일상을 풍성하게 하는 라이프 혜택입니다.' },
    { icon: Plane, eng: 'TRAVEL', title: '여행', desc: '여행과 휴식을 위한 혜택입니다.' },
    { icon: HeartPulse, eng: 'MEDICAL', title: '의료', desc: '가족의 건강을 위한 의료 관련 혜택입니다.' },
  ] satisfies FeatureItem[],
} as const;
