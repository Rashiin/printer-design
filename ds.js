// Shared header, footer and small helpers for the printer design pages.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fa = n => Math.round(n).toLocaleString('fa-IR'), toman = n => fa(n) + ' تومان';
const en = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g, '');

// Sample products. Names, prices and specs are placeholders until the client sends the real ones.
// A model without a price is sold by quote.
const MODELS = {
  a: {name: 'مدل الف', kind: 'پلاستیکی', shots: [['building', 'چاپ ماکت'], ['school', 'چاپ مدل آموزشی'], ['industry', 'چاپ چرخ‌دنده']], price: 80e6, days: '۳', layer: '۰٫۱ میلی‌متر', war: '۱۲ ماه',
    text: 'پرینتر پلاستیکی برای معماری، آموزش و نمونه اولیه. قطعه بزرگ را یک‌تکه چاپ می‌کند.', size: '۳۰ × ۳۰ × ۳۰', mat: 'PLA، PETG، TPU',
    goods: [['PLA، یک کیلو', '۱٬۲۰۰٬۰۰۰ تومان'], ['PETG، یک کیلو', '۱٬۴۰۰٬۰۰۰ تومان'], ['TPU، یک کیلو', 'ناموجود، خبرم کن']]},
  b: {name: 'مدل ب', kind: 'رزینی', shots: [['ring', 'چاپ انگشتر'], ['teeth', 'چاپ مدل دندان']], price: 110e6, days: '۵', layer: '۰٫۰۳ میلی‌متر', war: '۱۲ ماه',
    text: 'پرینتر رزینی برای دندان‌پزشکی و طلاسازی. جزئیات ریز و سطح صاف.', size: '۲۰ × ۱۲ × ۲۰', mat: 'رزین معمولی، دندانی، ریخته‌گری',
    goods: [['رزین معمولی، یک لیتر', '۲٬۵۰۰٬۰۰۰ تومان'], ['رزین دندانی، یک لیتر', '۶٬۰۰۰٬۰۰۰ تومان'], ['رزین ریخته‌گری، یک لیتر', 'ناموجود، خبرم کن']]},
  c: {name: 'مدل ج', kind: 'فلزی', shots: [['metal', 'چاپ چرخ‌دنده فلزی']], price: 0, days: '۳۰', layer: '۰٫۰۵ میلی‌متر', war: '۱۸ ماه',
    text: 'پرینتر فلزی برای تولید قطعه صنعتی. قطعه نهایی را مستقیم از فلز می‌سازد.', size: '۲۵ × ۲۵ × ۳۰', mat: 'پودر استیل، آلومینیوم، تیتانیوم',
    goods: [['پودر استیل', 'قیمت با استعلام'], ['پودر آلومینیوم', 'قیمت با استعلام'], ['پودر تیتانیوم', 'قیمت با استعلام']]}
};
const asked = new URLSearchParams(location.search).get('m');
const modelKey = MODELS[asked] ? asked : 'a', model = MODELS[modelKey];
model.priceText = model.price ? toman(model.price) : 'قیمت با استعلام';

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
