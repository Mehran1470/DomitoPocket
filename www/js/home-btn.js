// دکمهٔ کوچک «رفتن به خانه» که روی همهٔ بازی‌ها نشان داده می‌شود.
// با لمس اول «خروج؟» نشان می‌دهد و با لمس دوم به خانه می‌رود (جلوگیری از لمس اشتباهی).
// قابل کشیدن است تا روی کنترل‌های بازی نیفتد؛ جایش یادش می‌ماند.
// این اسکریپت به‌صورت خودکار توسط scripts/patch-android.js موقع بیلد به هر صفحهٔ www/games/*.html اضافه می‌شود.
(function () {
  if (window.__dpHomeBtn) return;
  window.__dpHomeBtn = true;

  var KEY = 'dp_home_pos';
  var HOME = '../index.html';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-label', 'بازگشت به خانه');
  btn.style.cssText =
    'position:fixed;z-index:2147483000;display:flex;align-items:center;justify-content:center;gap:6px;' +
    'height:36px;min-width:36px;padding:0 9px;border-radius:18px;border:1px solid rgba(255,255,255,.28);' +
    'background:rgba(13,10,36,.62);color:#fff;font:700 12px Vazirmatn,Tahoma,sans-serif;' +
    'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);touch-action:none;opacity:.72;' +
    'box-shadow:0 4px 14px rgba(0,0,0,.4);-webkit-tap-highlight-color:transparent;cursor:pointer;margin:0;';

  var ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>';
  function setLabel(confirming) {
    btn.innerHTML = ICON + (confirming ? '<span>خروج؟</span>' : '');
    btn.style.background = confirming ? 'rgba(255,77,141,.85)' : 'rgba(13,10,36,.62)';
    btn.style.opacity = confirming ? '1' : '.72';
  }
  setLabel(false);

  // جای ذخیره‌شده یا پیش‌فرض (بالا چپ)
  var pos = { x: 10, y: 10 };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved.x === 'number' && typeof saved.y === 'number') pos = saved;
  } catch (e) {}

  function place() {
    var maxX = Math.max(0, window.innerWidth - btn.offsetWidth - 4);
    var maxY = Math.max(0, window.innerHeight - btn.offsetHeight - 4);
    pos.x = Math.min(Math.max(4, pos.x), maxX);
    pos.y = Math.min(Math.max(4, pos.y), maxY);
    btn.style.left = pos.x + 'px';
    btn.style.top = pos.y + 'px';
  }

  var down = null, moved = false, timer = null;

  btn.addEventListener('pointerdown', function (e) {
    down = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y };
    moved = false;
    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
    e.stopPropagation();
  });
  btn.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - down.px, dy = e.clientY - down.py;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
    moved = true;
    pos.x = down.x + dx;
    pos.y = down.y + dy;
    place();
    e.stopPropagation();
  });
  function end(e) {
    if (!down) return;
    var wasMoved = moved;
    down = null;
    if (wasMoved) {
      try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (err) {}
      return;
    }
    if (btn.dataset.confirm === '1') {
      location.href = HOME;
      return;
    }
    btn.dataset.confirm = '1';
    setLabel(true);
    place();
    clearTimeout(timer);
    timer = setTimeout(function () { btn.dataset.confirm = ''; setLabel(false); place(); }, 3000);
  }
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointercancel', function () { down = null; });
  // لمس روی دکمه نباید به بازی برسد
  ['click', 'touchstart', 'mousedown'].forEach(function (t) {
    btn.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
  });

  function mount() {
    document.body.appendChild(btn);
    place();
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('resize', place);
})();
