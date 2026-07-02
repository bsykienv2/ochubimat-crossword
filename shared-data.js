// ═══ DỮ LIỆU DÙNG CHUNG GIỮA index.html (trang chơi) VÀ admin.html (trang quản trị) ═══
// Chỉ chứa phần không phụ thuộc DOM cụ thể của từng trang, để tránh trùng lặp khi sửa sau này.

const LS_KEY = 'ochubimat_v1';

const themes = {
  ocean:  {'bg-primary':'#1a2a4a','bg-secondary':'#1e3a6e','bg-card':'#1e3560','bg-panel':'#162040','border':'#2a4a7a','letter-bg':'#2a4a8a','header-bg':'#1a3a6a','accent1':'#f5a623','btn-start':'#4caf50','text-secondary':'#a0b4cc','text-primary':'#ffffff'},
  space:  {'bg-primary':'#0d0d1a','bg-secondary':'#141428','bg-card':'#111126','bg-panel':'#0a0a18','border':'#2a2a4a','letter-bg':'#1e1e3e','header-bg':'#10102a','accent1':'#a78bfa','btn-start':'#22d3ee','text-secondary':'#8888aa','text-primary':'#ffffff'},
  steam:  {'bg-primary':'#1b2838','bg-secondary':'#2a3f5f','bg-card':'#1e3a5f','bg-panel':'#152238','border':'#2a4a7a','letter-bg':'#1e3a5f','header-bg':'#172030','accent1':'#66c0f4','btn-start':'#a4d007','text-secondary':'#8fa3b9','text-primary':'#ffffff'},
  purple: {'bg-primary':'#1e0a2a','bg-secondary':'#2d1b40','bg-card':'#241538','bg-panel':'#180820','border':'#4a2a6a','letter-bg':'#2d1b40','header-bg':'#1c0a2e','accent1':'#f472b6','btn-start':'#a78bfa','text-secondary':'#c084fc','text-primary':'#ffffff'},
  forest: {'bg-primary':'#0d1f0d','bg-secondary':'#1a3a1a','bg-card':'#162c16','bg-panel':'#0a180a','border':'#2a4a2a','letter-bg':'#1a3a1a','header-bg':'#101e10','accent1':'#84cc16','btn-start':'#22c55e','text-secondary':'#86a86a','text-primary':'#ffffff'},
  cherry: {'bg-primary':'#1a0505','bg-secondary':'#2d1010','bg-card':'#220a0a','bg-panel':'#150404','border':'#4a1a1a','letter-bg':'#2d1010','header-bg':'#1a0505','accent1':'#f87171','btn-start':'#fb923c','text-secondary':'#d08080','text-primary':'#ffffff'},
  earth:  {'bg-primary':'#1e1a0a','bg-secondary':'#2d2810','bg-card':'#252010','bg-panel':'#181405','border':'#4a3a10','letter-bg':'#2d2810','header-bg':'#1c1808','accent1':'#fbbf24','btn-start':'#84cc16','text-secondary':'#a09060','text-primary':'#ffffff'},
  light:  {'bg-primary':'#f0f4f8','bg-secondary':'#e2e8f0','bg-card':'#ffffff','bg-panel':'#e8eef5','border':'#cbd5e1','letter-bg':'#dbeafe','header-bg':'#e2e8f0','accent1':'#2563eb','btn-start':'#16a34a','text-secondary':'#64748b','text-primary':'#1e293b'}
};

function esc(str) {
  return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
