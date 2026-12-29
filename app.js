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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const s = JSON.parse(raw);
    if (!s || !Array.isArray(s.items)) return cloneDefaults();
    return {
      shop: typeof s.shop === 'string' && s.shop.trim() ? s.shop : DEFAULTS.shop,
      title: typeof s.title === 'string' && s.title.trim() ? s.title : DEFAULTS.title,
      orientation: s.orientation === 'portrait' ? 'portrait' : 'landscape',
      items: s.items
        .filter(it => it && typeof it.name === 'string')
        .map(it => ({ name: it.name, price: Number(it.price) || 0 }))
    };
  } catch (e) {
    return cloneDefaults();
  }
}

let state = loadState();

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
      if (v) { state.items[index].name = v; } else { nameSpan.textContent = state.items[index].name; }
      saveState();
    });
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'del no-print';
    del.textContent = '×';
    del.title = 'مسح الصنف';
    del.setAttribute('aria-label', 'مسح ' + item.name);
    del.addEventListener('click', () => {
      if (confirm('مسح صنف «' + state.items[index].name + '»؟')) {
        state.items.splice(index, 1);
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
        state.items[index].price = v;
        priceSpan.textContent = formatPrice(v);
      } else {
        priceSpan.textContent = formatPrice(state.items[index].price);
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

function render() {
  shopEl.textContent = state.shop;
  titleEl.textContent = state.title;
  posterEl.classList.toggle('landscape', state.orientation === 'landscape');
  posterEl.classList.toggle('portrait', state.orientation === 'portrait');
  btnLandscape.classList.toggle('active', state.orientation === 'landscape');
  btnPortrait.classList.toggle('active', state.orientation === 'portrait');
  document.getElementById('page-style').textContent =
    '@page { size: A4 ' + state.orientation + '; margin: 8mm; }';

  tablesEl.innerHTML = '';
  if (state.orientation === 'landscape') {
    const [first, second] = splitItems(state.items);
    tablesEl.appendChild(buildTable(first, 0));
    tablesEl.appendChild(buildTable(second, first.length));
  } else {
    tablesEl.appendChild(buildTable(state.items, 0));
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
  if (v) state.shop = v; else shopEl.textContent = state.shop;
  saveState();
});
titleEl.addEventListener('blur', () => {
  const v = titleEl.textContent.trim();
  if (v) state.title = v; else titleEl.textContent = state.title;
  saveState();
});

btnLandscape.addEventListener('click', () => { state.orientation = 'landscape'; saveState(); render(); });
btnPortrait.addEventListener('click', () => { state.orientation = 'portrait'; saveState(); render(); });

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
  state.items.push({ name, price });
  saveState();
  nameInput.value = '';
  priceInput.value = '';
  render();
  nameInput.focus();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm('إرجاع القائمة الأصلية ومسح تعديلاتك؟')) {
    state = cloneDefaults();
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
    ctx.fillText(row.name, x + priceW + nameW / 2, ry + rowH / 2 + 2, nameW - 16);
    ctx.fillText(row.price, x + priceW / 2, ry + rowH / 2 + 2, priceW - 12);
  });
  return allRows.length * rowH;
}

async function renderPosterCanvas() {
  const landscape = state.orientation === 'landscape';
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

  /* اللوجو على الشمال داخل الأسود */
  try {
    if (!logoEl.complete) await logoEl.decode();
    const lh = headH - 44;
    const lw = lh * (logoEl.naturalWidth / logoEl.naturalHeight || 2.2);
    ctx.drawImage(logoEl, innerX + 22, headY + (headH - lh) / 2, lw, lh);
  } catch (e) { /* من غير لوجو لو ما اتحمّلش */ }

  /* اسم المحل والعنوان */
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const textCx = innerX + innerW / 2 + (landscape ? 90 : 60);
  ctx.font = 'bold ' + (landscape ? 82 : 86) + 'px Tahoma, Arial, sans-serif';
  ctx.fillText(state.shop, textCx, headY + headH * 0.36, innerW - 430);
  ctx.font = 'bold ' + (landscape ? 46 : 48) + 'px Tahoma, Arial, sans-serif';
  ctx.fillText(state.title, textCx, headY + headH * 0.74, innerW - 430);

  /* الجداول */
  const tablesY = headY + headH + 38;
  const footerH = 105;
  const availH = H - margin - 34 - footerH - tablesY;

  if (landscape) {
    const [first, second] = splitItems(state.items);
    const gap = 36;
    const tableW = (innerW - gap) / 2;
    const rowsCount = Math.max(first.length, second.length, 1) + 1;
    const rowH = Math.min(96, availH / rowsCount);
    /* الجدول الأول على اليمين */
    drawTable(ctx, first, innerX + tableW + gap, tablesY, tableW, rowH);
    drawTable(ctx, second, innerX, tablesY, tableW, rowH);
  } else {
    const rowsCount = Math.max(state.items.length, 1) + 1;
    const rowH = Math.min(108, availH / rowsCount);
    drawTable(ctx, state.items, innerX, tablesY, innerW, rowH);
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
