// اعمال ظاهر خریداری‌شده (تم، قاب، نشان، عنوان، افکت) روی صفحه‌ها
import { readShop, ITEM_BY_ID } from './shop-data.js';

export function getEquipped() {
  return readShop().equipped;
}

export function makeAvatar(equipped, letter, size) {
  const theme = ITEM_BY_ID[equipped.theme];
  const frame = ITEM_BY_ID[equipped.frame];
  const wrap = document.createElement('div');
  wrap.style.cssText = `width:${size}px;height:${size}px;border-radius:50%;flex:none;padding:${frame ? 3 : 0}px;` +
    (frame ? `background:linear-gradient(135deg,${frame.colors.join(',')});` : '');
  const inner = document.createElement('div');
  const grad = theme ? theme.colors.join(',') : '#7c5cff,#ff4d8d';
  inner.style.cssText = `width:100%;height:100%;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#fff;` +
    `font-size:${Math.round(size * 0.42)}px;background:linear-gradient(135deg,${grad});`;
  inner.textContent = letter;
  wrap.appendChild(inner);
  return wrap;
}

// نام + افکت، نشان کنار نام، عنوان زیر نام (هر کدام اگر المانش باشد)
export function decorate(els, name, equipped) {
  const { nameEl, badgeEl, titleEl } = els;
  if (nameEl) {
    nameEl.textContent = name;
    nameEl.className = nameEl.className.split(' ').filter(c => !c.startsWith('fx-')).join(' ');
    const fx = ITEM_BY_ID[equipped.effect];
    if (fx) nameEl.classList.add('fx-' + fx.fx);
  }
  if (badgeEl) {
    const b = ITEM_BY_ID[equipped.badge];
    badgeEl.textContent = b ? b.emoji : '';
  }
  if (titleEl) {
    const t = ITEM_BY_ID[equipped.title];
    titleEl.textContent = t ? t.text : '';
    titleEl.style.color = t ? t.color : '';
  }
}
