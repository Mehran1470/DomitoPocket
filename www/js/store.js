// ذخیرهٔ محلی نام بازیکن + سکه + فهرست بازی‌های دومیتو جیبی
export const GAMES = [
  { id: 'reaction',    name: 'اجرشکن',       icon: '⚡', desc: 'سرعت واکنشت رو بسنج',   multi: false },
  { id: 'memory',      name: 'حافظه',        icon: '🧠', desc: 'توالی رنگ‌ها رو یادت نگه دار', multi: false },
  { id: 'tilejumper',  name: 'تایل جامپر',   icon: '🟪', desc: 'روی سکوها بپر و بالا برو', multi: false },
  { id: 'math',        name: 'پرش از سکو',   icon: '🦘', desc: 'با ریاضی از سکوها بپر',  multi: false },
  { id: 'snake',       name: 'مار',          icon: '🐍', desc: 'بخور و بزرگ شو',        multi: false },
  { id: 'astra',       name: 'آسترا',      icon: '🚀', desc: 'ماجراجویی فضایی',        multi: false },
  { id: 'gunball',     name: 'گان‌بال',      icon: '🔫', desc: 'نبرد چندنفره',           multi: true },
  { id: 'lightpuzzle', name: 'پازل نور',     icon: '💡', desc: 'پازل چندنفره',           multi: true }
];

const KEY = 'domito_name';
const COIN_KEY = 'domito_coins';
const START_COINS = 100;

export function getSavedName() {
  try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; }
}

export function saveName(name) {
  try { localStorage.setItem(KEY, name); } catch (e) {}
}

export function clearName() {
  try { localStorage.removeItem(KEY); } catch (e) {}
}

/* ---- سکه (فقط روی همین گوشی، بدون سرور) ---- */
export function getCoins() {
  try {
    const v = localStorage.getItem(COIN_KEY);
    if (v === null) { localStorage.setItem(COIN_KEY, String(START_COINS)); return START_COINS; }
    const n = parseInt(v, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch (e) { return 0; }
}

export function setCoins(n) {
  try { localStorage.setItem(COIN_KEY, String(Math.max(0, Math.floor(n)))); } catch (e) {}
}

export function addCoins(n) {
  const v = getCoins() + Math.floor(n);
  setCoins(v);
  return Math.max(0, v);
}

// اگر موجودی کافی باشد کم می‌کند و true برمی‌گرداند
export function spendCoins(n) {
  const cur = getCoins();
  if (cur < n) return false;
  setCoins(cur - n);
  return true;
}
