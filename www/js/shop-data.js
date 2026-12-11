// فروشگاه دومیتو جیبی — نسخهٔ آفلاین: همه‌چیز فقط در localStorage همین گوشی ذخیره می‌شود
// فهرست آیتم‌ها و شناسه‌ها همان دومیتوی اصلی است
import { getCoins, spendCoins } from './store.js';

export const SHOP_CATEGORIES = [
  { id: 'theme',  label: 'تم',    icon: '🎨', hint: 'رنگ آواتار' },
  { id: 'frame',  label: 'قاب',   icon: '🖼️', hint: 'قاب دور آواتار' },
  { id: 'badge',  label: 'نشان',  icon: '🏅', hint: 'کنار نام تو' },
  { id: 'title',  label: 'عنوان', icon: '👑', hint: 'زیر نام تو' },
  { id: 'effect', label: 'افکت',  icon: '✨', hint: 'جلوه نام تو' }
];

const RAW_ITEMS = [
  { id: 'theme-sunset',  category: 'theme', name: 'تم غروب',       price: 30,   colors: ['#FF7A59', '#FFC845'] },
  { id: 'theme-ocean',   category: 'theme', name: 'تم اقیانوس',    price: 30,   colors: ['#4FD1FF', '#7C4DFF'] },
  { id: 'theme-forest',  category: 'theme', name: 'تم جنگل',       price: 30,   colors: ['#4CD97B', '#1F9E56'] },
  { id: 'theme-gold',    category: 'theme', name: 'تم طلایی',      price: 60,   colors: ['#FFD700', '#FF8C00'] },
  { id: 'theme-neon',    category: 'theme', name: 'تم نئون',       price: 80,   colors: ['#39FF14', '#00E5FF'] },
  { id: 'theme-galaxy',  category: 'theme', name: 'تم کهکشانی',    price: 120,  colors: ['#7C4DFF', '#FF4F81'] },
  { id: 'theme-fire',    category: 'theme', name: 'تم آتشین',      price: 150,  colors: ['#FF3D00', '#FFC107'] },
  { id: 'theme-royal',   category: 'theme', name: 'تم سلطنتی',     price: 250,  colors: ['#5B2C82', '#D4AF37'] },
  { id: 'theme-diamond', category: 'theme', name: 'تم الماس',      price: 500,  colors: ['#B9F2FF', '#5FD3F3'] },
  { id: 'theme-legend',  category: 'theme', name: 'تم افسانه‌ای',  price: 1000, colors: ['#FFD700', '#FF1744'] },

  { id: 'frame-silver', category: 'frame', name: 'قاب نقره‌ای',  price: 20,   colors: ['#CBD5E1', '#94A3B8'] },
  { id: 'frame-mint',   category: 'frame', name: 'قاب نعنایی',   price: 40,   colors: ['#6EE7B7', '#3B82F6'] },
  { id: 'frame-rose',   category: 'frame', name: 'قاب گل‌سرخ',   price: 90,   colors: ['#FF6B9D', '#C44569'] },
  { id: 'frame-flame',  category: 'frame', name: 'قاب شعله',     price: 200,  colors: ['#FF512F', '#F09819'] },
  { id: 'frame-ice',    category: 'frame', name: 'قاب یخی',      price: 320,  colors: ['#E0F7FF', '#38BDF8'] },
  { id: 'frame-aurora', category: 'frame', name: 'قاب شفق',      price: 650,  colors: ['#00F5A0', '#7C4DFF'] },
  { id: 'frame-crown',  category: 'frame', name: 'قاب تاج‌دار',  price: 1500, colors: ['#FFD700', '#FFF1A8'] },

  { id: 'badge-star',   category: 'badge', name: 'نشان ستاره',    price: 25,   emoji: '⭐' },
  { id: 'badge-dice',   category: 'badge', name: 'نشان تاس',      price: 40,   emoji: '🎲' },
  { id: 'badge-rocket', category: 'badge', name: 'نشان موشک',     price: 70,   emoji: '🚀' },
  { id: 'badge-flame',  category: 'badge', name: 'نشان آتش',      price: 120,  emoji: '🔥' },
  { id: 'badge-bolt',   category: 'badge', name: 'نشان رعد',      price: 180,  emoji: '⚡' },
  { id: 'badge-gem',    category: 'badge', name: 'نشان الماس',    price: 400,  emoji: '💎' },
  { id: 'badge-dragon', category: 'badge', name: 'نشان اژدها',    price: 1200, emoji: '🐉' },
  { id: 'badge-trophy', category: 'badge', name: 'نشان جام',      price: 2500, emoji: '🏆' },

  { id: 'title-rookie',     category: 'title', name: 'عنوان تازه‌کار',     price: 15,   text: 'تازه‌کار',     color: '#9CA3AF' },
  { id: 'title-pro',        category: 'title', name: 'عنوان حرفه‌ای',      price: 60,   text: 'حرفه‌ای',      color: '#4FD1FF' },
  { id: 'title-strategist', category: 'title', name: 'عنوان استراتژیست',   price: 150,  text: 'استراتژیست',   color: '#4CD97B' },
  { id: 'title-lucky',      category: 'title', name: 'عنوان خوش‌شانس',     price: 220,  text: 'خوش‌شانس',     color: '#FFC845' },
  { id: 'title-champion',   category: 'title', name: 'عنوان قهرمان',       price: 500,  text: 'قهرمان',       color: '#FF7A59' },
  { id: 'title-master',     category: 'title', name: 'عنوان استاد دومیتو', price: 1200, text: 'استاد دومیتو', color: '#B28DFF' },
  { id: 'title-legend',     category: 'title', name: 'عنوان افسانه',       price: 3000, text: 'افسانه',       color: '#FF4F81' },
  { id: 'title-king',       category: 'title', name: 'عنوان پادشاه',       price: 5000, text: 'پادشاه دومیتو', color: '#FFD700' },

  { id: 'effect-glow',    category: 'effect', name: 'درخشش نرم',   price: 100,  fx: 'glow' },
  { id: 'effect-pulse',   category: 'effect', name: 'ضربان',       price: 150,  fx: 'pulse' },
  { id: 'effect-shimmer', category: 'effect', name: 'برق طلایی',   price: 350,  fx: 'shimmer' },
  { id: 'effect-sparkle', category: 'effect', name: 'جرقه',        price: 700,  fx: 'sparkle' },
  { id: 'effect-rainbow', category: 'effect', name: 'رنگین‌کمان',  price: 1800, fx: 'rainbow' }
];

export function rarityOf(price) {
  if (price < 50) return 'common';
  if (price < 250) return 'rare';
  if (price < 1000) return 'epic';
  return 'legendary';
}

export const RARITY_LABELS = { common: 'معمولی', rare: 'کمیاب', epic: 'حماسی', legendary: 'افسانه‌ای' };

export const SHOP_ITEMS = RAW_ITEMS.map(i => ({ ...i, rarity: rarityOf(i.price) }));
export const ITEM_BY_ID = Object.fromEntries(SHOP_ITEMS.map(i => [i.id, i]));

/* ---- وضعیت ذخیره‌شده در گوشی ---- */
const KEY = 'domito_shop';

export function readShop() {
  let raw = {};
  try { raw = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { raw = {}; }
  const purchased = {}, equipped = {}, favorites = {};
  for (const id of Object.keys(raw.purchased || {})) if (ITEM_BY_ID[id]) purchased[id] = raw.purchased[id];
  for (const [cat, id] of Object.entries(raw.equipped || {})) {
    const it = ITEM_BY_ID[id];
    if (it && it.category === cat && purchased[id] !== undefined) equipped[cat] = id;
  }
  for (const id of Object.keys(raw.favorites || {})) if (ITEM_BY_ID[id]) favorites[id] = true;
  return { purchased, equipped, favorites };
}

function writeShop(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
}

// خرید: اگر سکه کافی باشد کم می‌کند
export function buyItem(id) {
  const item = ITEM_BY_ID[id];
  if (!item) return { ok: false, reason: 'not-found' };
  const s = readShop();
  if (s.purchased[id] !== undefined) return { ok: false, reason: 'owned' };
  if (getCoins() < item.price || !spendCoins(item.price)) return { ok: false, reason: 'insufficient' };
  s.purchased[id] = Date.now();
  writeShop(s);
  return { ok: true };
}

export function equipItem(id) {
  const item = ITEM_BY_ID[id];
  const s = readShop();
  if (!item || s.purchased[id] === undefined) return { ok: false, reason: 'not-owned' };
  s.equipped[item.category] = id;
  writeShop(s);
  return { ok: true };
}

export function unequipCategory(cat) {
  const s = readShop();
  delete s.equipped[cat];
  writeShop(s);
  return { ok: true };
}

export function toggleFavorite(id) {
  if (!ITEM_BY_ID[id]) return { ok: false };
  const s = readShop();
  if (s.favorites[id]) delete s.favorites[id]; else s.favorites[id] = true;
  writeShop(s);
  return { ok: true };
}
