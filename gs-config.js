// ═══ CẤU HÌNH GOOGLE SHEETS ═══
// Sau khi deploy apps-script.gs, dán URL vào đây.
// Để trống ('') nếu chưa cấu hình — mật khẩu sẽ dùng giá trị hardcode trong admin.html.
const GS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyD1meLj0fJyoEIt6yNURv8VBQ8GNMWespyp9Bt46PiRSA1hseUAOH42HXYb-eJM8-ryQ/exec';

// Lưu kết quả game lên Google Sheets
async function gsSaveScore(data) {
  if (!GS_ENDPOINT) return false;
  try {
    await fetch(GS_ENDPOINT, { method: 'POST', body: JSON.stringify(data) });
    return true;
  } catch (e) {
    console.warn('GS save failed:', e);
    return false;
  }
}

// Xác thực mật khẩu admin qua Google Sheets
// Trả về: true/false nếu GS hoạt động, null nếu chưa cấu hình
async function gsVerifyPassword(pw) {
  if (!GS_ENDPOINT) return null;
  try {
    const r = await fetch(`${GS_ENDPOINT}?action=verifyPassword&pw=${encodeURIComponent(pw)}`);
    const j = await r.json();
    return j.ok === true;
  } catch (e) {
    console.warn('GS verify failed:', e);
    return null;
  }
}

// Lấy danh sách kết quả từ Google Sheets
// Trả về: mảng rows, hoặc null nếu lỗi/chưa cấu hình
async function gsGetScores() {
  if (!GS_ENDPOINT) return null;
  try {
    const r = await fetch(`${GS_ENDPOINT}?action=getScores`);
    const j = await r.json();
    return j.rows || [];
  } catch (e) {
    console.warn('GS get scores failed:', e);
    return null;
  }
}
