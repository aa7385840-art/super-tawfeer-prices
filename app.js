'use strict';

/* قائمة أسعار سوبر توفير — نسخة مستقلة ثابتة.
   كل زائر يبدأ من القائمة الافتراضية، وتعديلاته تتحفظ في localStorage على جهازه بس. */

const STORAGE_KEY = 'super-tawfeer-prices-v1';
const LABEL_LOGO_SRC = 'data:image/png;base64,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';
const FOOTER_TEXT = 'صلي على محمد';

const DEFAULTS = {
  kind: 'list',
  shop: 'سوبر توفير',
  title: 'قائمة أسعار المشروبات والعصائر',
  orientation: 'landscape',
  items: [
    { name: 'بست', price: 10 },
    { name: 'بيبسي لتر', price: 25 },
    { name: 'شويبس', price: 40 },
    { name: 'ماكسي لتر', price: 25 },
    { name: 'جهينه لتر', price: 50 },
    { name: 'بيتي', price: 10 },
    { name: 'جهينة', price: 12 },
    { name: 'بشاير', price: 5 },
    { name: 'الراعي ميكس', price: 15 },
    { name: 'سانتوب', price: 15 },
    { name: 'زبادي', price: 20 }
  ]
};

const SHELF_DEFAULTS = {
  kind: 'shelf',
  shop: 'سوبر توفير',
  title: 'أسعار الأرفف',
  orientation: 'portrait',
  items: [
    { name: 'زيت خيرها لتر', price: 89 },
    { name: 'زيت سهر لتر', price: 90 },
    { name: 'زيت خيرها 900 مل', price: 79 },
    { name: 'زيت عافية 700 مل', price: 115 },
    { name: 'زيت حلوة 700 مل', price: 75 },
    { name: 'زيت هدية 700 مل', price: 75 },
    { name: 'زيت قلية 700 مل', price: 75 },
    { name: 'سمنة الحلوب 1 كجم', price: 165 },
    { name: 'زيت الممتاز 2.5 لتر', price: 250 },
    { name: 'زيت صلايت 2.5 لتر', price: 250 },
    { name: 'زيت حلوة 5 لتر', price: 415 },
    { name: 'زيت صني 5 لتر', price: null },
    { name: 'زيت الممتاز 1 لتر', price: 100 },
    { name: 'زيت حلوة 1 لتر', price: 100 },
    { name: 'زيت ممتاز 700 مل', price: 75 },
    { name: 'عسل أبيض بوادي 810 جم', price: 150 },
    { name: 'حلاوة البوادي شوكولاتة 300 جم', price: 75 },
    { name: 'كونري بلوبيف', price: 130 },
    { name: 'سردين مودرن', price: 40 },
    { name: '3 تونة مفتتة توليدو', price: 85 },
    { name: 'تونة مفتتة نيمو حار', price: 30 },
    { name: 'عسل امتنان 1 كجم', price: 220 },
    { name: 'عسل امتنان نص كجم', price: 130 },
    { name: 'عسل امتنان ربع كجم', price: 75 },
    { name: 'ثوم مفروم', price: 35 },
    { name: 'حليب مبخر', price: 155 },
    { name: 'فاصوليا حمراء', price: 45 },
    { name: 'حمص', price: 45 },
    { name: 'فاصوليا', price: 45 },
    { name: 'صلصة هارفست', price: 40 },
    { name: 'صلصة هاينز', price: 40 },
    { name: 'صلصة ممتازة', price: 25 }
  ]
};

function cloneShelfDefaults() {
  return JSON.parse(JSON.stringify(SHELF_DEFAULTS));
}

/* تبويب «أسعار أرفف خيرها»: أسعار منتجات خيرها من ملف Ahmed، بنفس شكل الأرفف */
const KHAYRAHA_SHELF_DEFAULTS = {
  kind: 'labels',
  color: 'color',
  shop: 'سوبر توفير',
  title: 'أسعار أرفف خيرها',
  orientation: 'portrait',
  items: [
    { name: 'سكر 1 كجم', price: 25 },
    { name: 'أرز أبيض 1 كجم عريض', price: 33 },
    { name: 'أرز أبيض 1 كجم رفيع', price: 26 },
    { name: 'أرز أبيض 3 كجم رفيع', price: 75 },
    { name: 'أرز أبيض 5 كجم رفيع', price: 125 },
    { name: 'دقيق 1 كجم', price: 24 },
    { name: 'زيت 1 لتر', price: 89 },
    { name: 'زيت 900 ملي', price: 79 },
    { name: 'زيت 700 ملي', price: 63 },
    { name: 'خل 1 لتر', price: 15 },
    { name: 'بطاطس 2.5 كيلو', price: 125 },
    { name: 'بطاطس 1 كيلو', price: 60 },
    { name: 'ذرة فشار', price: 26 },
    { name: 'حمص الشام', price: 32 },
    { name: 'فول بلدي', price: 26 },
    { name: 'لوبيا', price: 30 },
    { name: 'فاصوليا', price: 33 },
    { name: 'عدس', price: 26 },
    { name: 'عدس بجبه', price: 25 },
    { name: 'بامية وسط', price: 25 },
    { name: 'ملوخية', price: 20 },
    { name: 'بسلة سادة', price: 26 },
    { name: 'بسلة بالجزر', price: 24 },
    { name: 'خضار مشكل', price: 22 },
    { name: 'ورق عنب', price: 28 },
    { name: 'مكرونة فرن 350 جرام', price: 10 },
    { name: 'مكرونة خواتم 350 جرام', price: 10 },
    { name: 'مكرونة مرمرية 350 جرام', price: 10 },
    { name: 'مكرونة هلالية 350 جرام', price: 10 },
    { name: 'مكرونة سباجتي 350 جرام', price: 10 },
    { name: 'شعرية 350 جرام', price: 10 },
    { name: 'مكرونة لسان 350 جرام', price: 10 },
    { name: 'مكرونة فرن 1 كيلو', price: 27 },
    { name: 'مكرونة خواتم 1 كيلو', price: 27 },
    { name: 'مكرونة مرمرية 1 كيلو', price: 27 },
    { name: 'مكرونة هلالية 1 كيلو', price: 27 },
    { name: 'مكرونة سباجتي 1 كيلو', price: 27 },
    { name: 'شعرية 1 كيلو', price: 27 },
    { name: 'صلصة 280 جرام', price: 13 },
    { name: 'صلصة 400 جرام صفيح', price: 28 },
    { name: 'ملح 200 جرام', price: 2 },
    { name: 'ملح 400 جرام', price: 4 },
    { name: 'شاي 40 جرام', price: 9 },
    { name: 'بلح 1 كيلو', price: 28 }
  ]
};

function cloneKhayrahaShelfDefaults() {
  return JSON.parse(JSON.stringify(KHAYRAHA_SHELF_DEFAULTS));
}

/* صفحة «عروض»: أصناف وأسعار من صور العروض، قابلة للتعديل زي باقي الصفحات.
   oldPrice هو السعر قبل الخصم وبيظهر مشطوب جنب كلمة «بدل»، وقابل للتعديل
   أو المسح بالدوس عليه، وممكن يتضاف لأي صنف من زر «+ بدل» أو من نموذج الإضافة. */
const OFFERS_DEFAULTS = {
  kind: 'offers',
  shop: 'سوبر توفير',
  title: 'عروض',
  orientation: 'portrait',
  items: [
    { name: '5 أكياس أرز خيرها (الكيس كيلو)', price: 130 },
    { name: 'كيلو أرز خيرها', price: 26 },
    { name: 'سكر خيرها كيلو', price: 25 },
    { name: 'كيلو بانية مزايا', price: 80 },
    { name: 'عرض كيسي أجنحة دجاج ميزة حار وبارد', price: 160 },
    { name: 'كيلو كفتة التميز', price: 65 },
    { name: 'كيلو برجر التميز', price: 65 },
    { name: 'دقيق الضحى 1 كجم', price: 35 },
    { name: 'زبدة فيرن كيلو', price: 255 },
    { name: 'زبدة كوستا كيلو', price: 140 },
    { name: 'زبدة صني كيلو', price: 175 },
    { name: 'كيلو دقيق الكوثر', price: 25 },
    { name: 'كيلو شيش طاووق طازة', price: 120 },
    { name: 'كيلو دقيق حبوبة', price: 27 },
    { name: 'بط العابد كيلو (سليم/وراك/صدور)', price: 120 },
    { name: 'كيلو أجنحة دجاج طازجة', price: 45 },
    { name: 'طبق بانية بلدي طازة', price: 170 },
    { name: 'طبق شاورما فراخ طازة', price: 90 },
    { name: 'ممبار محشي (طبق)', price: 75 },
    { name: 'كفتة شوي (طبق)', price: 75 },
    { name: 'كفتة داود باشا (طبق)', price: 75 },
    { name: 'كبيبة لحمة (طبق)', price: 75 },
    { name: 'برجر لحمة 8 قطع (طبق)', price: 75 },
    { name: 'كيلو كبد وقوانص', price: 70, oldPrice: 100 },
    { name: 'ماكس تيلا كيلو', price: 135 },
    { name: 'نصف كيلو لحمة مكعبات', price: 110, oldPrice: 150 },
    { name: 'طبق وراك فراخ طازة', price: 70 },
    { name: 'عسل نحل وزارة الزراعة علبتين 2 كجم', price: 110 },
    { name: 'كيس بطاطس 2.5 كجم فرزة تانية', price: 95 },
    { name: 'كيلو مكرونة خيرها', price: 26 },
    { name: 'جبنة جبنتي علبتين 500 جم', price: 60 },
    { name: 'سمنة كريستال/جنة 5 كجم', price: 480 },
    { name: 'كيلو مكرونة لمتنا', price: 30 },
    { name: 'كيلو مكرونة بساطة', price: 30 },
    { name: 'سمنة روابي 5 كجم', price: 480 },
    { name: 'كيلو مايونيز كرمانة', price: 55 },
    { name: 'كيلو دقيق أبيض فاخر', price: 25 },
    { name: 'برطمانا صلصة صالح/كرمانة', price: 50 },
    { name: 'كيلو كاتشب كرمانة حار وبارد', price: 35 },
    { name: 'زيت سهر عبوتين 700 جم', price: 120, oldPrice: 140 },
    { name: 'صلصة هارفست برطمانين', price: 60, oldPrice: 68 },
    { name: '5 أكياس سكر خيرها', price: 125 },
    { name: 'ورق عنب أوليفيتا 450 جم', price: 45, oldPrice: 55 },
    { name: 'حليب فرست فارم 4 أكياس', price: 70, oldPrice: 80 },
    { name: 'مربى كارما تين وفراولة', price: 100, oldPrice: 140 },
    { name: 'كيلو طحينة سمسم', price: 165 },
    { name: 'فيناستيلا شوكولاتة', price: 75, oldPrice: 120 },
    { name: 'عرض كيسي جناح الوادي', price: 150, oldPrice: 180 },
    { name: 'كيلو سكر الرواد', price: 29, oldPrice: 30 },
    { name: 'زيت قلية/هدية 5 لتر', price: 420 },
    { name: 'علبة سمنة حبوبة', price: 75, oldPrice: 90 },
    { name: 'صفيحة صلصة كرمانة 3 كجم', price: 125 },
    { name: 'زيت حلوة خليط 3 لتر', price: 210 },
    { name: 'شكارة أرز حبوبة 25 كجم', price: 625 },
    { name: 'كيلو سجق ضاني طازج', price: 130 },
    { name: 'زجاجة خل الرواد', price: 10 },
    { name: 'طبق شاورما لحمة ربع كيلو', price: 95 },
    { name: 'طبق بوفتيك لحمة ربع كيلو', price: 95 },
    { name: '400 جم كبدة بقري', price: 95, oldPrice: 110 },
    { name: 'طبق برجر سادة/جبنة كيلو', price: 120 },
    { name: 'نصف كيلو مفروم', price: 120, oldPrice: 150 },
    { name: '400 جم لحمة قطع', price: 120, oldPrice: 150 },
    { name: 'نصف كيلو طرب ضاني', price: 140 },
    { name: 'كيلو عجينة كفتة شوي', price: 180 }
  ]
};

function cloneOffersDefaults() {
  return JSON.parse(JSON.stringify(OFFERS_DEFAULTS));
}

/* تبويب «نماذج»: صور عروض بالأبيض والأسود قابلة للتعديل (حذف/إضافة من
   الجهاز/ترتيب/تنزيل/طباعة)، وكل زائر نسخته على جهازه.
   الصور الأصلية 71 في templates/ (مصغّرات في thumbs.js، وكل صورة كاملة في
   ملفها templates/NN.js بتتحمّل عند الطلب بس عشان الموبايل ما يتقلش)،
   وبتتخزن في الحالة كـ {n: رقمها}. الصور اللي يضيفها الزائر بتتحول أبيض
   وأسود وبتتخزن مضغوطة كـ {src, thumb} في localStorage على جهازه بس. */
const TEMPLATES_COUNT = 71;
function defaultTplImages() {
  const arr = [];
  for (let n = 1; n <= TEMPLATES_COUNT; n++) arr.push({ n });
  return arr;
}
const TEMPLATES_DEFAULTS = {
  kind: 'templates',
  shop: 'سوبر توفير',
  title: 'نماذج',
  orientation: 'portrait',
  items: [],
  images: defaultTplImages()
};

/* تعديل سعر صورة: السعر القديم بيتمسح بلون خلفية الصورة حوالينه
   وبيتكتب الجديد مكانه مدمج في الصورة، من غير إطار ولا مستطيل باين.
   بيتخزن كنسب من أبعاد الصورة عشان يترسم صح على أي مقاس:
   {x, y, w, h, text, color?} وكلها 0..1 ما عدا text وcolor الاختياري. */
function normalizeTplEdit(edit) {
  if (!edit || typeof edit.text !== 'string' || !edit.text.trim()) return null;
  const num = (v, d) => (typeof v === 'number' && isFinite(v)) ? Math.min(1, Math.max(0, v)) : d;
  const w = Math.max(0.05, num(edit.w, 0.4));
  const h = Math.max(0.03, num(edit.h, 0.1));
  const out = {
    x: Math.min(num(edit.x, 0.3), 1 - w),
    y: Math.min(num(edit.y, 0.75), 1 - h),
    w, h,
    text: edit.text.trim().slice(0, 24)
  };
  if (typeof edit.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(edit.color)) out.color = edit.color.toLowerCase();
  return out;
}
function normalizeTplImages(images) {
  if (!Array.isArray(images)) return defaultTplImages();
  return images.filter(e => e && (
    (Number.isInteger(e.n) && e.n >= 1 && e.n <= TEMPLATES_COUNT) ||
    (typeof e.src === 'string' && e.src.indexOf('data:image/') === 0)
  )).map(e => {
    const entry = Number.isInteger(e.n)
      ? { n: e.n }
      : { src: e.src, thumb: (typeof e.thumb === 'string' && e.thumb.indexOf('data:image/') === 0) ? e.thumb : e.src };
    const edit = normalizeTplEdit(e.edit);
    if (edit) entry.edit = edit;
    return entry;
  });
}

function cloneTemplatesDefaults() {
  return JSON.parse(JSON.stringify(TEMPLATES_DEFAULTS));
}


/* تبويب «سوبر توفير ألوان»: لافتات أرفف 2026 بنفس شكلها، قابلة للتعديل،
   وخيار لون فوق يلوّن كل اللافتات أو أبيض وأسود */
const LABELS_DEFAULTS = {
  kind: 'labels', shop: 'سوبر توفير', title: 'سوبر توفير ألوان',
  orientation: 'portrait', color: '#111111',
  items: [
    { name: 'كافي بريك 2 في 1', sub: '', price: 65 },
    { name: 'فيتراك', sub: '450 جرام', price: 48 },
    { name: 'دومتي بلس', sub: 'نص', price: 54 },
    { name: 'دومتي بلس', sub: 'ربع', price: 28 },
    { name: 'كابر ربع فيتا', sub: '', price: 15 },
    { name: 'امتنان', sub: 'كيلو', price: 220 },
    { name: 'عبور جولد', sub: 'نص', price: 85 },
    { name: 'عرب لاند', sub: '', price: 28 },
    { name: 'بوادي', sub: 'ربع', price: 55 },
    { name: 'بوادي', sub: 'نص', price: 100 },
    { name: 'رشيدي', sub: 'كيلو', price: 140 },
    { name: 'ميرو', sub: 'ك 2', price: 110 },
    { name: 'ماكس تيلا', sub: 'ربع', price: 30 },
    { name: 'ماكس', sub: 'نص', price: 55 },
    { name: 'ماكس', sub: 'كيلو', price: 95 },
    { name: 'حلواني', sub: 'ربع', price: 50 },
    { name: 'رشيدي', sub: 'ربع', price: 55 },
    { name: 'مثلثات', sub: 'قطعة 32', price: 60 },
    { name: 'مثلثات', sub: 'قطعة 24', price: 40 },
    { name: 'مثلثات فردي', sub: 'فردي', price: 15 },
    { name: 'الحلوبه كيري', sub: '', price: 20 },
    { name: 'مثلثات طعمه', sub: '', price: 40 },
    { name: 'مثلثات ابو الولد', sub: '', price: 35 },
    { name: 'مثلثات بندا', sub: '', price: 28 },
    { name: 'طحينه الربيع', sub: 'نص', price: 100 },
    { name: 'تونه قطع ليو', sub: '', price: 40 },
    { name: 'سحلب', sub: '', price: 35 },
    { name: 'زيت شركه', sub: 'لتر', price: 100 },
    { name: 'سمنه الشمس', sub: 'ك 2', price: 180 },
    { name: 'سمنه بلدي وطنيه', sub: 'ك 1', price: 100 },
    { name: 'بيف كونري', sub: '', price: 145 },
    { name: 'شاي لبتون', sub: 'ربع', price: 60 },
    { name: 'ينسون', sub: 'فتله 50', price: 55 },
    { name: 'ينسون', sub: 'فتله 20', price: 25 },
    { name: 'صني 4 ونص', sub: '', price: 440 },
    { name: 'عرض كاتشب رباعي', sub: '', price: 110 },
    { name: 'رويال', sub: 'فتله 12', price: 15 },
    { name: 'شاي أخضر فتله', sub: '', price: 45 },
    { name: 'شاي لبتون فتله', sub: '', price: 40 },
    { name: 'شاي عروسه', sub: '100 جرام', price: 23 },
    { name: 'عسل مورانا', sub: '450 جرام', price: 40 },
    { name: 'ذبده فول سوداني', sub: '', price: 130 },
    { name: 'اسبريد بوادي', sub: 'ربع', price: 65 },
    { name: 'اسبريد بوادي', sub: '160 جرام', price: 40 },
    { name: 'اسبريدي رشيدي', sub: '300 جرام', price: 65 },
    { name: 'دومتي جولد', sub: 'نص', price: 85 },
    { name: 'كاتشب هاينز', sub: 'صغير', price: 30 },
    { name: 'هاينز', sub: 'كبير', price: 50 },
    { name: 'مايونيز', sub: 'صغير', price: 30 },
    { name: 'مايونيز', sub: 'كبير', price: 55 },
    { name: 'صوص برجر هاينز', sub: '', price: 60 },
    { name: 'كاتشب جود', sub: 'كبير', price: 50 },
    { name: 'مايونيز جود', sub: 'كبير', price: 65 },
    { name: 'باربكيو هاينز', sub: '', price: 30 },
    { name: 'امتنان', sub: 'نص', price: 135 },
    { name: 'امتنان', sub: 'ربع', price: 75 },
    { name: 'عسل وزاره', sub: 'كيلو', price: 55 },
    { name: 'تونه مفتت', sub: '140 جرام', price: 35 },
    { name: 'صن شاين قطع', sub: '', price: 68 },
    { name: 'صن شاين مفتت', sub: '', price: 45 },
    { name: 'توليدو قطع', sub: '', price: 50 },
    { name: 'عافيه قطعه واحده', sub: '', price: 73 },
    { name: 'عرض ميرو أعشاب', sub: '', price: 60 },
    { name: 'خل هاينز', sub: '', price: 25 },
    { name: 'مكرونه لمتنا ك', sub: '', price: 32 },
    { name: 'لمتنا', sub: '400 جرام', price: 15 },
    { name: 'شيدر', sub: 'كيلو', price: 55 },
    { name: 'دقيق الكوثر', sub: '', price: 27 },
    { name: 'برطمان بسمتي طويل', sub: '', price: 100 },
    { name: 'بهنساوي 100 جرام ساده', sub: '', price: 65 },
    { name: 'بهنساوي محوج', sub: '100 جرام', price: 75 },
    { name: 'بهنساوي ساده', sub: 'ص', price: 25 },
    { name: 'بهنساوي محوج', sub: 'ص', price: 30 },
    { name: 'ابو عوف 40 جرام ساده', sub: '', price: 40 },
    { name: 'ابو عوف 40 جرام محوج', sub: '', price: 50 },
    { name: 'تلقيمه ساده', sub: '', price: 9 },
    { name: 'تلقيمه محوج', sub: '', price: 10 },
    { name: 'كاكاو كرونا', sub: '', price: 25 },
    { name: 'كافي ميكس', sub: 'كبير', price: 75 },
    { name: 'كافي ميكس', sub: 'صغير', price: 40 },
    { name: 'حليب مراعي', sub: 'لتر', price: 55 },
    { name: 'حليب جهينه', sub: 'لتر', price: 55 },
    { name: 'شاي الكابوس', sub: 'ربع', price: 75 },
    { name: 'الكابوس', sub: '100 جرام', price: 40 },
    { name: 'زيت رمانه', sub: '900 م', price: 80 },
    { name: 'زيت ظاظا', sub: '700 م', price: 65 },
    { name: 'علبه ملح النور ك', sub: '', price: 20 },
    { name: 'زيت اسيل بكر', sub: 'نص', price: 200 },
    { name: 'زيت اسيل ربع بكر', sub: '', price: 110 },
    { name: 'سيناوي', sub: 'نص', price: 85 },
    { name: 'عسل وزاره', sub: 'نص', price: 30 },
    { name: 'عسل جبلي', sub: 'كيلو', price: 60 },
    { name: 'كاتشب شيفي', sub: '340 جرام', price: 40 },
    { name: 'دقيق سنبله كامل الحبه', sub: '', price: 50 },
    { name: 'زيت صولو', sub: '900 م', price: 85 },
    { name: 'خل وادي فود', sub: 'لتر', price: 25 },
    { name: 'كيك دريم', sub: '', price: 60 },
    { name: 'صلصه قها', sub: '', price: 20 },
    { name: 'صن شاين مفتت حار', sub: '', price: 45 },
    { name: 'سفانه قطع', sub: '140 جرام', price: 50 }
  ]
};
function cloneLabelsDefaults() { return JSON.parse(JSON.stringify(LABELS_DEFAULTS)); }

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULTS));
}

function normalizePage(s) {
  if (s && s.kind === 'templates') {
    return {
      kind: 'templates',
      shop: typeof s.shop === 'string' && s.shop.trim() ? s.shop : TEMPLATES_DEFAULTS.shop,
      title: typeof s.title === 'string' && s.title.trim() ? s.title : TEMPLATES_DEFAULTS.title,
      orientation: 'portrait',
      items: [],
      /* تعديلات الصور (حذف/إضافة/ترتيب) بتتحفظ؛ الزائر القديم اللي ما عندوش
         images بيبدأ بالـ71 الأصلية من غير ما يخسر حاجة */
      images: normalizeTplImages(s.images)
    };
  }
  if (!s || !Array.isArray(s.items)) return cloneDefaults();
  const shelf = s.kind === 'shelf';
  const labels = s.kind === 'labels';
  const offers = s.kind === 'offers';
  const base = labels ? LABELS_DEFAULTS : (shelf ? SHELF_DEFAULTS : (offers ? OFFERS_DEFAULTS : DEFAULTS));
  return {
    kind: labels ? 'labels' : (shelf ? 'shelf' : (offers ? 'offers' : 'list')),
    color: typeof s.color === 'string' && s.color ? s.color : '#111111',
    shop: typeof s.shop === 'string' && s.shop.trim() ? s.shop : base.shop,
    title: typeof s.title === 'string' && s.title.trim() ? s.title : base.title,
    orientation: s.orientation === 'portrait' ? 'portrait' : ((shelf || labels) && s.orientation !== 'landscape' ? 'portrait' : 'landscape'),
    items: s.items
      .filter(it => it && typeof it.name === 'string')
      .map(it => {
        const item = {
          name: it.name,
          price: (it.price === null || it.price === '' || it.price === undefined) ? null : (Number(it.price) || 0)
        };
        const old = Number(it.oldPrice);
        if (typeof it.sub === 'string' && it.sub) item.sub = it.sub;
        if (it.oldPrice !== null && it.oldPrice !== '' && it.oldPrice !== undefined && !isNaN(old) && old > 0) item.oldPrice = old;
        return item;
      })
  };
}

function newPage() {
  return {
    kind: 'list',
    shop: DEFAULTS.shop,
    title: 'قائمة أسعار جديدة',
    orientation: 'landscape',
    items: [{ name: 'صنف مثال', price: 0 }]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { pages: [cloneDefaults(), cloneShelfDefaults(), cloneKhayrahaShelfDefaults(), cloneLabelsDefaults(), cloneOffersDefaults(), cloneTemplatesDefaults()], active: 0, shelfAdded: true, khayrahaAdded: true, labelsAdded: true, offersAdded: true, templatesAdded: true, drinksRestored: true };
    const s = JSON.parse(raw);
    /* الشكل الجديد: صفحات متعددة */
    if (s && Array.isArray(s.pages) && s.pages.length) {
      const pages = s.pages.map(normalizePage);
      /* صفحة «أسعار الأرفف» تظهر مرة واحدة للزوار القدام من غير ما تمس تعديلاتهم،
         ولو مسحوها ما ترجعش تاني */
      let shelfAdded = s.shelfAdded === true;
      if (!shelfAdded && !pages.some(pg => pg.kind === 'shelf')) {
        pages.push(cloneShelfDefaults());
        shelfAdded = true;
      }
      /* تبويب «نماذج» يظهر مرة واحدة للزوار القدام من غير ما يمس تعديلاتهم،
         ولو مسحوه ما يرجعش تاني */
      let templatesAdded = s.templatesAdded === true;
      if (!templatesAdded && !pages.some(pg => pg.kind === 'templates')) {
        pages.push(cloneTemplatesDefaults());
        templatesAdded = true;
      }
      /* صفحة «عروض» تظهر مرة واحدة للزوار القدام من غير ما تمس تعديلاتهم،
         ولو مسحوها ما ترجعش تاني */
      let offersAdded = s.offersAdded === true;
      if (!offersAdded && !pages.some(pg => pg.kind === 'offers')) {
        const tplAt = pages.findIndex(pg => pg.kind === 'templates');
        if (tplAt >= 0) pages.splice(tplAt, 0, cloneOffersDefaults());
        else pages.push(cloneOffersDefaults());
        offersAdded = true;
      }
      /* قائمة المشروبات الأصلية: لو ضاعت من جهاز زائر قديم (اتمسحت أو
         ما ظهرتش) بترجع مرة واحدة كصفحة أولى بالأصناف والأسعار الأصلية،
         من غير ما تمس تعديلاته في باقي الصفحات. ولو موجودة أصلًا أو
         رجعت قبل كده واتمسحت تاني، ما بتتكررش. */
      let drinksRestored = s.drinksRestored === true;
      let active = Math.min(Math.max(0, Number(s.active) || 0), pages.length - 1);
      if (!drinksRestored) {
        const drinkNames = DEFAULTS.items.map(it => it.name);
        const hasDrinks = pages.some(pg => pg.kind === 'list' && (
          pg.title.indexOf('مشروبات') >= 0 ||
          pg.items.filter(it => drinkNames.indexOf(it.name) >= 0).length >= 3
        ));
        if (!hasDrinks) {
          pages.unshift(cloneDefaults());
          active = Math.min(active + 1, pages.length - 1);
        }
        drinksRestored = true;
      }
      let khayrahaAdded = s.khayrahaAdded === true;
      if (!khayrahaAdded && !pages.some(pg => pg.title === 'أسعار أرفف خيرها')) {
        const shelfAt = pages.findIndex(pg => pg.kind === 'shelf');
        if (shelfAt >= 0) pages.splice(shelfAt + 1, 0, cloneKhayrahaShelfDefaults());
        else pages.push(cloneKhayrahaShelfDefaults());
        khayrahaAdded = true;
      }
      let labelsAdded = s.labelsAdded === true;
      if (!labelsAdded && !pages.some(pg => pg.title === 'سوبر توفير ألوان')) {
        const at = pages.findIndex(pg => pg.title === 'أسعار أرفف خيرها');
        if (at >= 0) pages.splice(at + 1, 0, cloneLabelsDefaults()); else pages.push(cloneLabelsDefaults());
        labelsAdded = true;
      }
      pages.forEach(pg => { if (pg.title === 'أسعار أرفف خيرها') { pg.kind = 'labels'; if (!pg.color) pg.color = 'color'; } });
      return { pages, active, shelfAdded, khayrahaAdded, labelsAdded, offersAdded, templatesAdded, drinksRestored };
    }
    /* الشكل القديم: قائمة واحدة — تتحول تلقائيًا لصفحة أولى من غير ما تضيع */
    if (s && Array.isArray(s.items)) {
      return { pages: [normalizePage(s), cloneShelfDefaults(), cloneKhayrahaShelfDefaults(), cloneLabelsDefaults(), cloneOffersDefaults(), cloneTemplatesDefaults()], active: 0, shelfAdded: true, khayrahaAdded: true, labelsAdded: true, offersAdded: true, templatesAdded: true, drinksRestored: true };
    }
    return { pages: [cloneDefaults(), cloneShelfDefaults(), cloneKhayrahaShelfDefaults(), cloneLabelsDefaults(), cloneOffersDefaults(), cloneTemplatesDefaults()], active: 0, shelfAdded: true, khayrahaAdded: true, labelsAdded: true, offersAdded: true, templatesAdded: true, drinksRestored: true };
  } catch (e) {
    return { pages: [cloneDefaults(), cloneShelfDefaults(), cloneKhayrahaShelfDefaults(), cloneLabelsDefaults(), cloneOffersDefaults(), cloneTemplatesDefaults()], active: 0, shelfAdded: true, khayrahaAdded: true, labelsAdded: true, offersAdded: true, templatesAdded: true, drinksRestored: true };
  }
}

let state = loadState();
function page() { return state.pages[state.active]; }

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; }
  catch (e) { return false; }
}

const posterEl = document.getElementById('poster');
const tablesEl = document.getElementById('tables');
const shopEl = document.getElementById('shop-name');
const titleEl = document.getElementById('list-title');
const logoEl = document.getElementById('logo');
const btnLandscape = document.getElementById('btn-landscape');
const btnPortrait = document.getElementById('btn-portrait');

function formatPrice(p) {
  if (p === null || p === undefined || p === '') return '.....';
  const n = Number(p) || 0;
  return Number.isInteger(n) ? String(n) : String(n).replace(/\.?0+$/, '');
}

/* ===== تفاعلات خفيفة: عدّ أرقام، تنبيه، سحب للترتيب ===== */
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let animateNextRender = false;

/* عدّ الرقم من قيمة لقيمة بمنحنى خروج ناعم (فكرة NumberFlow، من غير مكتبة) */
function animateNumber(el, from, to) {
  if (!el || reducedMotion || from === null || to === null || from === to) {
    if (el) el.textContent = formatPrice(to);
    return;
  }
  const t0 = performance.now(), dur = 450;
  function tick(t) {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3); /* easeOutCubic قريب من --ease-out */
    el.textContent = formatPrice(Math.round((from + (to - from) * eased) * 100) / 100);
    if (k < 1) requestAnimationFrame(tick); else el.textContent = formatPrice(to);
  }
  requestAnimationFrame(tick);
}

let toastEl = null, toastTimer = null;
function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast no-print';
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

/* سحب بمقبض ⋮⋮ بس، عشان التعديل باللمس والتمرير ما يتكسروش (فكرة dnd kit) */
function attachDrag(handle, sourceEl, index, list) {
  handle.addEventListener('pointerdown', e => {
    e.preventDefault();
    const items = list || page().items;
    let targetIndex = null, targetEl = null;
    sourceEl.classList.add('dragging');
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}
    function move(ev) {
      const under = document.elementFromPoint(ev.clientX, ev.clientY);
      const cand = under && under.closest ? under.closest('[data-drag-index]') : null;
      if (targetEl && targetEl !== cand) targetEl.classList.remove('drop-target');
      targetEl = (cand && cand !== sourceEl) ? cand : null;
      targetIndex = targetEl ? Number(targetEl.getAttribute('data-drag-index')) : null;
      if (targetEl) targetEl.classList.add('drop-target');
    }
    function up() {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
      handle.removeEventListener('pointercancel', up);
      sourceEl.classList.remove('dragging');
      if (targetEl) targetEl.classList.remove('drop-target');
      if (targetIndex !== null && targetIndex !== index && targetIndex >= 0 && targetIndex < items.length) {
        const moved = items.splice(index, 1)[0];
        items.splice(targetIndex, 0, moved);
        saveState();
        render();
        toast(list ? 'اتغيّر ترتيب الصور ✓' : 'اتغيّر ترتيب الأصناف ✓');
      }
    }
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
    handle.addEventListener('pointercancel', up);
  });
  /* ترتيب بالكيبورد: أسهم فوق/تحت والمقبض مركز عليه */
  handle.addEventListener('keydown', e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const items = list || page().items;
    const to = index + (e.key === 'ArrowUp' ? -1 : 1);
    if (to < 0 || to >= items.length) return;
    const moved = items.splice(index, 1)[0];
    items.splice(to, 0, moved);
    saveState();
    render();
    const grip = document.querySelector('[data-drag-index="' + to + '"] .grip');
    if (grip) grip.focus();
  });
}

function makeGrip(sourceEl, index, name, list) {
  const grip = document.createElement('button');
  grip.type = 'button';
  grip.className = 'grip no-print';
  grip.textContent = '⋮⋮';
  grip.title = list ? 'اسحب لترتيب الصورة' : 'اسحب لترتيب الصنف';
  grip.setAttribute('aria-label', 'ترتيب ' + name + ' — اسحب أو استخدم الأسهم');
  attachDrag(grip, sourceEl, index, list);
  return grip;
}

/* تقسيم الأصناف على جدولين في العرض: الأول على اليمين */
function splitItems(items) {
  if (items.length <= 1) return [items, []];
  const first = Math.floor(items.length / 2);
  return [items.slice(0, first), items.slice(first)];
}

function buildTable(rows, startIndex) {
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  thead.innerHTML = '<tr><th>الصنف</th><th>السعر</th></tr>';
  table.appendChild(thead);
  const tbody = document.createElement('tbody');

  if (rows.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td class="empty" colspan="2">لا توجد أصناف</td>';
    tbody.appendChild(tr);
  }

  rows.forEach((item, i) => {
    const index = startIndex + i;
    const tr = document.createElement('tr');
    tr.setAttribute('data-drag-index', index);
    if (animateNextRender) { tr.className = 'row-in'; tr.style.setProperty('--i', Math.min(index, 14)); }

    const tdName = document.createElement('td');
    tdName.className = 'name';
    const nameSpan = document.createElement('span');
    nameSpan.contentEditable = 'true';
    nameSpan.spellcheck = false;
    nameSpan.title = 'دوس للتعديل';
    nameSpan.textContent = item.name;
    nameSpan.addEventListener('blur', () => {
      const v = nameSpan.textContent.trim();
      if (v) { page().items[index].name = v; } else { nameSpan.textContent = page().items[index].name; }
      saveState();
    });
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'del no-print';
    del.textContent = '×';
    del.title = 'مسح الصنف';
    del.setAttribute('aria-label', 'مسح ' + item.name);
    del.addEventListener('click', () => {
      if (confirm('مسح صنف «' + page().items[index].name + '»؟')) {
        page().items.splice(index, 1);
        saveState();
        render();
        toast('اتمسح الصنف');
      }
    });
    tdName.appendChild(nameSpan);
    tdName.appendChild(del);
    tdName.appendChild(makeGrip(tr, index, item.name));

    const tdPrice = document.createElement('td');
    tdPrice.className = 'price';
    const priceSpan = document.createElement('span');
    priceSpan.contentEditable = 'true';
    priceSpan.spellcheck = false;
    priceSpan.title = 'دوس للتعديل';
    priceSpan.setAttribute('inputmode', 'decimal');
    priceSpan.textContent = formatPrice(item.price);
    priceSpan.addEventListener('blur', () => {
      if (!priceSpan.textContent.replace(/[^\d.]/g, '')) {
        page().items[index].price = null;
        priceSpan.textContent = formatPrice(null);
        saveState();
        return;
      }
      const v = parseFloat(priceSpan.textContent.replace(/[^\d.]/g, ''));
      if (!isNaN(v) && v >= 0) {
        const oldPrice = page().items[index].price;
        page().items[index].price = v;
        animateNumber(priceSpan, oldPrice, v);
      } else {
        priceSpan.textContent = formatPrice(page().items[index].price);
      }
      saveState();
    });
    tdPrice.appendChild(priceSpan);
    tdPrice.appendChild(document.createTextNode(' ج.م'));
    if (item.oldPrice) {
      /* السعر قبل الخصم: «بدل» وبعده الرقم مشطوب، والدوس عليه يعدّله ومسحه يشيله */
      tdPrice.appendChild(document.createTextNode(' بدل '));
      const oldSpan = document.createElement('span');
      oldSpan.className = 'old-price';
      oldSpan.contentEditable = 'true';
      oldSpan.spellcheck = false;
      oldSpan.title = 'السعر قبل الخصم — دوس للتعديل، وامسحه عشان يتشال';
      oldSpan.setAttribute('inputmode', 'decimal');
      oldSpan.textContent = formatPrice(item.oldPrice);
      oldSpan.addEventListener('blur', () => {
        const v = parseFloat(oldSpan.textContent.replace(/[^\d.]/g, ''));
        if (!isNaN(v) && v > 0) page().items[index].oldPrice = v;
        else delete page().items[index].oldPrice;
        saveState();
        render();
      });
      tdPrice.appendChild(oldSpan);
    } else if (page().kind === 'offers') {
      const addOld = document.createElement('button');
      addOld.type = 'button';
      addOld.className = 'add-old no-print';
      addOld.textContent = '+ بدل';
      addOld.title = 'إضافة سعر قبل الخصم';
      addOld.setAttribute('aria-label', 'إضافة سعر قبل الخصم لـ' + item.name);
      addOld.addEventListener('click', () => {
        const v = parseFloat((prompt('السعر قبل الخصم لـ«' + page().items[index].name + '»؟') || '').replace(/[^\d.]/g, ''));
        if (!isNaN(v) && v > 0) {
          page().items[index].oldPrice = v;
          saveState();
          render();
        }
      });
      tdPrice.appendChild(addOld);
    }

    tr.appendChild(tdName);
    tr.appendChild(tdPrice);
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  return table;
}



/* شريط خيارات الألوان فوق البرنامج لتبويب اللافتات */
const LABEL_COLORS = ['#111111','#c81e1e','#14823c','#145ac8','#f08200','#8228b4','#b48212'];
let colorBarEl = null;
function renderColorBar() {
  if (!colorBarEl) {
    colorBarEl = document.createElement('div');
    colorBarEl.className = 'color-bar no-print';
    tablesEl.parentNode.insertBefore(colorBarEl, tablesEl);
  }
  colorBarEl.innerHTML = '';
  if (page().kind !== 'labels') { colorBarEl.style.display = 'none'; return; }
  colorBarEl.style.display = 'flex';
  const lab = document.createElement('span'); lab.textContent = 'أيقونة سوبر توفير:'; colorBarEl.appendChild(lab);
  const col = document.createElement('button'); col.type = 'button'; col.className = 'bw-btn';
  col.textContent = 'ملونة';
  if (page().color !== 'bw') col.classList.add('active');
  col.addEventListener('click', () => { page().color = 'color'; saveState(); render(); });
  colorBarEl.appendChild(col);
  const bw = document.createElement('button'); bw.type = 'button'; bw.className = 'bw-btn';
  bw.textContent = 'أبيض وأسود';
  if (page().color === 'bw') bw.classList.add('active');
  bw.addEventListener('click', () => { page().color = 'bw'; saveState(); render(); });
  colorBarEl.appendChild(bw);
}

/* لافتة رف بنفس شكل ملف «لافتات أرفف 2026»: لوجو، سعر كبير، اسم ووصف، وكلها قابلة للتعديل */
function buildLabelCard(item, index) {
  const bw = page().color === 'bw';
  const color = '#111111'; /* الرقم والصنف أبيض وأسود دايمًا، الملون اللوجو بس */
  const card = document.createElement('div');
  card.className = 'label-card' + (bw ? ' bw' : '');
  card.style.setProperty('--lc', color);
  card.setAttribute('data-drag-index', index);
  const top = document.createElement('div'); top.className = 'label-top';
  const logo = document.createElement('img'); logo.className = 'label-logo'; logo.alt = 'سوبر توفير';
  const mainLogo = document.getElementById('logo'); if (mainLogo) logo.src = mainLogo.src;
  const priceWrap = document.createElement('div'); priceWrap.className = 'label-price';
  const priceSpan = document.createElement('span'); priceSpan.contentEditable = 'true'; priceSpan.spellcheck = false;
  priceSpan.title = 'دوس للتعديل'; priceSpan.setAttribute('inputmode', 'decimal');
  priceSpan.textContent = formatPrice(item.price);
  priceSpan.addEventListener('blur', () => {
    const v = parseFloat(priceSpan.textContent.replace(/[^\d.]/g, ''));
    if (!isNaN(v) && v >= 0) page().items[index].price = v;
    priceSpan.textContent = formatPrice(page().items[index].price); saveState();
  });
  const cents = document.createElement('sup'); cents.textContent = '.00';
  const cur = document.createElement('span'); cur.className = 'label-cur'; cur.textContent = 'ج.م';
  priceWrap.appendChild(cur); priceWrap.appendChild(priceSpan); priceWrap.appendChild(cents);
  top.appendChild(logo); top.appendChild(priceWrap);
  const nameSpan = document.createElement('div'); nameSpan.className = 'label-name';
  nameSpan.contentEditable = 'true'; nameSpan.spellcheck = false; nameSpan.title = 'دوس للتعديل';
  nameSpan.textContent = item.name;
  nameSpan.addEventListener('blur', () => {
    const v = nameSpan.textContent.trim();
    if (v) page().items[index].name = v; else nameSpan.textContent = page().items[index].name;
    saveState();
  });
  const subSpan = document.createElement('div'); subSpan.className = 'label-sub';
  subSpan.contentEditable = 'true'; subSpan.spellcheck = false; subSpan.title = 'دوس للتعديل';
  subSpan.textContent = item.sub || '';
  subSpan.addEventListener('blur', () => { page().items[index].sub = subSpan.textContent.trim(); saveState(); });
  const del = document.createElement('button'); del.type = 'button'; del.className = 'del no-print';
  del.textContent = '×'; del.title = 'مسح اللافتة';
  del.addEventListener('click', () => {
    if (confirm('مسح لافتة «' + page().items[index].name + '»؟')) {
      page().items.splice(index, 1); saveState(); render(); toast('اتمسحت اللافتة');
    }
  });
  card.appendChild(top); card.appendChild(nameSpan); card.appendChild(subSpan);
  card.appendChild(del); card.appendChild(makeGrip(card, index, item.name));
  return card;
}

/* شبكة استيكرات أسعار الأرفف: 4 كروت في الصف، خط سميك */
function buildShelfCard(item, index) {
  const card = document.createElement('div');
  card.className = 'shelf-card';
  card.setAttribute('data-drag-index', index);
  if (animateNextRender) { card.classList.add('row-in'); card.style.setProperty('--i', Math.min(index, 14)); }

  const nameSpan = document.createElement('span');
  nameSpan.className = 'shelf-name';
  nameSpan.contentEditable = 'true';
  nameSpan.spellcheck = false;
  nameSpan.title = 'دوس للتعديل';
  nameSpan.textContent = item.name;
  nameSpan.addEventListener('blur', () => {
    const v = nameSpan.textContent.trim();
    if (v) { page().items[index].name = v; } else { nameSpan.textContent = page().items[index].name; }
    saveState();
  });

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'del no-print';
  del.textContent = '×';
  del.title = 'مسح الكارت';
  del.setAttribute('aria-label', 'مسح ' + item.name);
  del.addEventListener('click', () => {
    if (confirm('مسح كارت «' + page().items[index].name + '»؟')) {
      page().items.splice(index, 1);
      saveState();
      render();
      toast('اتمسح الكارت');
    }
  });

  const priceDiv = document.createElement('div');
  priceDiv.className = 'shelf-price';
  const priceSpan = document.createElement('span');
  priceSpan.contentEditable = 'true';
  priceSpan.spellcheck = false;
  priceSpan.title = 'دوس للتعديل';
  priceSpan.setAttribute('inputmode', 'decimal');
  priceSpan.textContent = formatPrice(item.price);
  priceSpan.addEventListener('blur', () => {
    if (!priceSpan.textContent.replace(/[^\d.]/g, '')) {
      page().items[index].price = null;
      priceSpan.textContent = formatPrice(null);
      saveState();
      return;
    }
    const v = parseFloat(priceSpan.textContent.replace(/[^\d.]/g, ''));
    if (!isNaN(v) && v >= 0) {
      const oldPrice = page().items[index].price;
      page().items[index].price = v;
      animateNumber(priceSpan, oldPrice, v);
    } else {
      priceSpan.textContent = formatPrice(page().items[index].price);
    }
    saveState();
  });
  priceDiv.appendChild(priceSpan);
  priceDiv.appendChild(document.createTextNode(' ج.م'));

  card.appendChild(nameSpan);
  card.appendChild(del);
  card.appendChild(makeGrip(card, index, item.name));
  card.appendChild(priceDiv);
  return card;
}


/* ===== تبويب «نماذج»: معرض صور عروض بالأبيض والأسود قابل للتعديل =====
   كل صورة ليها أزرار باينة: تنزيل، طباعة، حذف، تقديم/تأخير، ومقبض سحب
   للترتيب. وفوق المعرض زر «إضافة صورة من الجهاز» وزر إرجاع الأصلية.
   التعديلات بتتحفظ في localStorage على جهاز الزائر بس. */
let tplThumbsPromise = null;
const tplFullCache = {};
const tplFullWaiters = {};
window.__tplFull = function (n, dataUri) {
  tplFullCache[n] = dataUri;
  (tplFullWaiters[n] || []).forEach(fn => fn(dataUri));
  delete tplFullWaiters[n];
};
function tplPad(n) { return (n < 10 ? '0' : '') + n; }
function loadTplThumbs() {
  if (window.__tplThumbs) return Promise.resolve(window.__tplThumbs);
  if (!tplThumbsPromise) {
    tplThumbsPromise = new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      sc.src = 'templates/thumbs.js';
      sc.onload = () => resolve(window.__tplThumbs || []);
      sc.onerror = () => { tplThumbsPromise = null; reject(new Error('thumbs')); };
      document.head.appendChild(sc);
    });
  }
  return tplThumbsPromise;
}
function loadTplFull(n) {
  if (tplFullCache[n]) return Promise.resolve(tplFullCache[n]);
  return new Promise((resolve, reject) => {
    (tplFullWaiters[n] = tplFullWaiters[n] || []).push(resolve);
    const sc = document.createElement('script');
    sc.src = 'templates/' + tplPad(n) + '.js';
    sc.onerror = () => reject(new Error('tpl ' + n));
    document.head.appendChild(sc);
  });
}
/* الصورة الكاملة لأي عنصر: أصلية بتتحمّل من ملفها، ومضافة جاهزة عندنا */
function tplFullUri(entry) {
  return entry.src ? Promise.resolve(entry.src) : loadTplFull(entry.n);
}
/* رسم تعديل السعر مدمج في أصل الصورة: منطقة السعر القديم بتتمسح
   بلون الخلفية اللي حواليها (عينة من حوالين المنطقة، بتدرّج من فوق
   لتحت وتليين للحواف عشان ما يبانش قص)، والسعر الجديد بيتكتب مكانه
   بخط عريض قريب من خط الصورة، من غير إطار ومن غير مستطيل باين.
   بيرجع dataURL للصورة المعدّلة، أو الأصلية لو مفيش تعديل. */
function sampleTplBg(ctx, W, H, x, y, w, h) {
  /* عينة من شريط حوالين منطقة السعر: اللون الأكثر تكرارًا في كل صف
     فوق المنطقة وتحتتها، عشان التغطية تاخد لون الخلفية الحقيقي */
  const pad = Math.max(4, Math.round(h * 0.3));
  const x0 = Math.max(0, Math.floor(x)), x1 = Math.min(W - 1, Math.ceil(x + w));
  function rowColor(yy) {
    yy = Math.max(0, Math.min(H - 1, Math.round(yy)));
    const data = ctx.getImageData(x0, yy, Math.max(1, x1 - x0 + 1), 1).data;
    const buckets = {};
    let best = null, bestN = -1;
    for (let i = 0; i < data.length; i += 4) {
      const key = (data[i] >> 4) + ',' + (data[i + 1] >> 4) + ',' + (data[i + 2] >> 4);
      const b = buckets[key] || (buckets[key] = { n: 0, r: 0, g: 0, b: 0 });
      b.n++; b.r += data[i]; b.g += data[i + 1]; b.b += data[i + 2];
      if (b.n > bestN) { bestN = b.n; best = b; }
    }
    return [best.r / best.n, best.g / best.n, best.b / best.n];
  }
  function bandColor(yFrom, yTo) {
    const rows = [];
    for (let yy = yFrom; yy <= yTo; yy += Math.max(1, Math.floor(pad / 3))) rows.push(rowColor(yy));
    const med = i => rows.map(r => r[i]).sort((a, b) => a - b)[Math.floor(rows.length / 2)];
    return [med(0), med(1), med(2)];
  }
  /* العينة من جوه المنطقة نفسها (اللون الغالب في تلتها اللي فوق
     وتلتها اللي تحت) عشان ناخد لون الخلفية اللي ورا الرقم القديم
     بالظبط، مش لون اللي بره الإطار */
  return {
    top: bandColor(y + 2, y + Math.max(3, h * 0.3)),
    bottom: bandColor(y + Math.min(h - 3, h * 0.7), y + h - 2)
  };
}
function drawTplPriceEdit(img, edit) {
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(img, 0, 0, W, H);
  if (edit && edit.text) {
    const x = edit.x * W, y = edit.y * H, w = edit.w * W, h = edit.h * H;
    const bg = sampleTplBg(ctx, W, H, x, y, w, h);
    /* لو الإطار نزل بره شريط السعر ولقط لون غامق من تحت، ما نخليش
       التدرّج يقلب أسود ويضيّع الكلام: بنقرّب الطرفين من بعض */
    const lumOf = a => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) / 255;
    if (Math.abs(lumOf(bg.top) - lumOf(bg.bottom)) > 0.35) {
      const light = lumOf(bg.top) > lumOf(bg.bottom) ? bg.top : bg.bottom;
      const dark = light.map(v => v * 0.82);
      if (lumOf(bg.top) > lumOf(bg.bottom)) bg.bottom = dark; else bg.top = dark;
    }
    const rgb = a => 'rgb(' + a.map(v => Math.round(v)).join(',') + ')';
    /* مسح السعر القديم بلون الخلفية: رقعة بتدرّج فوق لتحت وحوافها
       بتذوب في الصورة من كل الجهات عشان ما يبانش قص ولا مستطيل */
    const feather = Math.max(5, Math.min(18, h * 0.12));
    const patch = document.createElement('canvas');
    patch.width = Math.ceil(w + feather * 2);
    patch.height = Math.ceil(h + feather * 2);
    const pctx = patch.getContext('2d');
    const grad = pctx.createLinearGradient(0, feather, 0, feather + h);
    grad.addColorStop(0, rgb(bg.top));
    grad.addColorStop(1, rgb(bg.bottom));
    pctx.fillStyle = grad;
    pctx.fillRect(0, 0, patch.width, patch.height);
    pctx.globalCompositeOperation = 'destination-in';
    const fade = (x0, y0, x1, y1) => {
      const g = pctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,1)');
      pctx.fillStyle = g;
      pctx.fillRect(0, 0, patch.width, patch.height);
    };
    fade(0, 0, feather, 0);
    fade(patch.width, 0, patch.width - feather, 0);
    fade(0, 0, 0, feather);
    fade(0, patch.height, 0, patch.height - feather);
    ctx.drawImage(patch, x - feather, y - feather);
    /* السعر الجديد بخط عريض، ولونه تلقائيًا عكس الخلفية لو ما اختارش */
    const mid = bg.top.map((v, i) => (v + bg.bottom[i]) / 2);
    const lum = (0.299 * mid[0] + 0.587 * mid[1] + 0.114 * mid[2]) / 255;
    const fg = edit.color || (lum > 0.5 ? '#111111' : '#ffffff');
    let size = h * 0.78;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fg;
    const setFont = s2 => { ctx.font = '900 ' + s2 + 'px Tahoma, Arial, sans-serif'; };
    setFont(size);
    const tw = ctx.measureText(edit.text).width;
    if (tw > w * 0.96) { size = size * (w * 0.96 / tw); setFont(size); }
    /* حد خفيف بنفس اللون يزوّد تخانة الخط زي خطوط صور العروض */
    ctx.strokeStyle = fg;
    ctx.lineWidth = Math.max(1, size * 0.035);
    ctx.lineJoin = 'round';
    const tx = x + w / 2, ty = y + h / 2 + size * 0.04;
    ctx.strokeText(edit.text, tx, ty);
    ctx.fillText(edit.text, tx, ty);
  }
  return c.toDataURL('image/jpeg', 0.92);
}
function loadImageUri(uri) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = uri;
  });
}
/* الصورة النهائية اللي الزائر بيشوفها وينزّلها ويطبعها (بالتعديل لو موجود) */
async function tplFinalUri(entry) {
  const uri = await tplFullUri(entry);
  if (!entry.edit) return uri;
  const img = await loadImageUri(uri);
  return drawTplPriceEdit(img, entry.edit);
}
async function downloadTemplate(entry, btn, pos) {
  const label = btn ? btn.querySelector('.btn-label') : null;
  const old = label ? label.textContent : '';
  if (label) label.textContent = 'بيجهّز…';
  try {
    const dataUri = await tplFinalUri(entry);
    const blob = await (await fetch(dataUri)).blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'نموذج-سوبر-توفير-' + (entry.n ? tplPad(entry.n) : (pos + 1)) + '.jpg';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('نزلت الصورة ✓');
  } catch (e) {
    alert('حصلت مشكلة في تنزيل الصورة، جرّب تاني');
  }
  if (label) label.textContent = old;
}
async function printTemplate(entry) {
  try {
    const dataUri = await tplFinalUri(entry);
    const box = document.getElementById('print-template');
    const img = box.querySelector('img');
    await new Promise(resolve => { img.onload = resolve; img.onerror = resolve; img.src = dataUri; });
    document.body.classList.add('printing-template');
    const done = () => document.body.classList.remove('printing-template');
    window.addEventListener('afterprint', done, { once: true });
    setTimeout(done, 60000);
    window.print();
  } catch (e) {
    alert('حصلت مشكلة في تجهيز الطباعة، جرّب تاني');
  }
}
/* العرض الكبير بيتنقل بترتيب الصور الحالي بعد التعديل */
let tplLightboxIndex = null;
function openTemplateLightbox(index) {
  const images = page().images || [];
  if (!images.length) return;
  tplLightboxIndex = ((index % images.length) + images.length) % images.length;
  const entry = images[tplLightboxIndex];
  const box = document.getElementById('tpl-lightbox');
  const img = box.querySelector('img');
  img.src = entry.thumb || (window.__tplThumbs || [])[entry.n - 1] || entry.src || '';
  box.querySelector('.tpl-lb-count').textContent =
    'صورة ' + (tplLightboxIndex + 1) + ' من ' + images.length;
  box.classList.add('show');
  document.body.classList.add('tpl-lb-open');
  const at = tplLightboxIndex;
  tplFinalUri(entry).then(uri => { if (tplLightboxIndex === at) img.src = uri; }).catch(() => {});
}
function closeTemplateLightbox() {
  tplLightboxIndex = null;
  document.getElementById('tpl-lightbox').classList.remove('show');
  document.body.classList.remove('tpl-lb-open');
}
function moveTemplate(index, delta) {
  const images = page().images;
  const to = index + delta;
  if (to < 0 || to >= images.length) return;
  const moved = images.splice(index, 1)[0];
  images.splice(to, 0, moved);
  saveState();
  render();
  const card = document.querySelector('[data-drag-index="' + to + '"]');
  if (card) card.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
  toast('اتغيّر ترتيب الصور ✓');
}
function buildTemplateCard(entry, index, thumbUri) {
  const total = page().images.length;
  const card = document.createElement('figure');
  card.className = 'tpl-card';
  card.setAttribute('data-drag-index', index);
  const imgBtn = document.createElement('button');
  imgBtn.type = 'button';
  imgBtn.className = 'tpl-img-btn';
  imgBtn.setAttribute('aria-label', 'عرض الصورة ' + (index + 1) + ' بحجم كبير');
  const img = document.createElement('img');
  img.src = thumbUri;
  img.alt = 'نموذج عرض ' + (index + 1);
  img.loading = 'lazy';
  img.decoding = 'async';
  imgBtn.appendChild(img);
  /* لو السعر معدّل، المصغّرة بتعرض الصورة بالسعر الجديد مدمج فيها */
  if (entry.edit) {
    tplFinalUri(entry).then(uri => { img.src = uri; }).catch(() => {});
  }
  imgBtn.addEventListener('click', () => openTemplateLightbox(index));
  card.appendChild(imgBtn);
  card.appendChild(makeGrip(card, index, 'الصورة ' + (index + 1), page().images));

  const actions = document.createElement('figcaption');
  actions.className = 'tpl-actions no-print';
  const ed = document.createElement('button');
  ed.type = 'button';
  ed.className = 'primary tpl-edit-price';
  ed.innerHTML = '<span class="btn-label">تعديل السعر</span>';
  ed.setAttribute('aria-label', 'تعديل سعر الصورة ' + (index + 1));
  ed.addEventListener('click', () => openPriceEditor(index));
  const dl = document.createElement('button');
  dl.type = 'button';
  dl.className = 'primary';
  dl.innerHTML = '<span class="btn-label">تنزيل</span>';
  dl.setAttribute('aria-label', 'تنزيل الصورة ' + (index + 1));
  dl.addEventListener('click', () => downloadTemplate(entry, dl, index));
  const pr = document.createElement('button');
  pr.type = 'button';
  pr.innerHTML = '<span class="btn-label">طباعة</span>';
  pr.setAttribute('aria-label', 'طباعة الصورة ' + (index + 1));
  pr.addEventListener('click', () => printTemplate(entry));
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'tpl-del';
  del.innerHTML = '<span class="btn-label">حذف</span>';
  del.setAttribute('aria-label', 'حذف الصورة ' + (index + 1));
  del.addEventListener('click', () => {
    if (!confirm('حذف الصورة دي من النماذج؟')) return;
    page().images.splice(index, 1);
    saveState();
    render();
    toast('اتحذفت الصورة');
  });
  actions.appendChild(ed);
  actions.appendChild(dl);
  actions.appendChild(pr);
  actions.appendChild(del);
  card.appendChild(actions);

  const order = document.createElement('div');
  order.className = 'tpl-order no-print';
  const fwd = document.createElement('button');
  fwd.type = 'button';
  fwd.textContent = 'تقديم';
  fwd.disabled = index === 0;
  fwd.setAttribute('aria-label', 'تقديم الصورة ' + (index + 1));
  fwd.addEventListener('click', () => moveTemplate(index, -1));
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = 'تأخير';
  back.disabled = index === total - 1;
  back.setAttribute('aria-label', 'تأخير الصورة ' + (index + 1));
  back.addEventListener('click', () => moveTemplate(index, 1));
  order.appendChild(fwd);
  order.appendChild(back);
  card.appendChild(order);
  return card;
}
/* إضافة صورة من الجهاز: تتحول أبيض وأسود وتتضغط عشان تتخزن على الجهاز */
function fileToTplEntry(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        function render(maxDim, quality) {
          const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const ctx = c.getContext('2d');
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h);
          const px = data.data;
          for (let i = 0; i < px.length; i += 4) {
            const g = Math.round(0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]);
            px[i] = px[i + 1] = px[i + 2] = g;
          }
          ctx.putImageData(data, 0, 0);
          return c.toDataURL('image/jpeg', quality);
        }
        resolve({ src: render(1200, 0.82), thumb: render(360, 0.7) });
      } catch (e) { reject(e); }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('img')); };
    img.src = url;
  });
}
async function addTemplateFiles(fileList) {
  const files = Array.from(fileList || []).filter(f => f.type.indexOf('image/') === 0);
  if (!files.length) return;
  let added = 0;
  for (const file of files) {
    try {
      const entry = await fileToTplEntry(file);
      page().images.push(entry);
      if (!saveState()) {
        page().images.pop();
        saveState();
        alert('مساحة الحفظ على الجهاز خلصت، امسح صور مضافة قبل كده وجرّب تاني');
        break;
      }
      added++;
    } catch (e) { /* صورة بايظة تتخطى */ }
  }
  if (added) {
    render();
    const first = document.querySelector('[data-drag-index="' + (page().images.length - added) + '"]');
    if (first) first.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
    toast(added === 1 ? 'اتضافت الصورة ✓' : 'اتضاف ' + added + ' صور ✓');
  } else {
    alert('ما قدرناش نقرا الصورة دي، جرّب صورة تانية');
  }
}
function buildTemplateControls() {
  const bar = document.createElement('div');
  bar.className = 'tpl-controls no-print';
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'primary';
  add.innerHTML = '<span class="btn-label">+ إضافة صورة من الجهاز</span>';
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.multiple = true;
  input.className = 'tpl-file-input';
  input.setAttribute('aria-label', 'اختيار صور لإضافتها للنماذج');
  add.addEventListener('click', () => input.click());
  input.addEventListener('change', () => { addTemplateFiles(input.files); input.value = ''; });
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.innerHTML = '<span class="btn-label">إرجاع النماذج الأصلية</span>';
  reset.addEventListener('click', () => {
    if (!confirm('إرجاع النماذج الأصلية ومسح تعديلات الصور؟')) return;
    page().images = defaultTplImages();
    saveState();
    render();
    toast('رجعت النماذج الأصلية ✓');
  });
  const hint = document.createElement('p');
  hint.className = 'tpl-hint';
  hint.textContent = 'دوس «تعديل السعر» على أي صورة عشان تغيّر السعر اللي جواها. وكل صورة تقدر تنزّلها أو تطبعها أو تحذفها أو تقدّمها وتأخّرها، واسحب ⋮⋮ لترتيبها. تعديلاتك بتتحفظ على جهازك أنت بس.';
  bar.appendChild(add);
  bar.appendChild(reset);
  bar.appendChild(input);
  bar.appendChild(hint);
  return bar;
}
/* ===== محرر تعديل السعر جوه الصورة =====
   إطار منقط للتوجيه بيتحرك بالسحب فوق السعر القديم، ويتكبّر ويتصغّر
   من الركن أو بأزرار + و−، والمعاينة بتعرض السعر الجديد مدمج في أصل
   الصورة. الحفظ بيخزن التعديل كنسب من أبعاد الصورة على جهاز الزائر،
   والتنزيل والطباعة والعرض بيستخدموا النسخة المعدّلة. */
let priceEditor = null;
function priceEditorEls() {
  return {
    box: document.getElementById('tpl-editor'),
    stage: document.querySelector('#tpl-editor .tpl-ed-stage'),
    img: document.querySelector('#tpl-editor .tpl-ed-img'),
    rect: document.querySelector('#tpl-editor .tpl-ed-rect'),
    rectText: document.querySelector('#tpl-editor .tpl-ed-rect-text'),
    input: document.getElementById('tpl-ed-price'),
    save: document.getElementById('tpl-ed-save'),
    cancel: document.getElementById('tpl-ed-cancel'),
    restore: document.getElementById('tpl-ed-restore'),
    bigger: document.getElementById('tpl-ed-bigger'),
    smaller: document.getElementById('tpl-ed-smaller'),
    color: document.getElementById('tpl-ed-color')
  };
}
let pricePreviewQueued = false;
function paintPriceEditor() {
  if (!priceEditor) return;
  const els = priceEditorEls();
  const e = priceEditor.edit;
  els.rect.style.left = (e.x * 100) + '%';
  els.rect.style.top = (e.y * 100) + '%';
  els.rect.style.width = (e.w * 100) + '%';
  els.rect.style.height = (e.h * 100) + '%';
  els.restore.style.display = priceEditor.entry.edit ? '' : 'none';
  if (els.color && e.color) els.color.value = e.color;
  /* المعاينة هي الصورة نفسها بالسعر الجديد مدمج فيها، زي ما هتطلع
     بالظبط في التنزيل. الإطار المنقط اللي باين ده للتوجيه في المحرر
     بس ومش بيطلع في الصورة. */
  if (priceEditor.origImg && !pricePreviewQueued) {
    pricePreviewQueued = true;
    requestAnimationFrame(() => {
      pricePreviewQueued = false;
      if (!priceEditor || !priceEditor.origImg) return;
      const ed = priceEditor.edit.text ? priceEditor.edit : null;
      els.img.src = drawTplPriceEdit(priceEditor.origImg, ed);
    });
  }
}
async function openPriceEditor(index) {
  const entry = (page().images || [])[index];
  if (!entry) return;
  const els = priceEditorEls();
  if (!els.box) return;
  priceEditor = {
    index,
    entry,
    origImg: null,
    edit: entry.edit
      ? Object.assign({}, entry.edit)
      : { x: 0.28, y: 0.72, w: 0.44, h: 0.11, text: '' }
  };
  els.input.value = priceEditor.edit.text;
  els.img.src = entry.thumb || (window.__tplThumbs || [])[entry.n - 1] || entry.src || '';
  els.box.classList.add('show');
  document.body.classList.add('tpl-ed-open');
  paintPriceEditor();
  try {
    const uri = await tplFullUri(entry);
    const img = await loadImageUri(uri);
    if (priceEditor && priceEditor.entry === entry) {
      priceEditor.origImg = img;
      els.img.src = uri;
      paintPriceEditor();
    }
  } catch (e) { /* المصغّرة كفاية للمعاينة */ }
}
function closePriceEditor() {
  priceEditor = null;
  const els = priceEditorEls();
  if (els.box) els.box.classList.remove('show');
  document.body.classList.remove('tpl-ed-open');
}
function clampPriceEdit() {
  const e = priceEditor.edit;
  e.w = Math.min(1, Math.max(0.08, e.w));
  e.h = Math.min(0.6, Math.max(0.035, e.h));
  e.x = Math.min(1 - e.w, Math.max(0, e.x));
  e.y = Math.min(1 - e.h, Math.max(0, e.y));
}
(function initPriceEditor() {
  const els = priceEditorEls();
  if (!els.box) return;
  els.input.addEventListener('input', () => {
    if (!priceEditor) return;
    priceEditor.edit.text = els.input.value.trim().slice(0, 24);
    paintPriceEditor();
  });
  if (els.color) els.color.addEventListener('input', () => {
    if (!priceEditor) return;
    priceEditor.edit.color = els.color.value;
    paintPriceEditor();
  });
  els.save.addEventListener('click', () => {
    if (!priceEditor) return;
    const text = els.input.value.trim().slice(0, 24);
    if (!text) {
      alert('اكتب السعر الجديد الأول');
      els.input.focus();
      return;
    }
    priceEditor.edit.text = text;
    clampPriceEdit();
    priceEditor.entry.edit = normalizeTplEdit(priceEditor.edit);
    if (!saveState()) {
      delete priceEditor.entry.edit;
      saveState();
      alert('مساحة الحفظ على الجهاز خلصت، امسح صور مضافة قبل كده وجرّب تاني');
      return;
    }
    closePriceEditor();
    render();
    toast('اتعدّل السعر ✓');
  });
  els.cancel.addEventListener('click', closePriceEditor);
  els.restore.addEventListener('click', () => {
    if (!priceEditor) return;
    if (!confirm('إرجاع الصورة الأصلية ومسح تعديل السعر؟')) return;
    delete priceEditor.entry.edit;
    saveState();
    closePriceEditor();
    render();
    toast('رجعت الصورة الأصلية ✓');
  });
  const scale = f => {
    if (!priceEditor) return;
    const e = priceEditor.edit;
    const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
    e.w *= f; e.h *= f;
    clampPriceEdit();
    e.x = cx - e.w / 2; e.y = cy - e.h / 2;
    clampPriceEdit();
    paintPriceEditor();
  };
  els.bigger.addEventListener('click', () => scale(1.18));
  els.smaller.addEventListener('click', () => scale(0.85));
  els.box.addEventListener('click', ev => { if (ev.target === els.box) closePriceEditor(); });
  document.addEventListener('keydown', ev => {
    if (priceEditor && ev.key === 'Escape') closePriceEditor();
  });
  /* السحب: من جسم المستطيل للتحريك، ومن الركن للتكبير والتصغير.
     Pointer Events بتشتغل لمس وماوس، وtouch-action:none بتمنع تمرير الصفحة. */
  let drag = null;
  const stagePoint = ev => {
    const r = els.stage.getBoundingClientRect();
    return { x: (ev.clientX - r.left) / r.width, y: (ev.clientY - r.top) / r.height };
  };
  els.rect.addEventListener('pointerdown', ev => {
    if (!priceEditor) return;
    ev.preventDefault();
    const p = stagePoint(ev);
    drag = {
      mode: ev.target.classList.contains('tpl-ed-handle') ? 'resize' : 'move',
      startX: p.x, startY: p.y,
      orig: { x: priceEditor.edit.x, y: priceEditor.edit.y, w: priceEditor.edit.w, h: priceEditor.edit.h }
    };
    els.rect.setPointerCapture(ev.pointerId);
  });
  els.rect.addEventListener('pointermove', ev => {
    if (!drag || !priceEditor) return;
    ev.preventDefault();
    const p = stagePoint(ev);
    const e = priceEditor.edit;
    if (drag.mode === 'move') {
      e.x = drag.orig.x + (p.x - drag.startX);
      e.y = drag.orig.y + (p.y - drag.startY);
    } else {
      e.w = drag.orig.w + (p.x - drag.startX);
      e.h = drag.orig.h + (p.y - drag.startY);
    }
    clampPriceEdit();
    paintPriceEditor();
  });
  const endDrag = () => { drag = null; };
  els.rect.addEventListener('pointerup', endDrag);
  els.rect.addEventListener('pointercancel', endDrag);
  /* الدوس على أي حتة في الصورة بينقل الإطار لهناك */
  els.stage.addEventListener('pointerdown', ev => {
    if (!priceEditor || ev.target !== els.img) return;
    const p = stagePoint(ev);
    priceEditor.edit.x = p.x - priceEditor.edit.w / 2;
    priceEditor.edit.y = p.y - priceEditor.edit.h / 2;
    clampPriceEdit();
    paintPriceEditor();
  });
  window.addEventListener('resize', paintPriceEditor);
})();

function renderTemplates() {
  tablesEl.appendChild(buildTemplateControls());
  const images = page().images || [];
  if (!images.length) {
    const empty = document.createElement('p');
    empty.className = 'tpl-loading';
    empty.textContent = 'لا توجد صور — ضيف صورة من الجهاز أو ارجع للنماذج الأصلية';
    tablesEl.appendChild(empty);
    return;
  }
  const needsThumbs = images.some(e => e.n && !e.thumb);
  if (!needsThumbs || window.__tplThumbs) {
    paintTemplateCards(window.__tplThumbs || []);
    return;
  }
  const loading = document.createElement('p');
  loading.className = 'tpl-loading';
  loading.textContent = 'بيحمّل النماذج…';
  tablesEl.appendChild(loading);
  loadTplThumbs().then(thumbs => {
    if (page().kind !== 'templates') return;
    loading.remove();
    paintTemplateCards(thumbs);
  }).catch(() => {
    if (page().kind !== 'templates') return;
    loading.textContent = 'ما قدرناش نحمّل النماذج، اتأكد من النت وجرّب تاني';
  });
}
function paintTemplateCards(thumbs) {
  (page().images || []).forEach((entry, index) => {
    const thumb = entry.thumb || thumbs[entry.n - 1] || entry.src;
    if (thumb) tablesEl.appendChild(buildTemplateCard(entry, index, thumb));
  });
}

const tabsEl = document.getElementById('page-tabs');

/* اسم قصير واضح للتبويب: العناوين الافتراضية الطويلة بتتختصر، وأي عنوان
   يكتبه المستخدم بيظهر زي ما هو (وبيتقص بصريًا لو طويل أوي) */
function tabLabel(pg) {
  if (pg.kind === 'shelf') return pg.title === 'أسعار أرفف خيرها' ? 'أسعار أرفف خيرها' : 'أسعار الأرفف';
  if (pg.kind === 'labels') return 'سوبر توفير ألوان';
  if (pg.kind === 'offers') return 'عروض';
  if (pg.kind === 'templates') return 'نماذج';
  if (pg.title === DEFAULTS.title) return 'المشروبات';
  if (pg.title === 'قائمة أسعار جديدة') return 'قائمة جديدة';
  return pg.title;
}

function renderTabs() {
  tabsEl.innerHTML = '';
  state.pages.forEach((pg, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'page-tab' + (i === state.active ? ' active' : '');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', i === state.active ? 'true' : 'false');
    b.textContent = tabLabel(pg);
    b.title = pg.title;
    b.setAttribute('aria-label', 'صفحة ' + (i + 1) + ': ' + pg.title);
    b.addEventListener('click', () => {
      if (state.active === i) return;
      state.active = i;
      saveState();
      render(true);
    });
    if (i === state.active) requestAnimationFrame(() => b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' }));
    tabsEl.appendChild(b);
  });
  document.getElementById('btn-delete-page').disabled = state.pages.length <= 1;
}

let lastItemCount = null;
function renderStats() {
  const bar = document.getElementById('stats-bar');
  if (!bar) return;
  const isTpl = page().kind === 'templates';
  const count = isTpl ? (page().images || []).length : page().items.length;
  bar.innerHTML = '';
  const a = document.createElement('span');
  a.textContent = isTpl ? 'عدد النماذج: ' : 'عدد الأصناف: ';
  const num = document.createElement('span');
  num.className = 'num';
  a.appendChild(num);
  const b = document.createElement('span');
  b.textContent = 'الصفحة ' + (state.active + 1) + ' من ' + state.pages.length;
  bar.appendChild(a);
  bar.appendChild(b);
  if (lastItemCount === null || lastItemCount === count) num.textContent = formatPrice(count);
  else animateNumber(num, lastItemCount, count);
  lastItemCount = count;
}

function render(animate) {
  animateNextRender = !!animate && !reducedMotion;
  renderTabs();
  renderStats();
  shopEl.textContent = page().shop;
  titleEl.textContent = page().title;
  posterEl.classList.toggle('landscape', page().orientation === 'landscape');
  posterEl.classList.toggle('portrait', page().orientation === 'portrait');
  btnLandscape.classList.toggle('active', page().orientation === 'landscape');
  btnPortrait.classList.toggle('active', page().orientation === 'portrait');
  btnLandscape.setAttribute('aria-pressed', page().orientation === 'landscape' ? 'true' : 'false');
  btnPortrait.setAttribute('aria-pressed', page().orientation === 'portrait' ? 'true' : 'false');
  document.getElementById('page-style').textContent =
    '@page { size: A4 ' + page().orientation + '; margin: 8mm; }';

  posterEl.classList.toggle('shelf', page().kind === 'shelf');
  posterEl.classList.toggle('templates', page().kind === 'templates');
  document.body.classList.toggle('on-templates', page().kind === 'templates');
  document.body.classList.toggle('on-shelf', page().kind === 'shelf');
  posterEl.classList.toggle('offers', page().kind === 'offers');
  tablesEl.innerHTML = '';
  tablesEl.classList.toggle('shelf-grid', page().kind === 'shelf');
  tablesEl.classList.toggle('labels-grid', page().kind === 'labels');
  document.body.classList.toggle('on-labels', page().kind === 'labels');
  renderColorBar();
  tablesEl.classList.toggle('templates-grid', page().kind === 'templates');
  if (page().kind === 'templates') {
    renderTemplates();
  } else if (page().kind === 'labels') {
    page().items.forEach((item, i) => tablesEl.appendChild(buildLabelCard(item, i)));
  } else if (page().kind === 'shelf') {
    if (!page().items.length) {
      const empty = document.createElement('p');
      empty.className = 'shelf-empty';
      empty.textContent = 'لا توجد كروت — ضيف كارت من تحت';
      tablesEl.appendChild(empty);
    }
    page().items.forEach((item, i) => tablesEl.appendChild(buildShelfCard(item, i)));
  } else if (page().orientation === 'landscape') {
    const [first, second] = splitItems(page().items);
    tablesEl.appendChild(buildTable(first, 0));
    tablesEl.appendChild(buildTable(second, first.length));
  } else {
    tablesEl.appendChild(buildTable(page().items, 0));
  }
  animateNextRender = false;
  if (animate && !reducedMotion) {
    posterEl.classList.remove('enter');
    void posterEl.offsetWidth; /* إعادة تشغيل الحركة */
    posterEl.classList.add('enter');
  }
}

/* منع سطر جديد جوه النصوص القابلة للتعديل */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.isContentEditable) {
    e.preventDefault();
    e.target.blur();
  }
});

shopEl.addEventListener('blur', () => {
  const v = shopEl.textContent.trim();
  if (v) page().shop = v; else shopEl.textContent = page().shop;
  saveState();
});
titleEl.addEventListener('blur', () => {
  const v = titleEl.textContent.trim();
  if (v) page().title = v; else titleEl.textContent = page().title;
  saveState();
  renderTabs();
});

btnLandscape.addEventListener('click', () => { if (page().orientation !== 'landscape') { page().orientation = 'landscape'; saveState(); render(true); } });
btnPortrait.addEventListener('click', () => { if (page().orientation !== 'portrait') { page().orientation = 'portrait'; saveState(); render(true); } });

document.getElementById('add-form').addEventListener('submit', e => {
  e.preventDefault();
  const nameInput = document.getElementById('new-name');
  const priceInput = document.getElementById('new-price');
  const oldPriceInput = document.getElementById('new-old-price');
  const name = nameInput.value.trim();
  const price = priceInput.value.trim() === '' ? null : parseFloat(priceInput.value);
  const oldPrice = (!oldPriceInput || oldPriceInput.value.trim() === '') ? null : parseFloat(oldPriceInput.value);
  if (!name || (price !== null && (isNaN(price) || price < 0)) || (oldPrice !== null && (isNaN(oldPrice) || oldPrice <= 0))) {
    alert('اكتب اسم الصنف الأول، والسعر والسعر قبل الخصم ممكن تسيبهم فاضيين');
    return;
  }
  const newItem = { name, price };
  if (oldPrice !== null) newItem.oldPrice = oldPrice;
  page().items.push(newItem);
  saveState();
  nameInput.value = '';
  priceInput.value = '';
  if (oldPriceInput) oldPriceInput.value = '';
  render();
  const added = document.querySelector('[data-drag-index="' + (page().items.length - 1) + '"]');
  if (added && !reducedMotion) {
    added.classList.add('flash-new');
    added.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  toast('اتضاف «' + name + '» ✓');
  nameInput.focus();
});

document.getElementById('btn-add-page').addEventListener('click', () => {
  state.pages.push(newPage());
  state.active = state.pages.length - 1;
  saveState();
  render(true);
  toast('اتعملت صفحة جديدة ✓');
});

document.getElementById('btn-delete-page').addEventListener('click', () => {
  if (state.pages.length <= 1) { alert('ما ينفعش تمسح آخر صفحة'); return; }
  if (!confirm('مسح الصفحة المفتوحة «' + page().title + '» بكل أصنافها؟')) return;
  state.pages.splice(state.active, 1);
  state.active = Math.min(state.active, state.pages.length - 1);
  saveState();
  render();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm('إرجاع الصفحة المفتوحة للقائمة الأصلية ومسح تعديلاتها؟')) {
    state.pages[state.active] = page().kind === 'labels' ? cloneLabelsDefaults()
      : (page().kind === 'templates' ? cloneTemplatesDefaults()
      : (page().kind === 'shelf' ? (page().title === 'أسعار أرفف خيرها' ? cloneKhayrahaShelfDefaults() : cloneShelfDefaults())
        : (page().kind === 'offers' ? cloneOffersDefaults() : cloneDefaults())));
    saveState();
    render();
  }
});

document.getElementById('btn-print').addEventListener('click', () => window.print());

/* ---------------- تنزيل الصورة (canvas) ---------------- */

function drawTable(ctx, rows, x, y, w, rowH) {
  const nameW = w * 0.62;
  const priceW = w - nameW;
  const fontPx = Math.min(46, Math.round(rowH * 0.5));
  ctx.font = 'bold ' + fontPx + 'px Tahoma, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#111';

  const allRows = [{ name: 'الصنف', price: 'السعر', head: true }].concat(
    rows.length ? rows.map(it => ({
                    name: it.name,
                    price: formatPrice(it.price) + ' ج.م' + (it.oldPrice ? ' بدل ' + formatPrice(it.oldPrice) : ''),
                    oldText: it.oldPrice ? formatPrice(it.oldPrice) : '',
                    newText: formatPrice(it.price)
                  }))
                : [{ name: 'لا توجد أصناف', price: '' }]
  );

  allRows.forEach((row, r) => {
    const ry = y + r * rowH;
    if (row.head) {
      ctx.fillStyle = '#e3e3e3';
      ctx.fillRect(x, ry, w, rowH);
    }
    ctx.strokeRect(x, ry, priceW, rowH);           /* خانة السعر على الشمال */
    ctx.strokeRect(x + priceW, ry, nameW, rowH);   /* خانة الصنف على اليمين */
    ctx.fillStyle = '#111';
    /* الخط يصغر للنص الطويل بدل ما يتمغط أفقيًا */
    let px = fontPx;
    ctx.font = 'bold ' + px + 'px Tahoma, Arial, sans-serif';
    while (px > 20 && ctx.measureText(row.name).width > nameW - 16) {
      px -= 3;
      ctx.font = 'bold ' + px + 'px Tahoma, Arial, sans-serif';
    }
    ctx.fillText(row.name, x + priceW + nameW / 2, ry + rowH / 2 + 2);
    px = fontPx;
    ctx.font = 'bold ' + px + 'px Tahoma, Arial, sans-serif';
    while (px > 20 && ctx.measureText(row.price).width > priceW - 12) {
      px -= 3;
      ctx.font = 'bold ' + px + 'px Tahoma, Arial, sans-serif';
    }
    ctx.fillText(row.price, x + priceW / 2, ry + rowH / 2 + 2);
    if (row.oldText) {
      /* شطب السعر قبل الخصم: بيظهر بعد السعر الجديد من الشمال في النص العربي */
      const totalW = ctx.measureText(row.price).width;
      const oldW = ctx.measureText(row.oldText).width;
      const newW = ctx.measureText(row.newText + ' ').width;
      const x0 = x + priceW / 2 - totalW / 2 + newW;
      ctx.lineWidth = Math.max(2, px / 12);
      ctx.beginPath();
      ctx.moveTo(x0 - 2, ry + rowH / 2 + 2);
      ctx.lineTo(x0 + oldW + 2, ry + rowH / 2 + 2);
      ctx.stroke();
    }
  });
  return allRows.length * rowH;
}


/* رسم شبكة استيكرات الأرفف في صورة التنزيل.
   مقاس الكارت بالظبط 4.5سم × 3.5سم، وعند 150dpi يعني 266×207 بكسل.
   عدد الكروت في الصف والصفوف في الصفحة بيتحسب من المقاس ده،
   ولو الأصناف أكتر من صفحة A4 بتتقسم على أكتر من صورة. */
const SHELF_CARD_W = 266;  /* 4.5 سم عند 150dpi */
const SHELF_CARD_H = 207;  /* 3.5 سم عند 150dpi */
const SHELF_GAP = 14;

function shelfLayout(w, h) {
  const cols = Math.max(1, Math.floor((w + SHELF_GAP) / (SHELF_CARD_W + SHELF_GAP)));
  const rows = Math.max(1, Math.floor((h + SHELF_GAP) / (SHELF_CARD_H + SHELF_GAP)));
  return { cols, rows, perPage: cols * rows };
}

function drawShelfGrid(ctx, items, x, y, w, h) {
  const { cols } = shelfLayout(w, h);
  const gridW = cols * SHELF_CARD_W + (cols - 1) * SHELF_GAP;
  const startX = x + (w - gridW) / 2;
  ctx.strokeStyle = '#111';
  ctx.fillStyle = '#111';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  items.forEach((item, i) => {
    const col = i % cols;
    const cx = startX + gridW - SHELF_CARD_W - col * (SHELF_CARD_W + SHELF_GAP); /* أول كارت على اليمين */
    const cy = y + Math.floor(i / cols) * (SHELF_CARD_H + SHELF_GAP);
    ctx.lineWidth = 3;
    ctx.strokeRect(cx, cy, SHELF_CARD_W, SHELF_CARD_H);
    /* الاسم فوق بخط سميك، ويصغر لو طويل */
    let px = 38;
    ctx.font = '900 ' + px + 'px Tahoma, Arial, sans-serif';
    while (px > 16 && ctx.measureText(item.name).width > SHELF_CARD_W - 18) {
      px -= 2;
      ctx.font = '900 ' + px + 'px Tahoma, Arial, sans-serif';
    }
    ctx.fillText(item.name, cx + SHELF_CARD_W / 2, cy + SHELF_CARD_H * 0.27);
    /* خط تحت الاسم */
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + 14, cy + SHELF_CARD_H * 0.45);
    ctx.lineTo(cx + SHELF_CARD_W - 14, cy + SHELF_CARD_H * 0.45);
    ctx.stroke();
    /* السعر كبير وتقيل تحته */
    const priceText = formatPrice(item.price) + ' ج.م';
    let ppx = 62;
    ctx.font = '900 ' + ppx + 'px Tahoma, Arial, sans-serif';
    while (ppx > 18 && ctx.measureText(priceText).width > SHELF_CARD_W - 14) {
      ppx -= 3;
      ctx.font = '900 ' + ppx + 'px Tahoma, Arial, sans-serif';
    }
    ctx.fillText(priceText, cx + SHELF_CARD_W / 2, cy + SHELF_CARD_H * 0.73);
  });
}



/* رسم لافتات «سوبر توفير ألوان» في صورة التصدير: صفحة قص،
   كل لافتة 4.5×3.5سم بنفس شكلها، من غير شريط علوي */
async function drawLabelsGrid(ctx, items, x, y, w, h) {
  const { cols } = shelfLayout(w, h);
  const gridW = cols * SHELF_CARD_W + (cols - 1) * SHELF_GAP;
  const startX = x + (w - gridW) / 2;
  const labelLogo = new Image(); labelLogo.src = LABEL_LOGO_SRC;
  let logoOk = false;
  try { await labelLogo.decode(); logoOk = true; } catch (e) {}
  items.forEach((item, i) => {
    const col = i % cols;
    const cx = startX + gridW - SHELF_CARD_W - col * (SHELF_CARD_W + SHELF_GAP);
    const cy = y + Math.floor(i / cols) * (SHELF_CARD_H + SHELF_GAP);
    ctx.strokeStyle = '#999'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.strokeRect(cx, cy, SHELF_CARD_W, SHELF_CARD_H); ctx.setLineDash([]);
    if (logoOk) {
      const ratio = labelLogo.naturalWidth / labelLogo.naturalHeight || 2.2;
      const lw = 142, lh = lw / ratio;
      ctx.save();
      if (page().color === 'bw') ctx.filter = 'grayscale(1)';
      ctx.drawImage(labelLogo, cx + 10, cy + 8, lw, lh);
      ctx.restore();
    }
    ctx.fillStyle = '#111'; ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.font = '900 64px Tahoma, Arial, sans-serif';
    ctx.fillStyle = '#fff'; /* أبيض ورا الرقم */
    ctx.fillRect(cx + SHELF_CARD_W / 2 + 2, cy + 12, SHELF_CARD_W / 2 - 14, 80);
    ctx.fillStyle = '#111';
    ctx.fillText(formatPrice(item.price), cx + SHELF_CARD_W / 2 + 30, cy + 52);
    ctx.font = '900 26px Tahoma, Arial, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('.00', cx + SHELF_CARD_W / 2 + 30 + ctx.measureText(formatPrice(item.price)).width / 2 + 4, cy + 30);
    ctx.font = 'bold 24px Tahoma, Arial, sans-serif';
    ctx.direction = 'rtl'; ctx.textAlign = 'right';
    /* بدون علامة ج.م */
    ctx.direction = 'ltr';
    ctx.strokeStyle = '#bbb'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx + 12, cy + 98); ctx.lineTo(cx + SHELF_CARD_W - 12, cy + 98); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.textAlign = 'center';
    let px = 34;
    ctx.font = '900 ' + px + 'px Tahoma, Arial, sans-serif';
    while (px > 16 && ctx.measureText(item.name).width > SHELF_CARD_W - 20) {
      px -= 2; ctx.font = '900 ' + px + 'px Tahoma, Arial, sans-serif';
    }
    ctx.fillText(item.name, cx + SHELF_CARD_W / 2, cy + 140);
    if (item.sub) {
      ctx.fillStyle = '#777'; ctx.font = '24px Tahoma, Arial, sans-serif';
      ctx.fillText(item.sub, cx + SHELF_CARD_W / 2, cy + 178);
    }
  });
}

/* هندسة صفحة الأرفف في الصورة: هوامش أضيق وشريط علوي أقصر
   عشان كروت 4.5×3.5سم تدخل 4 في الصف بالطول */
function shelfGeometry(landscape) {
  const W = landscape ? 1754 : 1240;
  const H = landscape ? 1240 : 1754;
  const innerX = 58;
  const innerW = W - innerX * 2;
  const headY = 58;
  const headH = landscape ? 130 : 150;
  const tablesY = headY + headH + 20;
  const availH = (H - 58) - 70 - tablesY;
  return { W, H, innerX, innerW, headY, headH, tablesY, availH };
}

async function renderPosterCanvas(shelfItems, listItems, pageLabel) {
  const landscape = page().orientation === 'landscape';
  const W = landscape ? 1754 : 1240;   /* A4 عند 150dpi */
  const H = landscape ? 1240 : 1754;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);

  const margin = 46;
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 6;
  ctx.strokeRect(margin, margin, W - margin * 2, H - margin * 2);
  ctx.lineWidth = 2;
  ctx.strokeRect(margin + 12, margin + 12, W - (margin + 12) * 2, H - (margin + 12) * 2);

  if (page().kind === 'labels') {
    await drawLabelsGrid(ctx, shelfItems || page().items, 58, 58, W - 116, H - 116);
    return canvas;
  }
  const shelf = page().kind === 'shelf';
  const geo = shelf ? shelfGeometry(landscape) : null;
  const innerX = shelf ? geo.innerX : margin + 34;
  const innerW = shelf ? geo.innerW : W - innerX * 2;

  /* الشريط الأسود */
  const headY = shelf ? geo.headY : margin + 34;
  const headH = shelf ? geo.headH : (landscape ? 205 : 225);
  ctx.fillStyle = '#000';
  ctx.fillRect(innerX, headY, innerW, headH);

  /* اللوجو على الشمال داخل الأسود، بحد أقصى 30% من العرض عشان ما يغطيش الاسم */
  let logoW = 0;
  try {
    if (!logoEl.complete) await logoEl.decode();
    const ratio = logoEl.naturalWidth / logoEl.naturalHeight || 2.2;
    let lh = headH - 56;
    let lw = lh * ratio;
    const maxLw = innerW * 0.30;
    if (lw > maxLw) { lw = maxLw; lh = lw / ratio; }
    logoW = lw;
    ctx.drawImage(logoEl, innerX + 22, headY + (headH - lh) / 2, lw, lh);
  } catch (e) { /* من غير لوجو لو ما اتحمّلش */ }

  /* اسم المحل والعنوان في المساحة اللي فاضلة جنب اللوجو،
     والخط بيصغر لو النص طويل بدل ما يتمغط */
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const textX0 = innerX + 22 + logoW + 24;
  const textX1 = innerX + innerW - 24;
  const textCx = (textX0 + textX1) / 2;
  const textMaxW = Math.max(200, textX1 - textX0);
  function fitFont(text, px) {
    ctx.font = 'bold ' + px + 'px Tahoma, Arial, sans-serif';
    while (px > 24 && ctx.measureText(text).width > textMaxW) {
      px -= 4;
      ctx.font = 'bold ' + px + 'px Tahoma, Arial, sans-serif';
    }
  }
  fitFont(page().shop, shelf ? 56 : (landscape ? 82 : 86));
  ctx.fillText(page().shop, textCx, headY + headH * 0.36);
  const titleText = page().title + (pageLabel ? ' ' + pageLabel : '');
  fitFont(titleText, shelf ? 36 : (landscape ? 46 : 48));
  ctx.fillText(titleText, textCx, headY + headH * 0.74);

  /* الجداول */
  const tablesY = shelf ? geo.tablesY : headY + headH + 38;
  const footerH = 105;
  const availH = shelf ? geo.availH : H - margin - 34 - footerH - tablesY;

  if (page().kind === 'shelf') {
    drawShelfGrid(ctx, shelfItems || page().items, innerX, tablesY, innerW, availH);
  } else if (landscape) {
    const [first, second] = splitItems(listItems || page().items);
    const gap = 36;
    const tableW = (innerW - gap) / 2;
    /* كل جدول يملأ نفس الارتفاع المتاح عشان قاع الجدولين يبقى متساوي
       ومفيش فراغ كبير تحت، حتى لو عدد الأصناف مختلف */
    drawTable(ctx, first, innerX + tableW + gap, tablesY, tableW,
      availH / (Math.max(first.length, 1) + 1));
    drawTable(ctx, second, innerX, tablesY, tableW,
      availH / (Math.max(second.length, 1) + 1));
  } else {
    const rows = listItems || page().items;
    const rowsCount = Math.max(rows.length, 1) + 1;
    const rowH = availH / rowsCount;
    drawTable(ctx, rows, innerX, tablesY, innerW, rowH);
  }

  /* صلي على محمد — ثابتة */
  ctx.fillStyle = '#111';
  ctx.font = 'bold ' + (shelf ? 40 : 48) + 'px Tahoma, Arial, sans-serif';
  ctx.textAlign = 'center';
  if (false) ctx.fillText(FOOTER_TEXT, W / 2, shelf ? H - 88 : H - margin - 72);

  return canvas;
}

let downloadCounter = 0;
function downloadCanvas(canvas, suffix) {
  return new Promise(resolve => {
    canvas.toBlob(blob => {
      if (!blob) { resolve(false); return; }
      downloadCounter += 1;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'قائمة-أسعار-سوبر-توفير-' + Date.now() + '-' + downloadCounter + (suffix || '') + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve(true);
    }, 'image/png');
  });
}
const btnDownload = document.getElementById('btn-download');
btnDownload.insertAdjacentHTML('beforeend', '<span class="dl-bar" aria-hidden="true"></span>');
const btnDownloadLabel = btnDownload.querySelector('.btn-label') || btnDownload.childNodes[0];
function setDownloadState(mode) {
  btnDownload.classList.toggle('busy', mode === 'busy');
  btnDownload.classList.toggle('done', mode === 'done');
  btnDownloadLabel.textContent = mode === 'busy' ? 'بيجهّز الصورة…' : (mode === 'done' ? 'تم التنزيل ✓' : 'تنزيل الصورة');
  if (mode === 'done') setTimeout(() => setDownloadState('idle'), 1600);
}
btnDownload.addEventListener('click', async () => {
  setDownloadState('busy');
  try {
  if (page().kind === 'shelf' || page().kind === 'labels') {
    /* الكروت بمقاسها الثابت ممكن تزيد عن صفحة A4، فتنزل صورة لكل صفحة */
    const geo = shelfGeometry(page().orientation === 'landscape');
    const { perPage } = page().kind === 'labels' ? shelfLayout(1240 - 116, 1754 - 116) : shelfLayout(geo.innerW, geo.availH);
    const totalPages = Math.max(1, Math.ceil(page().items.length / perPage));
    for (let i = 0; i < totalPages; i++) {
      const slice = page().items.slice(i * perPage, (i + 1) * perPage);
      const canvas = await renderPosterCanvas(slice);
      const ok = await downloadCanvas(canvas, totalPages > 1 ? '-صفحة-' + (i + 1) : '');
      if (!ok) { setDownloadState('idle'); alert('حصلت مشكلة في عمل الصورة، جرّب تاني'); return; }
      if (i < totalPages - 1) await new Promise(r => setTimeout(r, 600));
    }
    setDownloadState('done');
    toast(totalPages > 1 ? 'نزلت ' + totalPages + ' صور ✓' : 'نزلت الصورة ✓');
    return;
  }
  if (page().kind === 'offers') {
    /* أصناف العروض كتير، فبتتقسم على صور A4 بخط مقروء بدل صورة واحدة مضغوطة */
    const perPage = page().orientation === 'landscape' ? 28 : 24;
    const totalPages = Math.max(1, Math.ceil(page().items.length / perPage));
    for (let i = 0; i < totalPages; i++) {
      const slice = page().items.slice(i * perPage, (i + 1) * perPage);
      const canvas = await renderPosterCanvas(null, slice,
        totalPages > 1 ? '(' + (i + 1) + '/' + totalPages + ')' : '');
      const ok = await downloadCanvas(canvas, totalPages > 1 ? '-صفحة-' + (i + 1) : '');
      if (!ok) { setDownloadState('idle'); alert('حصلت مشكلة في عمل الصورة، جرّب تاني'); return; }
      if (i < totalPages - 1) await new Promise(r => setTimeout(r, 600));
    }
    setDownloadState('done');
    toast(totalPages > 1 ? 'نزلت ' + totalPages + ' صور ✓' : 'نزلت الصورة ✓');
    return;
  }
  const canvas = await renderPosterCanvas();
  const ok = await downloadCanvas(canvas, '');
  if (!ok) { setDownloadState('idle'); alert('حصلت مشكلة في عمل الصورة، جرّب تاني'); return; }
  setDownloadState('done');
  toast('نزلت الصورة ✓');
  } catch (e) {
    setDownloadState('idle');
    alert('حصلت مشكلة في عمل الصورة، جرّب تاني');
  }
});

(function () {
  const box = document.getElementById('tpl-lightbox');
  if (!box) return;
  box.querySelector('.tpl-lb-close').addEventListener('click', closeTemplateLightbox);
  box.addEventListener('click', e => { if (e.target === box) closeTemplateLightbox(); });
  box.querySelector('.tpl-lb-download').addEventListener('click', e => {
    if (tplLightboxIndex !== null) downloadTemplate(page().images[tplLightboxIndex], e.currentTarget, tplLightboxIndex);
  });
  box.querySelector('.tpl-lb-print').addEventListener('click', () => {
    if (tplLightboxIndex !== null) printTemplate(page().images[tplLightboxIndex]);
  });
  box.querySelector('.tpl-lb-prev').addEventListener('click', () => {
    if (tplLightboxIndex !== null) openTemplateLightbox(tplLightboxIndex - 1);
  });
  box.querySelector('.tpl-lb-next').addEventListener('click', () => {
    if (tplLightboxIndex !== null) openTemplateLightbox(tplLightboxIndex + 1);
  });
  document.addEventListener('keydown', e => {
    if (tplLightboxIndex === null) return;
    if (e.key === 'Escape') closeTemplateLightbox();
    if (e.key === 'ArrowLeft') openTemplateLightbox(tplLightboxIndex + 1);
    if (e.key === 'ArrowRight') openTemplateLightbox(tplLightboxIndex - 1);
  });
})();

render(true);

/* ---------------- تثبيت التطبيق (PWA) ---------------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
(function () {
  const bar = document.getElementById('install-bar');
  const btnInstall = document.getElementById('btn-install');
  const btnClose = document.getElementById('btn-install-close');
  const hint = document.getElementById('install-hint');
  const DISMISS_KEY = 'super-tawfeer-install-dismissed';
  let deferredPrompt = null;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let dismissed = false;
  try { dismissed = localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) {}
  function hide() { bar.classList.remove('show'); }
  function dismiss() {
    hide();
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) {}
  }
  btnClose.addEventListener('click', dismiss);
  if (standalone || dismissed) return;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    bar.classList.add('show');
  });
  window.addEventListener('appinstalled', dismiss);
  btnInstall.addEventListener('click', async () => {
    if (!deferredPrompt) { hide(); return; }
    deferredPrompt.prompt();
    try {
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') dismiss(); else hide();
    } catch (e) { hide(); }
    deferredPrompt = null;
  });
  if (isIOS) {
    hint.textContent = 'دوس زر المشاركة في سفاري، وبعدين «إضافة إلى الشاشة الرئيسية».';
    btnInstall.style.display = 'none';
    setTimeout(() => bar.classList.add('show'), 800);
  }
})();
