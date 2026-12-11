// نوار پایین مشترک — صفحه‌هایی که ساخته شده‌اند را اینجا اضافه می‌کنیم
import { getSavedName } from './store.js';

const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  home: `<svg viewBox="0 0 24 24" ${S}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>`,
  shop: `<svg viewBox="0 0 24 24" ${S}><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" ${S}><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="15" r="1.2"/></svg>`,
  user: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>`
};

const ITEMS = [
  { href: 'index.html',   label: 'خانه',     icon: ICONS.home },
  { href: 'shop.html',    label: 'فروشگاه',  icon: ICONS.shop },
  { href: 'wallet.html',  label: 'کیف پول',  icon: ICONS.wallet },
  { href: 'profile.html', label: 'پروفایل',   icon: ICONS.user }
];

export function unmountNav() {
  const old = document.getElementById('dnNav');
  if (old) old.remove();
  document.body.classList.remove('has-nav');
}

export function mountNav() {
  unmountNav();
  if (!getSavedName()) return;
  const cur = location.pathname.split('/').pop() || 'index.html';
  const nav = document.createElement('nav');
  nav.id = 'dnNav';
  nav.innerHTML = ITEMS.map(i =>
    `<a href="${i.href}" class="${i.href === cur ? 'on' : ''}">${i.icon}<span>${i.label}</span></a>`
  ).join('');
  document.body.appendChild(nav);
  document.body.classList.add('has-nav');
}

mountNav();
