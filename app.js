'use strict';

/* قائمة أسعار سوبر توفير — نسخة مستقلة ثابتة.
   كل زائر يبدأ من القائمة الافتراضية، وتعديلاته تتحفظ في localStorage على جهازه بس. */

const STORAGE_KEY = 'super-tawfeer-prices-v1';
const FOOTER_TEXT = 'صلي على محمد';

const DEFAULTS = {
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

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULTS));
}

function normalizePage(s) {
  if (!s || !Array.isArray(s.items)) return cloneDefaults();
  return {
    shop: typeof s.shop === 'string' && s.shop.trim() ? s.shop : DEFAULTS.shop,
    title: typeof s.title === 'string' && s.title.trim() ? s.title : DEFAULTS.title,
    orientation: s.orientation === 'portrait' ? 'portrait' : 'landscape',
    items: s.items
      .filter(it => it && typeof it.name === 'string')
      .map(it => ({ name: it.name, price: Number(it.price) || 0 }))
  };
}

function newPage() {
  return {
    shop: DEFAULTS.shop,
    title: 'قائمة أسعار جديدة',
    orientation: 'landscape',
    items: [{ name: 'صنف مثال', price: 0 }]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { pages: [cloneDefaults()], active: 0 };
    const s = JSON.parse(raw);
    /* الشكل الجديد: صفحات متعددة */
    if (s && Array.isArray(s.pages) && s.pages.length) {
      const pages = s.pages.map(normalizePage);
      const active = Math.min(Math.max(0, Number(s.active) || 0), pages.length - 1);
      return { pages, active };
    }
    /* الشكل القديم: قائمة واحدة — تتحول تلقائيًا لصفحة أولى من غير ما تضيع */
    if (s && Array.isArray(s.items)) return { pages: [normalizePage(s)], active: 0 };
    return { pages: [cloneDefaults()], active: 0 };
  } catch (e) {
    return { pages: [cloneDefaults()], active: 0 };
  }
}

let state = loadState();
function page() { return state.pages[state.active]; }

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

const posterEl = document.getElementById('poster');
const tablesEl = document.getElementById('tables');
const shopEl = document.getElementById('shop-name');
const titleEl = document.getElementById('list-title');
const logoEl = document.getElementById('logo');
const btnLandscape = document.getElementById('btn-landscape');
const btnPortrait = document.getElementById('btn-portrait');

function formatPrice(p) {
  const n = Number(p) || 0;
  return Number.isInteger(n) ? String(n) : String(n).replace(/\.?0+$/, '');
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
      }
    });
    tdName.appendChild(nameSpan);
    tdName.appendChild(del);

    const tdPrice = document.createElement('td');
    tdPrice.className = 'price';
    const priceSpan = document.createElement('span');
    priceSpan.contentEditable = 'true';
    priceSpan.spellcheck = false;
    priceSpan.title = 'دوس للتعديل';
    priceSpan.setAttribute('inputmode', 'decimal');
    priceSpan.textContent = formatPrice(item.price);
    priceSpan.addEventListener('blur', () => {
      const v = parseFloat(priceSpan.textContent.replace(/[^\d.]/g, ''));
      if (!isNaN(v) && v >= 0) {
        page().items[index].price = v;
        priceSpan.textContent = formatPrice(v);
      } else {
        priceSpan.textContent = formatPrice(page().items[index].price);
      }
      saveState();
    });
    tdPrice.appendChild(priceSpan);
    tdPrice.appendChild(document.createTextNode(' ج.م'));

    tr.appendChild(tdName);
    tr.appendChild(tdPrice);
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  return table;
}

const tabsEl = document.getElementById('page-tabs');

function renderTabs() {
  tabsEl.innerHTML = '';
  state.pages.forEach((pg, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'page-tab' + (i === state.active ? ' active' : '');
    b.textContent = 'صفحة ' + (i + 1) + ': ' + pg.title;
    b.title = pg.title;
    b.addEventListener('click', () => {
      state.active = i;
      saveState();
      render();
    });
    tabsEl.appendChild(b);
  });
  document.getElementById('btn-delete-page').disabled = state.pages.length <= 1;
}

function render() {
  renderTabs();
  shopEl.textContent = page().shop;
  titleEl.textContent = page().title;
  posterEl.classList.toggle('landscape', page().orientation === 'landscape');
  posterEl.classList.toggle('portrait', page().orientation === 'portrait');
  btnLandscape.classList.toggle('active', page().orientation === 'landscape');
  btnPortrait.classList.toggle('active', page().orientation === 'portrait');
  document.getElementById('page-style').textContent =
    '@page { size: A4 ' + page().orientation + '; margin: 8mm; }';

  tablesEl.innerHTML = '';
  if (page().orientation === 'landscape') {
    const [first, second] = splitItems(page().items);
    tablesEl.appendChild(buildTable(first, 0));
    tablesEl.appendChild(buildTable(second, first.length));
  } else {
    tablesEl.appendChild(buildTable(page().items, 0));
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

btnLandscape.addEventListener('click', () => { page().orientation = 'landscape'; saveState(); render(); });
btnPortrait.addEventListener('click', () => { page().orientation = 'portrait'; saveState(); render(); });

document.getElementById('add-form').addEventListener('submit', e => {
  e.preventDefault();
  const nameInput = document.getElementById('new-name');
  const priceInput = document.getElementById('new-price');
  const name = nameInput.value.trim();
  const price = parseFloat(priceInput.value);
  if (!name || isNaN(price) || price < 0) {
    alert('اكتب اسم الصنف وسعره الأول');
    return;
  }
  page().items.push({ name, price });
  saveState();
  nameInput.value = '';
  priceInput.value = '';
  render();
  nameInput.focus();
});

document.getElementById('btn-add-page').addEventListener('click', () => {
  state.pages.push(newPage());
  state.active = state.pages.length - 1;
  saveState();
  render();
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
    state.pages[state.active] = cloneDefaults();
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
    rows.length ? rows.map(it => ({ name: it.name, price: formatPrice(it.price) + ' ج.م' }))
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
  });
  return allRows.length * rowH;
}

async function renderPosterCanvas() {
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

  const innerX = margin + 34;
  const innerW = W - innerX * 2;

  /* الشريط الأسود */
  const headY = margin + 34;
  const headH = landscape ? 205 : 225;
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
  fitFont(page().shop, landscape ? 82 : 86);
  ctx.fillText(page().shop, textCx, headY + headH * 0.36);
  fitFont(page().title, landscape ? 46 : 48);
  ctx.fillText(page().title, textCx, headY + headH * 0.74);

  /* الجداول */
  const tablesY = headY + headH + 38;
  const footerH = 105;
  const availH = H - margin - 34 - footerH - tablesY;

  if (landscape) {
    const [first, second] = splitItems(page().items);
    const gap = 36;
    const tableW = (innerW - gap) / 2;
    /* كل جدول يملأ نفس الارتفاع المتاح عشان قاع الجدولين يبقى متساوي
       ومفيش فراغ كبير تحت، حتى لو عدد الأصناف مختلف */
    drawTable(ctx, first, innerX + tableW + gap, tablesY, tableW,
      availH / (Math.max(first.length, 1) + 1));
    drawTable(ctx, second, innerX, tablesY, tableW,
      availH / (Math.max(second.length, 1) + 1));
  } else {
    const rowsCount = Math.max(page().items.length, 1) + 1;
    const rowH = availH / rowsCount;
    drawTable(ctx, page().items, innerX, tablesY, innerW, rowH);
  }

  /* صلي على محمد — ثابتة */
  ctx.fillStyle = '#111';
  ctx.font = 'bold 48px Tahoma, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(FOOTER_TEXT, W / 2, H - margin - 72);

  return canvas;
}

let downloadCounter = 0;
document.getElementById('btn-download').addEventListener('click', async () => {
  const canvas = await renderPosterCanvas();
  canvas.toBlob(blob => {
    if (!blob) { alert('حصلت مشكلة في عمل الصورة، جرّب تاني'); return; }
    downloadCounter += 1;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'قائمة-أسعار-سوبر-توفير-' + Date.now() + '-' + downloadCounter + '.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/png');
});

render();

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
