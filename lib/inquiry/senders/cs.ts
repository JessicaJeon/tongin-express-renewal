/**
 * 회사 CS 시스템 전달 — 자리만 마련 (아직 전송하지 않음)
 *
 * TODO(CS 담당자 확인 후 구현):
 *  1. API 주소 — CS_API_URL (접수 엔드포인트, 테스트/운영 서버 구분)
 *  2. 인증 방식 — CS_API_KEY 를 헤더(Authorization: Bearer …? X-API-Key? )로 보낼지, IP 허용 목록이 필요한지
 *  3. 필드 매핑 — 아래 toCsBody() 에서 InquiryPayload → CS 시스템 필드 이름으로 변환
 *     (폼 종류별 상담 유형 코드, 서비스 코드, 날짜 형식, 견적 결과를 어느 필드에 넣을지)
 *  4. 응답 형식 — 성공 여부·CS 쪽 접수 id 위치 (id 를 반환하면 SendResult.id 로 넘긴다)
 *  5. 재시도·중복 방지 — 접수번호(receiptNo)를 멱등 키로 쓸 수 있는지
 * 폼·API 코드는 수정할 필요 없이 이 파일만 채우고 INQUIRY_TARGET 에 cs 를 넣으면 된다.
 */
import type { InquiryPayload, Sender } from '../types';

/** TODO: CS 시스템 필드 이름으로 변환 (담당자에게 받은 명세대로) */
function toCsBody(payload: InquiryPayload): Record<string, unknown> {
  return { ...payload };
}

export const csSender: Sender = {
  name: 'cs',
  configured: () => Boolean(process.env.CS_API_URL && process.env.CS_API_KEY),
  async send(payload) {
    void toCsBody(payload);
    // TODO: fetch(process.env.CS_API_URL, { method: 'POST', headers: { …인증… }, body: JSON.stringify(toCsBody(payload)) })
    return { ok: false, error: 'CS 시스템 전송은 아직 구현되지 않았습니다 (lib/inquiry/senders/cs.ts TODO)' };
  },
};
