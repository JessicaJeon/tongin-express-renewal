/**
 * 통인익스프레스 홈페이지 접수 → 구글시트 기록 (Google Apps Script 웹앱)
 *
 * 홈페이지 서버(lib/inquiry/senders/sheet.ts)가 보내는 JSON:
 *   { "secret": "...", "sheet": "견적", "headers": ["접수일시", ...], "values": ["2026-12-08 14:03:11", ...] }
 *
 * 동작
 *   1. secret 이 스크립트 속성 SHEET_WEBHOOK_SECRET 과 다르면 거부
 *   2. sheet 이름의 탭이 없으면 만들고 첫 줄에 headers 를 넣는다 (탭: 견적 / 고객의소리 / 제휴문의 / 가맹문의)
 *      이미 있는 탭이라도 홈페이지가 보낸 열이 더 많으면(열 추가) 첫 줄을 새 headers 로 바꾼다
 *   3. values 를 맨 아래 한 줄로 추가
 *   4. { ok: true, row: 줄 번호 } 또는 { ok: false, error: "..." } 로 응답
 *
 * 열 구성은 홈페이지 코드에서 정한다. 이 스크립트는 받은 그대로 한 줄 추가만 한다.
 * 설정 방법: 같은 폴더의 README.md
 */

var ALLOWED_SHEETS = ['견적', '고객의소리', '제휴문의', '가맹문의'];
var MAX_COLUMNS = 30;
var MAX_CELL = 5000;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    var expected = PropertiesService.getScriptProperties().getProperty('SHEET_WEBHOOK_SECRET');
    if (!expected) return reply_({ ok: false, error: 'server secret not set' });
    if (!safeEqual_(String(body.secret || ''), expected)) return reply_({ ok: false, error: 'unauthorized' });

    var name = String(body.sheet || '');
    if (ALLOWED_SHEETS.indexOf(name) === -1) return reply_({ ok: false, error: 'unknown sheet' });
    if (!Array.isArray(body.values) || body.values.length === 0 || body.values.length > MAX_COLUMNS) {
      return reply_({ ok: false, error: 'invalid values' });
    }

    lock.waitLock(10000); // 동시에 여러 건이 와도 줄이 겹치지 않도록

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sheet.getLastRow() === 0 && Array.isArray(body.headers) && body.headers.length) {
      var headers = body.headers.slice(0, MAX_COLUMNS).map(clean_);
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#F1E6D6');
      sheet.setFrozenRows(1);
    } else if (Array.isArray(body.headers) && body.headers.length > sheet.getLastColumn()) {
      // 열이 추가된 경우 (예: 가맹문의 동의 기록 열) — 기존 줄은 그대로 두고 첫 줄 열 이름만 갱신
      var newHeaders = body.headers.slice(0, MAX_COLUMNS).map(clean_);
      sheet.getRange(1, 1, 1, newHeaders.length).setValues([newHeaders]).setFontWeight('bold').setBackground('#F1E6D6');
    }

    sheet.appendRow(body.values.map(clean_));
    var row = sheet.getLastRow();
    sheet.getRange(row, 1, 1, body.values.length).setWrap(true).setVerticalAlignment('top');

    return reply_({ ok: true, row: row });
  } catch (err) {
    return reply_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

/** 브라우저로 주소를 열었을 때 — 동작 확인용 (접수 내용은 보여주지 않음) */
function doGet() {
  return reply_({ ok: true, service: 'tongin-inquiry', method: 'POST only' });
}

/** 셀 값 정리: 문자열로 바꾸고 길이 제한, = + - @ 로 시작하면 수식으로 실행되지 않도록 앞에 ' 를 붙인다 */
function clean_(v) {
  var s = v === null || v === undefined ? '' : String(v);
  if (s.length > MAX_CELL) s = s.slice(0, MAX_CELL);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

/** 비밀값 비교 (길이·내용을 끝까지 비교) */
function safeEqual_(a, b) {
  if (a.length !== b.length) return false;
  var diff = 0;
  for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
