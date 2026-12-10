// مجوزهای لازم را بعد از ساخت پروژهٔ اندروید به Manifest اضافه می‌کند
// و فونت وزیرمتن را برای حالت آفلاین داخل www/fonts کپی می‌کند
const fs = require('fs');

// ---- فونت آفلاین (قبل از cap sync اجرا می‌شود) ----
const fontSrc = 'node_modules/vazirmatn/fonts/webfonts';
const fontDst = 'www/fonts';
const fontMap = {
  'Vazirmatn-Regular.woff2': 'Vazirmatn-400.woff2',
  'Vazirmatn-Medium.woff2': 'Vazirmatn-500.woff2',
  'Vazirmatn-Bold.woff2': 'Vazirmatn-700.woff2',
  'Vazirmatn-Black.woff2': 'Vazirmatn-900.woff2'
};
fs.mkdirSync(fontDst, { recursive: true });
for (const [from, to] of Object.entries(fontMap)) {
  fs.copyFileSync(fontSrc + '/' + from, fontDst + '/' + to);
}
console.log('Fonts copied');

// ---- مجوزها ----
const p = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(p, 'utf8');
const perms = [
  'android.permission.CAMERA',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.ACCESS_WIFI_STATE',
  'android.permission.CHANGE_WIFI_MULTICAST_STATE'
];
for (const q of perms) {
  if (!x.includes(q)) {
    x = x.replace('</manifest>', '    <uses-permission android:name="' + q + '" />\n</manifest>');
  }
}
if (!x.includes('android.hardware.camera')) {
  x = x.replace('</manifest>', '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>');
}
fs.writeFileSync(p, x);
console.log('Manifest patched');
