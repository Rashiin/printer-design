// Shared header, footer and small helpers for the printer design pages.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fa = n => Math.round(n).toLocaleString('fa-IR'), toman = n => fa(n) + ' تومان';
const en = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g, '');

// Sample products. Names, prices and specs are placeholders until the client sends the real ones.
const MODELS = {
  a: {name: 'مدل الف', img: 'school', price: 45e6, days: '۲', text: 'پرینتر پلاستیکی برای مدرسه و شروع کار. راه‌اندازی ساده و کم‌صدا.', size: '۱۸ × ۱۸ × ۱۸', mat: 'PLA، PETG', war: '۱۲ ماه'},
  b: {name: 'مدل ب', img: 'building', price: 80e6, days: '۳', text: 'پرینتر پلاستیکی برای دفتر معماری. ماکت بزرگ را یک‌تکه و با لایه‌های ظریف چاپ می‌کند.', size: '۳۰ × ۳۰ × ۳۰', mat: 'PLA، PETG، TPU', war: '۱۲ ماه'},
  c: {name: 'مدل ج', img: 'industry', price: 120e6, days: '۷', text: 'پرینتر پلاستیکی برای کارگاه. قطعه محکم و کار پشت سر هم.', size: '۲۵ × ۲۵ × ۲۵', mat: 'PLA، ABS، نایلون', war: '۱۸ ماه'}
};
const asked = new URLSearchParams(location.search).get('m');
const modelKey = MODELS[asked] ? asked : 'b', model = MODELS[modelKey];

$('#top').outerHTML = `<header class="top w"><a class="brand" href="index.html">نام برند</a>
<nav id="nav" aria-label="منوی اصلی"><a href="index.html#printers">پرینترها</a><a href="#">مواد اولیه</a><a href="#">قطعات</a><a href="index.html#print">خدمات چاپ</a><a href="index.html#compare">مقایسه</a></nav>
<a class="ask" href="#">مشاوره</a>
<button class="menu" aria-label="منو" aria-expanded="false" aria-controls="nav"><svg width="22" height="12" viewBox="0 0 22 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1 1.5h20M1 10.5h20"/></svg></button></header>`;

$('#foot').outerHTML = `<footer><div class="w"><a href="#">گارانتی و خدمات</a><a href="#">خرید سازمانی</a><a href="#">کاتالوگ</a><a href="#">مقالات</a><a href="#">تماس</a>
<span class="note">نمونه طراحی. نام‌ها، قیمت‌ها و مشخصات واقعی نیستند.</span></div></footer>`;

const menu = open => { $('#nav').classList.toggle('open', open); $('.menu').setAttribute('aria-expanded', open); };
$('.menu').onclick = () => menu(!$('#nav').classList.contains('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => menu(false)));
document.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });
