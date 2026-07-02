// ═══ GOOGLE APPS SCRIPT — BACKEND CHO TRÒ CHƠI Ô CHỮ ═══
//
// HƯỚNG DẪN DEPLOY:
//  1. Mở Google Sheets → Tạo sheet mới
//  2. Vào Extensions → Apps Script → dán toàn bộ file này vào
//  3. Thay SS_ID bằng ID của Google Sheet (lấy từ URL: .../spreadsheets/d/SHEET_ID/edit)
//  4. Tạo sheet "Config" trong Spreadsheet → ô A1 gõ "admin_password", B1 gõ mật khẩu của bạn
//  5. Deploy → New deployment → Web App
//     - Execute as: Me
//     - Who has access: Anyone
//  6. Copy URL và dán vào gs-config.js (biến GS_ENDPOINT)
//  7. Mỗi lần sửa code: Deploy → Manage deployments → Edit → New version

const SS_ID = 'YOUR_SPREADSHEET_ID'; // ← Thay bằng ID của Google Sheet
const SCORES_SHEET = 'KetQua';
const CONFIG_SHEET  = 'Config';

function doGet(e) {
  const action = (e.parameter.action || '').trim();

  if (action === 'verifyPassword') {
    const pw = e.parameter.pw || '';
    const sheet = SpreadsheetApp.openById(SS_ID).getSheetByName(CONFIG_SHEET);
    const stored = sheet ? String(sheet.getRange('B1').getValue()) : '';
    return _json({ ok: pw === stored });
  }

  if (action === 'getScores') {
    const sheet = SpreadsheetApp.openById(SS_ID).getSheetByName(SCORES_SHEET);
    if (!sheet || sheet.getLastRow() < 2) return _json({ rows: [] });
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const rows = data.slice(1).map(row => {
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = row[i] instanceof Date ? row[i].toISOString() : row[i];
      });
      return obj;
    });
    return _json({ rows });
  }

  return _json({ error: 'unknown action' });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SS_ID);
    let sheet = ss.getSheetByName(SCORES_SHEET);
    if (!sheet) {
      sheet = ss.insertSheet(SCORES_SHEET);
    }
    // Tạo header nếu sheet trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Thời gian', 'Họ tên', 'Lớp/Nhóm', 'Chủ đề', 'Số câu đúng', 'Tổng câu', 'Thời gian (giây)', 'Điểm (%)']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      data.name    || '',
      data.class   || '',
      data.topic   || '',
      Number(data.correct) || 0,
      Number(data.total)   || 0,
      Number(data.elapsed) || 0,
      Number(data.score)   || 0
    ]);
    return _json({ ok: true });
  } catch (err) {
    return _json({ ok: false, error: String(err) });
  }
}

function _json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
