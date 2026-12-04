'use strict';
/* ================= Tiện ích ================= */
const $ = (s, r = document) => r.querySelector(s);
const fmt = n => Number(n).toLocaleString('vi-VN');
const money = n => fmt(n) + 'đ';
function toast(msg, kind) {
  const t = document.createElement('div');
  t.className = 'toast' + (kind ? ' ' + kind : '');
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
const IC = {
  up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V4m0 0-5 5m5-5 5 5M4 20h16"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
  close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
  gift: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8Zm0 0s2-5 4.5-3.5S15 8 12 8Z"/></svg>',
  qr: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
  clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>',
  cam: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="4"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5 9-10"/></svg>',
  bell: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/></svg>',
  chev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>',
  receipt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></svg>',
  star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'
};
/* QR minh hoạ (giả) */
function qrSvg(size, seed) {
  let s = seed || 7, out = '';
  const n = 25, c = size / n;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const finder = (x, y) => `<rect x="${x*c}" y="${y*c}" width="${7*c}" height="${7*c}" fill="#1C1530"/><rect x="${(x+1)*c}" y="${(y+1)*c}" width="${5*c}" height="${5*c}" fill="#fff"/><rect x="${(x+2)*c}" y="${(y+2)*c}" width="${3*c}" height="${3*c}" fill="#1C1530"/>`;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const inF = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    if (!inF && rnd() > .52) out += `<rect x="${x*c}" y="${y*c}" width="${c}" height="${c}" fill="#1C1530"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${out}${finder(0,0)}${finder(18,0)}${finder(0,18)}</svg>`;
}

/* ================= Danh sách tính năng MVP =================
   15 dòng theo bảng "Đối chiếu 3 yêu cầu bắt buộc của Ver 1" + 4 mục anh yêu cầu thêm (03/12/2026) */
const FEAT = {
  F1: 'Nạp dữ liệu khách hàng', F2: 'Nạp dữ liệu kinh doanh hằng ngày', F3: 'Xem danh sách và hồ sơ khách',
  F4: 'Lọc khách hàng', F5: 'Gộp khách trùng giữa hai đơn vị',
  F6: 'Tạo campaign', F7: 'Gửi và chạy campaign', F8: 'Ưu đãi của từng đơn vị', F9: 'Ưu đãi chéo giữa các đơn vị', F10: 'Đo kết quả campaign',
  F11: 'App trên App Store và Google Play', F12: 'Đăng ký, đăng nhập bằng SĐT', F13: 'Tích điểm', F14: 'Tiêu điểm', F15: 'Danh sách thương hiệu, đơn vị',
  A: 'Hình thức ưu đãi: Điều kiện + Phần thưởng', B: 'Báo cáo Re-MKT theo chỉ số', C: 'Quản trị thành viên app + dashboard nhỏ', D: 'Bổ sung điểm khi hoá đơn thiếu'
};
const isAdd = f => /^[A-D]$/.test(f);
const fchip = (f, light) => `<span class="fchip${light ? ' lt' : ''}${isAdd(f) ? ' add' : ''}" title="${FEAT[f]}" onclick="event.stopPropagation();go('MVP')">${isAdd(f) ? 'Bổ sung ' + f : f.replace('F', '#')}</span>`;

/* ================= Trạng thái mẫu ================= */
const S = {
  cur: 'MVP', notes: true, unit: 'Kite Coffee',
  // dựng ưu đãi
  of: { unit: 'kite', cond: 'item', rew: 'item', buyItem: 'Cà phê muối', buyQty: 1, minBill: 100000, occ: 'birthday', getItem: 'Cà phê muối', getQty: 1, pct: 20, cap: 50000, amt: 30000, pts: 20000, limit: 500, days: 14, perCus: 1 },
  filt: { unit: 'all', app: 'any', last: '60', spend: false, bday: false },
  dupIdx: 0, reqDone: {}, posPhone: '', posStep: 0, posPick: 'pts', appPhone: '0912 345 678', consent: { cross: true, terms: true }, camp: { seg: 'S2', offer: 'O1', ch: { zns: true, push: true } }
};
const CUS = [
  { id: 'KH-000101', n: 'Phạm Thu Trang', p: '0912 345 678', u: ['kite', 'tt'], app: 'act', last: '03/12/2026', sp: 4860000, pts: 86400, bd: '14/12' },
  { id: 'KH-000102', n: 'Nguyễn Minh Anh', p: '0903 112 908', u: ['kite'], app: 'act', last: '02/12/2026', sp: 1250000, pts: 25000, bd: '02/05' },
  { id: 'KH-000103', n: 'Trần Quốc Bảo', p: '0988 201 774', u: ['tt'], app: 'none', last: '28/11/2026', sp: 9600000, pts: 0, bd: '19/08' },
  { id: 'KH-000104', n: 'Lê Hoàng Yến', p: '0935 667 120', u: ['kite', 'tt'], app: 'idle', last: '05/10/2026', sp: 2310000, pts: 41200, bd: '27/12' },
  { id: 'KH-000105', n: 'Võ Thanh Tùng', p: '0976 450 318', u: ['kite'], app: 'none', last: '30/11/2026', sp: 640000, pts: 0, bd: '—' },
  { id: 'KH-000106', n: 'Đặng Mai Phương', p: '0914 089 552', u: ['tt'], app: 'act', last: '01/12/2026', sp: 5400000, pts: 162000, bd: '08/03' },
  { id: 'KH-000107', n: 'Hoàng Gia Huy', p: '0868 230 441', u: ['kite'], app: 'act', last: '03/12/2026', sp: 980000, pts: 19600, bd: '11/12' },
  { id: 'KH-000108', n: 'Bùi Ngọc Hân', p: '0945 771 006', u: ['kite', 'tt'], app: 'none', last: '15/09/2026', sp: 3120000, pts: 0, bd: '23/06' },
  { id: 'KH-000109', n: 'Phan Đức Long', p: '0909 553 287', u: ['tt'], app: 'idle', last: '20/09/2026', sp: 12800000, pts: 128000, bd: '—' },
  { id: 'KH-000110', n: 'Đỗ Khánh Linh', p: '0977 118 640', u: ['kite'], app: 'act', last: '02/12/2026', sp: 1720000, pts: 34400, bd: '30/01' }
];
const uTag = u => u === 'kite' ? '<span class="tag kite">Kite</span>' : '<span class="tag tt">Tiktak</span>';
const appTag = a => a === 'act' ? '<span class="tag g">Đang dùng app</span>' : a === 'idle' ? '<span class="tag o">Không mở app 60 ngày</span>' : '<span class="tag">Chưa cài app</span>';

/* ================= Đăng ký màn ================= */
const SCREENS = [];
function scr(o) { SCREENS.push(o); }
const findScr = c => SCREENS.find(s => s.code === c);

/* ================= Trang, đường dẫn ================= */
const P = window.PRODUCT || 'index';
const FILES = { index: 'index.html', crm: 'crm-hub.html', remkt: 're-mkt.html', mem: 'membership.html' };
const PNAME = { index: 'Bản đồ tính năng', crm: 'CRM Hub', remkt: 'Re-MKT', mem: 'Membership' };
const prodOf = c => c === 'MVP' ? 'index' : /^[CM]\d/.test(c) ? 'crm' : /^R\d/.test(c) ? 'remkt' : 'mem';
const local = () => SCREENS.filter(s => prodOf(s.code) === P).sort((x, y) => (x.code[0] === 'Q') - (y.code[0] === 'Q'));

/* ================= Khung web quản trị ================= */
const NAVS = {
  crm: [{ g: 'Khách hàng', items: [['C1', 'Tổng quan'], ['C6', 'Khách hàng'], ['C2', 'Nạp danh sách khách'], ['C4', 'Nạp hoá đơn hằng ngày', () => missing().length], ['C8', 'Khách trùng', () => dupPending()]] },
    { g: 'Thành viên app', items: [['M1', 'Tổng quan thành viên'], ['M2', 'Danh sách thành viên'], ['M4', 'Yêu cầu bổ sung điểm', () => pendingReqs()], ['M5', 'Thương hiệu trên app']] },
    { g: 'Sản phẩm khác', items: [['R1', 'Re-MKT ↗']] }],
  remkt: [{ g: 'Re-MKT', items: [['R1', 'Campaign', () => camps().filter(c => c.st === 'wait').length], ['R8', 'Ưu đãi'], ['R10', 'Ưu đãi chéo'], ['R11', 'Báo cáo']] },
    { g: 'Sản phẩm khác', items: [['C6', 'CRM Hub · Khách hàng ↗'], ['M1', 'CRM Hub · Thành viên app ↗']] }]
};
function webShell(s, body) {
  const navKey = s.nav || s.code;
  const u = s.user || ['TH', 'Nguyễn Thu Hà', 'Quản lý đơn vị · Kite Coffee'];
  const nav = (NAVS[P] || []).map(g => `<div class="sb-g">${g.g}</div>` + g.items.map(([c, t, nf]) => { const n = typeof nf === 'function' ? nf() : nf;
    return `<div class="nv${c === navKey ? ' act' : ''}" onclick="go('${c}')">${t}${n ? `<span class="cnt">${n}</span>` : ''}</div>`; }).join('')).join('');
  return `<div class="app">
    <aside class="sb">
      <div class="sb-head"><span class="logo">V</span>${PNAME[P]}<small>MVP</small></div>
      <nav class="sb-nav">${nav}</nav>
      <div class="sb-foot"><span class="av">${u[0]}</span><div><b>${u[1]}</b><span>${u[2]}</span></div></div>
    </aside>
    <section class="mn">
      <div class="tb"><span class="lbl">Đơn vị</span>
        ${TTONLY.includes(S.cur) ? `<select class="inp" disabled title="Màn này chỉ dùng cho Tiktak"><option>Tiktak Co-working</option></select>
        <span class="sp"></span><span class="muted small">Hợp đồng nạp đến ${S.ctSync || '08:30 04/12/2026'}</span></div>` : `<select class="inp" onchange="S.unit=this.value;render()"><option ${S.unit === 'Kite Coffee' ? 'selected' : ''}>Kite Coffee</option><option ${S.unit === 'Tiktak Co-working' ? 'selected' : ''}>Tiktak Co-working</option><option ${S.unit === 'Tất cả đơn vị (HO)' ? 'selected' : ''}>Tất cả đơn vị (HO)</option></select>
        <span class="sp"></span><span class="muted small">Dữ liệu hoá đơn đến hết 03/12/2026</span></div>`}
      <div class="ct">${body}</div>
    </section>
  </div>`;
}
const TTONLY = [];
const crumb = (...xs) => `<div class="bc">${xs.map(x => Array.isArray(x) ? `<a onclick="go('${x[1]}')">${x[0]}</a>` : x).join(' / ')}</div>`;
const head = (t, p, a) => `<div class="ph"><div class="ph-t"><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div>${a ? `<div class="ph-a">${a}</div>` : ''}</div>`;

/* ================= Khung điện thoại, máy quầy ================= */
function phone(inner, opt = {}) {
  return `<div class="phone"><div class="scrn">
    <div class="sbar${opt.light ? ' light' : ''}"><span>9:41</span><span class="island"></span><span>●●● 100%</span></div>
    ${inner}
  </div></div>`;
}
function tabbar(on) {
  const t = (k, ic, l, c) => `<button class="${on === k ? 'on' : ''}" onclick="go('${c}')">${ic}<span>${l}</span></button>`;
  return `<div class="tabbar">${t('home', IC.home, 'Trang chủ', 'A5')}${t('vc', IC.gift, 'Ưu đãi', 'A9')}
    <button class="qr" onclick="go('A6')"><span class="c">${IC.qr}</span><span>Mã</span></button>
    ${t('his', IC.clock, 'Lịch sử', 'A7')}${t('br', IC.star, 'Thương hiệu', 'A12')}</div>`;
}
const mhd = (t, back, right) => `<div class="mhd"><button class="mib" onclick="go('${back}')">${IC.back}</button><h1>${t}</h1>${right || '<span class="sp"></span>'}</div>`;
function tablet(inner) {
  return `<div class="devcol"><span class="devlabel">Máy tính bảng tại quầy · trang nhân viên quầy (web)</span>
  <div class="tablet"><div class="scr"><div class="pos-h"><b>VNG 360 · Quầy</b><select class="pos-store" onchange="S.store=this.value;posNext()"><option value="kite" ${S.store === 'kite' ? 'selected' : ''}>Kite Coffee · Nguyễn Trãi</option><option value="tt" ${S.store === 'tt' ? 'selected' : ''}>Tiktak 1</option></select><span class="sp"></span><span>Thu ngân: ${S.store === 'tt' ? 'Minh' : 'Lan'} · 09:41</span></div><div class="pos-b">${inner}</div></div></div></div>`;
}

/* ================= Hành trình (Membership) ================= */
const TRJS = "if(S.fresh)S.consent={cross:true,terms:true};S.fresh=false;S.newbie=false;S.appPhone=TR.p;S.prof={n:TR.n,dob:TR.dob};";
const POSJS = "S.posPh=TR.p;S.posFound='trang';S.posErr='';S.posDone={};S.bill=95000;S.posPts=20000;";
const JOURNEYS = [
  { t: 'Đăng ký lần đầu', steps: [['A1'], ['A2', "S.fresh=true;S.newbie=false;S.consent={cross:false,terms:false};S.phErr='';S.gift=false"], ['A3', 'if(!S.otpEnd||S.otpEnd<Date.now())S.otpEnd=Date.now()+60000'], ['A4', 'S.gift=false'], ['A5']] },
  { t: 'Đọc SĐT ở quầy, điểm tự cộng', steps: [['A6', TRJS], ['A5'], ['A7']] },
  { t: 'Dùng điểm tại quầy (hai máy)', steps: [['Q1', TRJS + POSJS + "S.store='kite';S.posStep=1;S.posPick='pts'"], ['Q2', TRJS + POSJS + "S.store='kite';S.posStep=2;S.posT0=Date.now()"]] },
  { t: 'Ưu đãi và ưu đãi chéo', steps: [['A9', TRJS + 'S.consent.cross=true'], ['A10', "S.ofk='dp'"], ['Q1', TRJS + POSJS + "S.consent.cross=true;S.store='tt';S.posStep=1;S.posPick='dp'"]] },
  { t: 'Thiếu điểm, gửi ảnh hoá đơn', steps: [['A7', TRJS], ['A8', 'S.a8=0']] },
  { t: 'Khách bấm Đồng ý dùng điểm', steps: [['A11', TRJS + POSJS + "S.store='kite';S.posStep=2;S.posT0=Date.now()"], ['A7']] },
  { t: 'Thương hiệu VNGroup', steps: [['A12'], ['A15', "S.brand='tt'"]] },
  { t: 'Tài khoản và thông báo', steps: [['A13', TRJS], ['A14']] }
];
function syncJourney(code) {
  const j = JOURNEYS[S.jr || 0];
  if (j && j.steps.some(x => x[0] === code)) return;
  const k = JOURNEYS.findIndex(x => x.steps.some(y => y[0] === code));
  if (k >= 0) S.jr = k;
}
function jstep(i) { const st = JOURNEYS[S.jr].steps[i]; if (st[1]) new Function(st[1])(); S.jstep = i; go(st[0]); }
function jpick(k) { S.jr = +k; jstep(0); if (document.body.classList.contains('mobile')) document.body.classList.add('tb-open'); }

/* ================= Thanh trên cùng ================= */
function barWeb(s) {
  const tabs = ['crm', 'remkt', 'mem'].map(k => `<a class="${k === P ? 'on' : ''}" href="${FILES[k]}">${k === 'mem' ? 'Membership · app' : PNAME[k]}</a>`).join('');
  const cur = P === 'index' ? '' : `<b>${s.code}</b><span class="pv-name">${s.name}</span>`;
  return `${P === 'index' ? '' : '<button class="pv-btn" onclick="toggleDrawer()">☰ Danh sách màn</button>'}
    <a class="pv-brand" href="${FILES.index}">VNG 360 <span class="pv-mvp">MVP</span></a>
    <div class="pv-seg">${tabs}</div>
    <div class="pv-cur">${cur}</div>
    ${P === 'index' ? '' : `<button class="pv-btn" onclick="step(-1)" title="Màn trước">‹</button><button class="pv-btn" onclick="step(1)" title="Màn sau">›</button>`}`;
}
function barMem(s) {
  const mode = s.code === 'Q2' ? 'duo' : s.sys === 'pos' ? 'nv' : 'kh';
  const j = JOURNEYS[S.jr || 0];
  const si = j.steps.findIndex(x => x[0] === s.code);
  return `<button class="pv-btn" onclick="toggleDrawer()">☰ Danh sách màn</button>
    <span class="lb-title">Membership <span class="pv-mvp">MVP</span><small>App khách hàng và máy quầy</small></span>
    <span class="lb-seg"><button class="${mode === 'kh' ? 'on' : ''}" onclick="go('A5')">App KH</button><button class="${mode === 'nv' ? 'on' : ''}" onclick="S.posStep=0;S.posPh='';S.posDone={};S.posErr='';go('Q1')" title="Trang nhân viên quầy trên máy tính bảng">Máy quầy</button><button class="${mode === 'duo' ? 'on' : ''}" onclick="${TRJS}${POSJS}S.posStep=2;S.posT0=Date.now();go('Q2')">Hai máy</button></span>
    <span class="sp"></span>
    <span class="lb-links"><a href="${FILES.index}">Trang đầu</a><a href="${FILES.crm}">CRM Hub</a><a href="${FILES.remkt}">Re-MKT</a></span>
    <nav class="jb"><select class="jb-sel" onchange="jpick(this.value)">${JOURNEYS.map((x, k) => `<option value="${k}" ${k === (S.jr || 0) ? 'selected' : ''}>Hành trình ${k + 1}: ${x.t}</option>`).join('')}</select>
      ${j.steps.map((x, i) => `${i ? '<span class="jb-arrow">→</span>' : ''}<button class="jb-step${i === si ? ' on' : ''}" onclick="jstep(${i})"><i>${i + 1}</i>${findScr(x[0]).name}</button>`).join('')}</nav>`;
}

/* ================= Hiển thị ================= */
let RENDERING = false;
function render() {
  if (RENDERING) { setTimeout(render, 0); return; }
  RENDERING = true;
  try { renderNow(); } finally { RENDERING = false; }
}
function renderNow() {
  const s = findScr(S.cur);
  const st = $('#stage');
  const same = S._last === S.cur, oldCt = $('.ct'), keep = same && oldCt ? oldCt.scrollTop : 0, keepSt = same ? st.scrollTop : 0;
  const ae = document.activeElement, fid = same && ae && ae.id && st.contains(ae) ? ae.id : '';
  let endOff = -1; try { if (fid && typeof ae.selectionEnd === 'number') endOff = ae.value.length - ae.selectionEnd; } catch (e) { /* không có vùng chọn */ }
  const msc = $('.mscroll'), keepM = same && msc ? msc.scrollTop : 0;
  S._last = S.cur;
  let html = s.render();
  if (s.sys === 'web') html = webShell(s, html);
  st.innerHTML = html;
  st.scrollTop = keepSt; const ct = $('.ct'); if (ct) ct.scrollTop = keep;
  const msc2 = $('.mscroll'); if (msc2 && keepM) msc2.scrollTop = keepM;
  if (fid) { const el = document.getElementById(fid); if (el) { el.focus({ preventScroll: true }); try { if (endOff >= 0) { const p = Math.max(0, el.value.length - endOff); el.setSelectionRange(p, p); } } catch (e) { /* bỏ qua */ } } }
  if (s.after) s.after();
  $('#pv-bar').innerHTML = P === 'mem' ? barMem(s) : barWeb(s);
  const h = document.body.classList.contains('mobile') ? 0 : $('#pv-bar').offsetHeight;
  $('#pv-main').style.top = h + 'px'; $('#pv-drawer').style.top = h + 'px';
  fit();
  renderDrawer(); renderNotes(s);
  saveS();
}
function go(code) {
  if (!findScr(code)) return;
  if (prodOf(code) !== P) { saveS(); location.href = FILES[prodOf(code)] + '#' + code; return; }
  S.cur = code;
  if (P === 'mem') syncJourney(code);
  if (location.hash !== '#' + code) history.replaceState(null, '', '#' + code);
  document.body.classList.remove('tb-open');
  render();
}
function step(d) { const L = local(), i = L.findIndex(s => s.code === S.cur); go(L[(i + d + L.length) % L.length].code); }
function toggleDrawer() { $('#pv-drawer').classList.toggle('open'); document.body.classList.remove('tb-open'); }
function toggleNotes() { S.notes = !S.notes; document.body.classList.toggle('notes-on', S.notes); render(); }
const GROUPS = { index: ['Tổng quan'], crm: ['CRM Hub (web)', 'Thành viên app (web)'], remkt: ['Re-MKT (web)'], mem: ['App khách hàng', 'Máy quầy'] };
function renderDrawer() {
  const item = s => `<div class="pv-item${s.code === S.cur ? ' cur' : ''}" onclick="go('${s.code}');toggleDrawer()"><span class="pv-code">${s.code}</span><div class="pv-t">${s.name}</div></div>`;
  let h = '';
  if (P === 'mem') h += JOURNEYS.map((j, k) => `<h3>Hành trình ${k + 1} · ${j.t}</h3>` + j.steps.map((x, i) => `<div class="pv-item${x[0] === S.cur && k === S.jr ? ' cur' : ''}" onclick="S.jr=${k};jstep(${i});toggleDrawer()"><span class="pv-code">${i + 1}</span><div class="pv-t">${x[0]} · ${findScr(x[0]).name}</div></div>`).join('')).join('');
  else h += GROUPS[P].map(g => `<h3>${g}</h3>` + local().filter(s => s.grp === g).map(item).join('')).join('');
  h += `<div class="pv-reset"><button class="pv-btn" onclick="if(confirm('Xoá mọi thao tác đã làm và quay về dữ liệu mẫu ban đầu?'))resetS()">Đặt lại dữ liệu mẫu</button></div>`;
  $('#pv-drawer').innerHTML = h;
}
function renderNotes(s) {
  const n = s.notes || {};
  let h = `<div class="nt"><h2>${s.code} · ${s.name}</h2><div class="nt-sub">${s.grp}</div>`;
  if (s.f && s.f.length) h += `<h4>Thuộc tính năng</h4>` + s.f.map(f => `<div class="fl">${fchip(f, true)}<span>${FEAT[f]}</span></div>`).join('');
  if (n.why) h += `<h4>Màn này để làm gì</h4><p>${n.why}</p>`;
  if (n.flow) h += `<h4>Luồng</h4><ol>${n.flow.map(x => `<li>${x}</li>`).join('')}</ol>`;
  if (n.boss) h += `<h4>Theo góp ý của anh (03/12)</h4>` + n.boss.map(x => `<div class="bs">${x}</div>`).join('');
  if (n.po) h += `<h4>PO đề xuất cho MVP</h4>` + n.po.map(x => `<div class="po">${x}</div>`).join('');
  if (n.wait) h += `<h4>Còn chờ thông tin</h4>` + n.wait.map(x => `<div class="wt">${x}</div>`).join('');
  if (n.v2) h += `<h4>Để sang V2</h4><ul>${n.v2.map(x => `<li>${x}</li>`).join('')}</ul>`;
  $('#pv-notes').innerHTML = h + '</div>';
}

/* ================= Dữ liệu dùng chung giữa các trang (giữ trong phiên trình duyệt) ================= */
const digits = s => String(s == null ? '' : s).replace(/\D/g, '');
const toInt = s => parseInt(digits(s), 10) || 0;
const fmtPh = s => { const d = digits(s); return d.length === 10 ? d.slice(0, 4) + ' ' + d.slice(4, 7) + ' ' + d.slice(7) : String(s || ''); };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pct = (a, b) => b ? (a / b * 100).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + '%' : '—';
const ratio = (a, b) => b ? (a / b).toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—';
const UN = { kite: 'Kite Coffee', tt: 'Tiktak Co-working' };
const TODAY = '04/12/2026';

Object.assign(S, {
  unit: 'Kite Coffee', fresh: false, newbie: false,
  appPhone: '0912 345 678', prof: { n: 'Phạm Thu Trang', dob: '14/12/1995' }, consent: { cross: true, terms: true }, pushOn: true,
  myHist: [], used: {}, notif: [], req: null, banner: 0, phErr: '', a4err: '', otpEnd: 0, a8: 0, rq: null,
  hf: 'all', of9: 'all', ofk: 'b1g1', brand: 'kite',
  store: 'kite', posPh: '', posStep: 0, posPick: '', posPts: 20000, bill: 95000, posErr: '', posT0: 0, posDone: {}, posFound: '',
  filt: { unit: 'all', app: 'any', last: 'any', spend: false, bday: false, cross: false }, q: '', cus: 'KH-000101', segs: [], segFrom: '',
  imp: { unit: 'kite', src: 'iPOS CRM (khách cũ của Kite)', done: false }, up: [], c8tab: 'wait', split: false, splitDone: false,
  m2tab: 'all', mq: '', mem: 0, locked: {}, ptsAdj: {}, reqDone: {}, reqWhy: {}, reqSel: 0, rej: null,
  brands: {}, bsel: 'kite',
  camp: { id: '', name: '', unit: 'kite', seg: '', offer: '', ch: { push: true, zns: true }, date: '07/12/2026', time: '10:00', until: '31/12/2026' },
  camps: [], campSt: {}, campNote: {}, campSel: 'C3', cErr: '', lib: [], ofEdit: '', r9from: 'R8', r1tab: 'all', r8tab: 'all', r8q: '', r11u: 'all', r11m: '12'
});

const SKEY = 'vng360-mvp-v4';
const NOSAVE = ['cur', '_last', 'notes', 'dlg', 'gift', 'sheet', 'jstep'];
function saveS() { try { const o = {}; for (const k in S) if (!NOSAVE.includes(k)) o[k] = S[k]; sessionStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) { /* trình duyệt chặn lưu */ } }
function loadS() { try { const o = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); if (o) for (const k in o) if (!NOSAVE.includes(k)) S[k] = o[k]; } catch (e) { /* bỏ qua */ } }
function resetS() { try { sessionStorage.removeItem(SKEY); } catch (e) { /* bỏ qua */ } location.href = location.pathname; }

/* Đếm ngược: phần tử có data-cd (mốc kết thúc, ms) tự cập nhật mỗi giây */
function cdText(end) { const r = Math.max(0, Math.ceil((end - Date.now()) / 1000)); return Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); }
setInterval(() => {
  document.querySelectorAll('[data-cd]').forEach(e => {
    const end = +e.dataset.cd; e.textContent = cdText(end);
    if (Date.now() >= end && e.dataset.cdend && !e.dataset.fired) { e.dataset.fired = 1; new Function(e.dataset.cdend)(); }
  });
}, 1000);

/* ---------- Khách mẫu của app: Phạm Thu Trang ---------- */
const TR = { n: 'Phạm Thu Trang', p: '0912 345 678', dob: '14/12/1995' };
const TR_HIST = [
  { t: 'Tích ở Tiktak 1', d: '02/12 · hoá đơn 01/12, phòng họp 2 giờ', a: 11100 },
  { t: 'Dùng ở Tiktak 1', d: '01/12 · bạn đã bấm Đồng ý', a: -30000 },
  { t: 'Tích ở Tiktak 1', d: '30/11 · hoá đơn 29/11, gói tháng', a: 12000 },
  { t: 'Tích ở Kite Nguyễn Trãi', d: '29/11 · hoá đơn 28/11', a: 880 },
  { t: 'Dùng ở Kite Nguyễn Trãi', d: '28/11 · bạn đã bấm Đồng ý', a: -20000 },
  { t: 'Bổ sung từ ảnh hoá đơn', d: '26/11 · Kite Nguyễn Trãi, hoá đơn 25/11', a: 1280 },
  { t: 'Tích ở Tiktak 1', d: '25/11 · hoá đơn 24/11, Day Pass', a: 5400 },
  { t: 'Chuyển điểm Kite cũ', d: '12/11 · điểm đã tích ở Kite trước khi có app', a: 105740 }
];
const MIGRATED = 105740;
const isTrang = () => digits(S.appPhone) === '0912345678';
function me() {
  const base = S.fresh ? (S.newbie ? [] : [{ t: 'Chuyển điểm Kite cũ', d: 'Hôm nay · điểm đã tích ở Kite trước khi có app', a: MIGRATED }]) : TR_HIST;
  const hist = (S.myHist || []).concat(base);
  const used = (S.myHist || []).filter(h => h.a < 0).reduce((s, h) => s - h.a, 0);
  const oldest = S.newbie && S.fresh ? 0 : Math.max(0, (S.fresh ? MIGRATED : 55740) - used);
  return { hist, bal: hist.reduce((s, h) => s + h.a, 0), pend: S.fresh ? 0 : 1700, since: S.fresh ? TODAY : '12/11/2026', oldest, oldestTo: S.fresh ? '04/12/2027' : '12/11/2027' };
}
const firstName = () => { const n = (S.prof.n || '').trim().split(/\s+/); return n[n.length - 1] || 'bạn'; };
const initials = n => { const w = (n || '').trim().split(/\s+/); return ((w[0] || '?')[0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };

const MYOF = {
  b1g1: { u: 'kite', stub: 'KITE', st2: 'Mua 1<br>tặng 1', t: 'Mua 1 tặng 1 Cà phê muối', s: 'Hoá đơn có 1 Cà phê muối', to: '07/12/2026', short: 'Còn 3 ngày · đến 07/12', urg: 1,
    cond: 'Hoá đơn có ít nhất 1 Cà phê muối', how: 'Đọc SĐT ở quầy Kite. Thu ngân tặng thêm 1 Cà phê muối.', where: 'Mọi cửa hàng Kite', why: 'Quà Kite Coffee gửi khách quen lâu chưa ghé.', desc: 'Mua 1 Cà phê muối, được tặng thêm 1 Cà phê muối.', ipos: 'Thêm 1 Cà phê muối, giảm 39.000đ', val: 39000, hint: 'Kiểm tra hoá đơn có 1 Cà phê muối. Tặng thêm 1 Cà phê muối.' },
  b4g1: { u: 'kite', stub: 'KITE', st2: 'Mua 4<br>tặng 1', t: 'Mua 4 tặng 1 đồ uống', s: 'Hoá đơn có từ 5 đồ uống', to: '31/12/2026', short: 'Đến 31/12',
    cond: 'Một hoá đơn có 5 đồ uống: trả 4 ly, ly rẻ nhất miễn phí', how: 'Đọc SĐT ở quầy Kite khi gọi từ 5 đồ uống.', where: 'Mọi cửa hàng Kite', why: 'Ưu đãi thường xuyên của Kite cho thành viên app.', desc: 'Đi nhóm, gọi 5 đồ uống, trả tiền 4 ly.', ipos: 'Giảm giá ly rẻ nhất (35.000đ)', val: 35000, hint: 'Hoá đơn cần 5 đồ uống. Giảm giá ly rẻ nhất.' },
  cake: { u: 'kite', stub: 'KITE', st2: 'Tặng<br>bánh', t: 'Mua Cà phê muối tặng Bánh croissant', s: 'Hoá đơn có 1 Cà phê muối', to: '18/12/2026', short: 'Đến 18/12',
    cond: 'Hoá đơn có ít nhất 1 Cà phê muối', how: 'Đọc SĐT ở quầy Kite. Thu ngân tặng 1 Bánh croissant.', where: 'Mọi cửa hàng Kite', why: 'Ưu đãi thường xuyên của Kite cho thành viên app.', desc: 'Mua 1 Cà phê muối, được tặng 1 Bánh croissant.', ipos: 'Thêm 1 Bánh croissant, giảm 29.000đ', val: 29000, hint: 'Kiểm tra hoá đơn có Cà phê muối. Tặng 1 Bánh croissant.' },
  bday: { u: 'kite', stub: 'KITE', st2: 'Sinh<br>nhật', t: 'Quà sinh nhật: tặng 1 đồ uống size L', s: 'Dùng trong tháng 12', to: '31/12/2026', short: 'Đến 31/12',
    cond: 'Một đồ uống size L bất kỳ, dùng trong tháng sinh nhật', how: 'Đọc SĐT ở quầy Kite.', where: 'Mọi cửa hàng Kite', why: 'Chúc mừng sinh nhật 14/12 của bạn.', desc: 'Kite tặng bạn một đồ uống size L bất kỳ.', ipos: 'Thêm 1 đồ uống size L, giảm 45.000đ', val: 45000, hint: 'Tặng 1 đồ uống size L bất kỳ.' },
  gift: { u: 'kite', stub: 'KITE', st2: 'Tặng<br>món', t: 'Tặng 1 Trà đào cam sả', s: 'Không cần mua kèm', to: '15/12/2026', short: 'Đến 15/12',
    cond: 'Không cần mua kèm, dùng 1 lần', how: 'Đọc SĐT ở quầy Kite.', where: 'Mọi cửa hàng Kite', why: 'Quà Kite gửi thành viên app tháng 12.', desc: 'Một ly Trà đào cam sả miễn phí.', ipos: 'Thêm 1 Trà đào cam sả, giảm 45.000đ', val: 45000, hint: 'Tặng 1 Trà đào cam sả, không cần mua kèm.' },
  kpts: { u: 'kite', stub: 'KITE', st2: '+10K<br>điểm', t: 'Hoá đơn từ 100.000đ tặng 10.000 điểm', s: 'Điểm cộng cùng hoá đơn', to: '18/12/2026', short: 'Đến 18/12',
    cond: 'Hoá đơn Kite từ 100.000đ', how: 'Đọc SĐT ở quầy Kite. 10.000 điểm cộng từ 12:00 hôm sau, cùng điểm tích của hoá đơn.', where: 'Mọi cửa hàng Kite', why: 'Ưu đãi thường xuyên của Kite cho thành viên app.', desc: 'Tặng thêm 10.000 điểm, dùng như tiền ở Kite và Tiktak.', ipos: '', val: 0, pts: 10000, minBill: 100000, hint: 'Không giảm trên iPOS. Cộng 10.000 điểm khi nạp hoá đơn.' },
  dp: { u: 'tt', cross: 1, stub: 'TIKTAK', st2: 'Quà từ<br>Tiktak', t: 'Tặng 1 Day Pass cho khách Kite', s: 'Quà từ Tiktak · dùng 1 lần', to: '17/12/2026', short: 'Đến 17/12',
    cond: 'Dùng 1 lần, dành cho khách Kite', how: 'Đọc SĐT ở quầy Tiktak khi đến.', where: 'Mọi cơ sở Tiktak', why: 'Bạn đã bật "Nhận ưu đãi từ các thương hiệu khác của VNGroup".', desc: 'Một ngày làm việc tại Tiktak, gồm chỗ ngồi, wifi, nước.', ipos: 'Tạo 1 Day Pass, giảm 180.000đ', val: 180000, book: 1, hint: 'Tặng 1 Day Pass trong ngày.' },
  wel: { u: 'vng', stub: 'VNG 360', st2: '−10%', t: 'Quà chào mừng giảm 10%', s: 'Tối đa 50.000đ · Kite hoặc Tiktak', to: '12/12/2026', short: 'Đến 12/12',
    cond: 'Giảm 10% một hoá đơn, tối đa 50.000đ', how: 'Đọc SĐT ở quầy Kite hoặc Tiktak.', where: 'Mọi cửa hàng Kite và Tiktak', why: 'Quà khi bạn đăng ký app VNG 360.', desc: 'Giảm 10% cho một hoá đơn bất kỳ, tối đa 50.000đ.', ipos: '', val: 0, hint: 'Giảm 10%, tối đa 50.000đ.' }
};
function myOffers() {
  const bd = ['sched', 'run'].includes((campById('C3') || {}).st);
  let ks = S.fresh ? ['wel'] : ['b1g1', 'b4g1', 'cake'].concat(bd ? ['bday'] : [], ['gift', 'kpts', 'dp', 'wel']);
  if (!S.consent.cross) ks = ks.filter(k => !MYOF[k].cross);
  return ks.map(k => Object.assign({ k, used: !!(S.used || {})[k] }, MYOF[k], S.fresh && k === 'wel' ? { to: '03/01/2027', short: 'Đến 03/01' } : {}));
}
const NOTIF0 = [
  { t: 'Mua 1 tặng 1 Cà phê muối sắp hết hạn', d: 'Hôm nay 08:00 · còn 3 ngày, đến 07/12', go: "S.ofk='b1g1';go('A10')" },
  { t: '+11.100 điểm từ Tiktak 1', d: '02/12 12:00 · hoá đơn 01/12', go: "go('A7')" },
  { t: 'Quà từ Tiktak: Tặng 1 Day Pass', d: '01/12 10:00 · dùng đến 17/12', go: "S.ofk='dp';go('A10')", cross: 1 }
];
const myNotifs = () => (S.notif || []).concat(S.fresh ? [] : NOTIF0.filter(n => !n.cross || S.consent.cross));
const unread = () => (S.notif || []).filter(n => n.unread).length;
function notify(t, d, goJs) { S.notif = [{ t, d, go: goJs, unread: 1 }].concat(S.notif || []); }

/* ---------- Thương hiệu (sửa ở M5, hiện ở app) ---------- */
const BRANDS0 = {
  kite: { n: 'Kite Coffee', art: 'kite', earn: 'Tích 2% mọi hoá đơn · dùng điểm', desc: 'Cà phê pha máy và đồ uống theo mùa. Tích 2% mọi hoá đơn, dùng điểm ở cả Kite và Tiktak.', show: true, pts: 'Có',
    stores: [['Kite · Nguyễn Trãi', '7:00–22:00'], ['Kite · Láng Hạ', '7:00–22:00'], ['Kite · Cầu Giấy', '7:00–21:30']], link: 'Chỉ đường', upd: '02/12/2026', cover: 'kite-cover.jpg' },
  tt: { n: 'Tiktak Co-working', art: 'tt', earn: 'Tích 3% dịch vụ lẻ, 1% gói tháng · dùng điểm', desc: 'Không gian làm việc chung: Day Pass, phòng họp, gói tháng. Tích và dùng điểm như ở Kite.', show: true, pts: 'Có',
    stores: [['Tiktak 1', '7:30–21:00'], ['Tiktak 2', '7:30–21:00'], ['Tiktak 3', '7:30–21:00'], ['Tiktak 5', '7:30–21:00'], ['Tiktak 6', '7:30–21:00'], ['Tiktak 8', '7:30–21:00'], ['Heritage Westlake', '7:30–21:00']], link: 'Đặt chỗ, đặt phòng họp', upd: '28/11/2026', cover: 'tiktak-cover.jpg' },
  resort: { n: 'Resort', art: 'resort', earn: 'Chưa tích điểm', desc: 'Khu nghỉ dưỡng của VNGroup. Xem phòng và đặt phòng trên web.', show: true, pts: 'Chưa',
    stores: [], link: 'Đặt phòng', upd: '28/11/2026', cover: 'resort-cover.jpg' }
};
const brand = k => Object.assign({ k }, BRANDS0[k], (S.brands || {})[k] || {});
const brandKeys = () => Object.keys(BRANDS0).concat(Object.keys(S.brands || {}).filter(k => !BRANDS0[k] && S.brands[k] && S.brands[k].n));

/* ---------- Khách CRM ---------- */
const lastDays = d => { const [dd, mm, yy] = String(d).split('/').map(Number); if (!yy) return 9999; return Math.round((Date.UTC(2026, 11, 4) - Date.UTC(yy, mm - 1, dd)) / 864e5); };
const myDelta = () => (S.myHist || []).reduce((s, h) => s + h.a, 0);
const ptsOf = (name, base) => base + ((S.ptsAdj || {})[name] || 0) + (name === TR.n ? myDelta() : 0);

/* ---------- Tập khách, ưu đãi, campaign (Re-MKT) ---------- */
const SEGS0 = [
  { id: 'S1', name: 'Khách Kite chưa quay lại 60 ngày', n: 8180, desc: 'Kite · mua gần nhất quá 60 ngày', u: 'kite' },
  { id: 'S2', name: 'Khách Kite sinh nhật tháng 12', n: 3102, desc: 'Kite · sinh nhật trong tháng 12', u: 'kite' },
  { id: 'S3', name: 'Khách Tiktak chưa từng mua Kite', n: 1917, desc: 'Tiktak · đã đồng ý nhận ưu đãi từ thương hiệu khác', u: 'kite', cross: 1 },
  { id: 'S4', name: 'Khách Tiktak dùng Day Pass 90 ngày', n: 1260, desc: 'Tiktak · mua Day Pass trong 90 ngày', u: 'tt' },
  { id: 'S5', name: 'Khách Kite nhận ưu đãi từ Tiktak', n: 2875, desc: 'Kite · đã đồng ý nhận ưu đãi từ thương hiệu khác', u: 'tt', cross: 1 }
];
const segs = () => (S.segs || []).concat(SEGS0);
const segById = id => segs().find(s => s.id === id);
function reach(sg) {
  if (!sg) return { n: 0, off: 0, recent: 0, total: 0, app: 0, zns: 0 };
  if (sg.cross) { const recent = Math.round(sg.n * .04), total = sg.n - recent; return { n: sg.n, off: 0, recent, total, app: total, zns: 0 }; }
  const off = Math.round(sg.n * .06), recent = Math.round(sg.n * .04), total = sg.n - off - recent, app = Math.round(total * .14);
  return { n: sg.n, off, recent, total, app, zns: total - app };
}
const OFFERS0 = [
  { id: 'O1', t: 'Mua 1 tặng 1 Cà phê muối', u: 'kite', c: 'Mua món', r: 'Tặng món', ex: 'Hết hạn sau 14 ngày · mỗi khách 1 lần', cost: 39000, camp: 'Kéo khách Kite quay lại tháng 12', pu: '7.362 / 612', st: 'run', tpl: 'b1g1' },
  { id: 'O2', t: 'Tặng 1 đồ uống size L dịp sinh nhật', u: 'kite', c: 'Theo dịp: sinh nhật', r: 'Tặng món', ex: 'Dùng trong tháng sinh nhật · mỗi khách 1 lần', cost: 45000, camp: 'Sinh nhật tháng 12', pu: '— / —', st: 'wait', tpl: 'bday' },
  { id: 'O3', t: 'Hoá đơn từ 100.000đ giảm 20%, tối đa 50.000đ', u: 'kite', c: 'Hoá đơn từ', r: 'Giảm %', ex: 'Hết hạn sau 7 ngày', cost: 25000, camp: 'Chào tháng 11', pu: '9.840 / 1.027', st: 'done', tpl: 'bill' },
  { id: 'O4', t: 'Mua Cà phê muối tặng Bánh croissant', u: 'kite', c: 'Mua món', r: 'Tặng món khác', ex: 'Hết hạn sau 14 ngày · mỗi khách 1 lần', cost: 29000, camp: 'Ưu đãi thường xuyên', pu: '4.120 / 377', st: 'run', tpl: 'cake' },
  { id: 'O10', t: 'Mua 4 tặng 1 đồ uống', u: 'kite', c: 'Mua món', r: 'Tặng món', ex: 'Trong một hoá đơn · tặng ly rẻ nhất · đến 31/12', cost: 35000, camp: 'Ưu đãi thường xuyên', pu: '6.950 / 241', st: 'run', tpl: 'b4g1' },
  { id: 'O11', t: 'Tặng 1 Trà đào cam sả', u: 'kite', c: 'Không điều kiện', r: 'Tặng món', ex: 'Hết hạn sau 14 ngày · mỗi khách 1 lần', cost: 45000, camp: 'Quà thành viên tháng 12', pu: '3.400 / 529', st: 'run', tpl: 'gift' },
  { id: 'O12', t: 'Hoá đơn từ 100.000đ tặng 10.000 điểm', u: 'kite', c: 'Hoá đơn từ', r: 'Tặng điểm', ex: 'Hết hạn sau 14 ngày · điểm cộng cùng hoá đơn', cost: 10000, camp: 'Ưu đãi thường xuyên', pu: '6.950 / 802', st: 'run', tpl: 'kpts' },
  { id: 'O5', t: 'Tặng 1 Bạc xỉu lần đầu ghé Kite', u: 'kite', cross: 1, c: 'Theo dịp: lần đầu đến Kite', r: 'Tặng món', ex: 'Ưu đãi chéo · dùng đến 31/12', cost: 35000, camp: 'Khách Tiktak ghé thử Kite', pu: '1.840 / 148', st: 'run', tpl: 'firstk' },
  { id: 'O6', t: 'Giảm 50.000đ Day Pass', u: 'tt', c: 'Mua dịch vụ', r: 'Giảm tiền', ex: 'Hết hạn sau 14 ngày', cost: 50000, camp: 'Day Pass cuối năm', pu: '— / —', st: 'draft', tpl: 'dp50' },
  { id: 'O7', t: 'Tặng 1 Day Pass cho khách Kite', u: 'tt', cross: 1, c: 'Không điều kiện', r: 'Tặng dịch vụ', ex: 'Ưu đãi chéo · mỗi khách 1 lần · đến 17/12', cost: 180000, camp: 'Khách Kite thử Tiktak', pu: '2.760 / 86', st: 'run', tpl: 'dpfree' },
  { id: 'O9', t: 'Phòng họp giảm 20% giá niêm yết', u: 'tt', c: 'Mua dịch vụ', r: 'Giảm %', ex: 'Áp dụng mọi cơ sở · mỗi lần đặt phòng', cost: 80000, camp: 'Chính sách 2026', pu: '— / 312', st: 'run', tpl: 'room20' },
  { id: 'O8', t: 'Gói tháng tặng 200.000 điểm', u: 'tt', c: 'Mua dịch vụ', r: 'Tặng điểm', ex: 'Hết hạn sau 30 ngày', cost: 200000, camp: '—', pu: '— / —', st: 'draft', tpl: 'pts' }
];
const offers = () => (S.lib || []).concat(OFFERS0);
const offerById = id => offers().find(o => o.id === id) || (typeof progOffer === 'function' ? progOffer(id) : undefined);
const CAMPS0 = [
  { id: 'C1', n: 'Kéo khách Kite quay lại tháng 12', u: 'kite', seg: 'S1', of: 'O1', st: 'run', d: '28/11 – 07/12', sent: 7362, used: 612, rev: 41300000, cost: 23868000, zns: 6342, m: '12', date: '28/11/2026', time: '10:00', until: '07/12/2026', ch: { push: true, zns: true } },
  { id: 'C2', n: 'Khách Tiktak ghé thử Kite', u: 'kite', cross: 1, seg: 'S3', of: 'O5', st: 'run', d: '01/12 – 31/12', sent: 1840, used: 148, rev: 7900000, cost: 5180000, zns: 0, m: '12', newc: 131, date: '01/12/2026', time: '10:00', until: '31/12/2026', ch: { push: true, zns: false } },
  { id: 'C6', n: 'Khách Kite thử Tiktak', u: 'tt', cross: 1, seg: 'S5', of: 'O7', st: 'run', d: '01/12 – 17/12', sent: 2760, used: 86, rev: 14600000, cost: 15480000, zns: 0, m: '12', newc: 79, date: '01/12/2026', time: '09:00', until: '17/12/2026', ch: { push: true, zns: false } },
  { id: 'C3', n: 'Sinh nhật tháng 12', u: 'kite', seg: 'S2', of: 'O2', st: 'wait', d: '07/12 – 31/12', sent: 0, used: 0, by: 'Lê Phương', at: '09:20 04/12/2026', date: '07/12/2026', time: '10:00', until: '31/12/2026', ch: { push: true, zns: true } },
  { id: 'C4', n: 'Day Pass cuối năm', u: 'tt', seg: 'S4', of: 'O6', st: 'draft', d: 'Chưa lên lịch', sent: 0, used: 0, date: '15/12/2026', time: '09:00', until: '31/12/2026', ch: { push: true, zns: true } },
  { id: 'C5', n: 'Chào tháng 11', u: 'kite', segn: 'Khách Kite mua trong 30 ngày', of: 'O3', st: 'done', d: '01/11 – 15/11', sent: 9840, used: 1027, rev: 128400000, cost: 22600000, zns: 8460, m: '11', date: '01/11/2026', time: '10:00', until: '15/11/2026', ch: { push: true, zns: true } }
];
const camps = () => (S.camps || []).concat(CAMPS0).map(c => Object.assign({}, c, (S.campSt || {})[c.id] ? { st: S.campSt[c.id] } : {}));
const campById = id => camps().find(c => c.id === id);
function setCampSt(id, st) { const own = (S.camps || []).find(c => c.id === id); if (own) own.st = st; else S.campSt[id] = st;
  if (id === 'C3' && st === 'sched' && !(S.notif || []).some(n => n.t.startsWith('Quà sinh nhật'))) notify('Quà sinh nhật từ Kite: tặng 1 đồ uống size L', 'Vừa xong · dùng đến 31/12', "S.ofk='bday';go('A10')"); }
const APPROVER = { kite: ['Nguyễn Thu Hà', 'Quản lý đơn vị Kite'], tt: ['Trần Minh Đức', 'Quản lý đơn vị Tiktak'] };

/* ---------- Yêu cầu bổ sung điểm ---------- */
const REQS = [
  { id: 'r1', n: 'Nguyễn Minh Anh', st: 'Kite · Láng Hạ', d: '03/12/2026 17:05', no: 'KLH-031226-0162', amt: 95000, why: 'Cửa hàng chưa nạp file ngày 03/12', k: 'o', hint: 'Sẽ tự khớp khi cửa hàng nạp file. Có thể để chờ, không cần duyệt tay.' },
  { id: 'r2', n: 'Hoàng Gia Huy', st: 'Kite · Nguyễn Trãi', d: '02/12/2026 08:05', no: 'Không đọc được', amt: 64000, why: 'Ảnh mờ, không đọc được số hoá đơn', k: 'o', hint: 'Đối chiếu giờ và số tiền với file: có 1 hoá đơn 64.000đ lúc 08:05 không có SĐT. Khả năng cao là của khách.' },
  { id: 'r3', n: 'Đặng Mai Phương', st: 'Tiktak 1', d: '30/11/2026 10:00', no: 'TT1-301126-022', amt: 400000, why: 'Hoá đơn này đã tích cho SĐT khác', k: 'r', hint: 'Hoá đơn đã cộng điểm cho 0903 xxx 451. Nên từ chối.' },
  { id: 'r4', n: 'Đỗ Khánh Linh', st: 'Kite · Nguyễn Trãi', d: '29/11/2026 19:40', no: 'KNT-291126-0311', amt: 52000, why: 'Hoá đơn có trong file, không có SĐT', k: 'b', hint: 'Số hoá đơn, giờ, số tiền khớp với file. Duyệt để cộng điểm.' }
];
const reqPts = r => Math.round(r.amt * (r.st.startsWith('Kite') ? .02 : .03));
const allReqs = () => (S.req ? [{ id: 'tr', n: TR.n, st: S.req.store, d: S.req.d, no: S.req.no, amt: S.req.amt, why: 'Hoá đơn có trong file, không có SĐT', k: 'b', hint: 'Số hoá đơn, giờ, số tiền khớp với file của Kite Nguyễn Trãi. Duyệt để cộng điểm.', app: 1 }] : []).concat(REQS);
const pendingReqs = () => allReqs().filter(r => !S.reqDone[r.id] || S.reqDone[r.id] === 'hold').length;

/* ================= TRANG ĐẦU ================= */
scr({ code: 'MVP', sys: 'doc', grp: 'Tổng quan', name: 'VNG 360 · Bản MVP', f: [],
  render: () => `<div class="doc launch">
    <h1>VNG 360 <span class="pv-mvp">MVP</span></h1>
    <p class="lead">Giao diện Ver 1 cho ba sản phẩm. Chọn một sản phẩm để xem.</p>
    <div class="sysmap">
      <a class="sysc" href="crm-hub.html"><span class="ln-ic" style="background:#2563EB">${IC.user}</span><small>Web quản trị</small><b>CRM Hub</b><span>Dữ liệu khách của Kite và Tiktak: nạp khách, nạp hoá đơn, hồ sơ khách, gộp trùng, thành viên app.</span><span class="go">Mở CRM Hub →</span></a>
      <a class="sysc" href="re-mkt.html"><span class="ln-ic" style="background:#E8521A">${IC.gift}</span><small>Web quản trị</small><b>Re-MKT</b><span>Campaign, ưu đãi theo điều kiện và phần thưởng, ưu đãi chéo, báo cáo.</span><span class="go">Mở Re-MKT →</span></a>
      <a class="sysc" href="membership.html"><span class="ln-ic" style="background:#5B1F8A">${IC.qr}</span><small>App khách hàng</small><b>Membership</b><span>Đăng ký, tích và dùng điểm, ưu đãi, thương hiệu VNGroup. Kèm màn máy quầy.</span><span class="go">Mở app →</span></a>
    </div>
    <p class="small muted mt24"><button class="lk" onclick="resetS()">Đặt lại dữ liệu mẫu</button></p>
  </div>` });

/* ================= CRM HUB ================= */
Object.assign(CUS.find(c => c.id === 'KH-000104'), { u: ['kite'], last: '28/09/2026' });
Object.assign(CUS.find(c => c.id === 'KH-000110'), { last: '03/12/2026' });
Object.assign(CUS.find(c => c.id === 'KH-000102'), { last: '03/12/2026' });
const CROSS_OK = ['KH-000101', 'KH-000102', 'KH-000106', 'KH-000110'];
const EMAIL = { 'KH-000101': 'trang.pt@gmail.com', 'KH-000103': 'bao.tq@vng.vn', 'KH-000104': 'yen.lh@gmail.com', 'KH-000106': 'phuong.dm@gmail.com' };
Object.assign(S, { dupRes: {}, dupMain: 0, c5: 0, splitDone: {}, splitSrc: '', splitWhy: '', splitErr: '', c8tab: 'wait' });
const dupPending = () => DUPS.filter((d, i) => !S.dupRes[i]).length;

scr({ code: 'C1', sys: 'web', grp: 'CRM Hub (web)', name: 'Tổng quan CRM', f: ['F3'],
  render: () => { const miss = missing(), up = STORES.filter((s, i) => upDay(i) !== 'm'), inv = up.reduce((a, s) => a + s.inv, 0), mem = up.reduce((a, s) => a + s.mem, 0), dp = dupPending(), rq = pendingReqs();
    const todo = (n, txt, btn, c) => `<div class="todo${n ? ' w' : ' s'}"><b>${n || '✓'}</b><div>${txt}<br><button class="lk" onclick="go('${c}')">${btn}</button></div></div>`;
    return crumb('CRM Hub') + head('Tổng quan', 'Khách của Kite và Tiktak gom về một nơi. Số liệu đến hết 03/12/2026.') + `
    <div class="grid g4">
      <div class="kpi info click" onclick="go('C6')"><div class="k-l">Tổng khách</div><div class="k-v">48.215</div><div class="k-s">+1.204 trong 7 ngày</div></div>
      <div class="kpi vio click" onclick="S.filt=Object.assign(S.filt,{unit:'both'});go('C6')"><div class="k-l">Khách dùng cả Kite và Tiktak</div><div class="k-v">3.912</div><div class="k-s">8,1% tổng khách</div></div>
      <div class="kpi ok click" onclick="go('M1')"><div class="k-l">Thành viên app</div><div class="k-v">6.480</div><div class="k-s">13,4% khách đã cài app</div></div>
      <div class="kpi click" onclick="go('C5')"><div class="k-l">Hoá đơn 03/12 khớp thành viên</div><div class="k-v">${fmt(mem)}</div><div class="k-s">trên ${fmt(inv)} hoá đơn đã nạp (${up.length}/${STORES.length} cửa hàng)</div></div>
    </div>
    <div class="grid mt16" style="grid-template-columns:1.5fr 1fr">
      <div class="card"><h3>Khách mới theo tuần</h3>
        <div class="vbars">${[620, 710, 690, 840, 910, 1020, 1204].map((v, i) => `<div class="${i === 6 ? 'cur' : ''}"><span>${fmt(v)}</span><i style="height:${v / 9}px"></i><span>T${i + 43}</span></div>`).join('')}</div></div>
      <div class="card"><h3>Việc cần làm hôm nay</h3>
        ${todo(miss.length, miss.length ? `cửa hàng chưa nạp file hoá đơn ngày 03/12: ${miss.map(i => STORES[i].n.replace('Kite · ', '')).join(', ')}` : 'Tất cả cửa hàng đã nạp file ngày 03/12', miss.length ? 'Nạp file còn thiếu' : 'Xem bảng nạp file', 'C4')}
        ${todo(dp, dp ? 'cặp khách nghi trùng chờ xét' : 'Không còn cặp khách nghi trùng', dp ? 'Xét khách trùng' : 'Xem đã xét', 'C8')}
        ${todo(rq, rq ? 'yêu cầu bổ sung điểm chờ duyệt' : 'Không còn yêu cầu bổ sung điểm', 'Mở yêu cầu bổ sung điểm', 'M4')}
      </div>
    </div>
    <div class="card mt16"><h3>Khách theo đơn vị</h3>
      <div class="hb click" onclick="S.filt.unit='kite';go('C6')"><span>Mua ở Kite</span><div class="bar"><i style="width:74%;background:#A87650"></i></div><b class="num">39.552</b></div>
      <div class="hb click" onclick="S.filt.unit='tt';go('C6')"><span>Dùng Tiktak</span><div class="bar"><i style="width:24%;background:#0F766E"></i></div><b class="num">12.575</b></div>
      <div class="hb click" onclick="S.filt.unit='both';go('C6')"><span>Dùng cả hai</span><div class="bar"><i style="width:8%;background:#8128C3"></i></div><b class="num">3.912</b></div>
    </div>`; } });

/* ---------- Nạp danh sách khách ---------- */
const SRC = { kite: ['iPOS CRM (khách cũ của Kite)', 'File Excel nội bộ'], tt: ['Danh sách khách Tiktak', 'File Excel nội bộ'] };
const IMPF = { kite: { f: 'khach-kite-bo-sung-12-2026.xlsx', rows: 12480, nw: 10315, mg: 1587, mgx: '402 khách đã có ở Tiktak', dup: 3, err: 575, e1: 409, e2: 166 },
  tt: { f: 'khach-tiktak-bo-sung-12-2026.xlsx', rows: 3240, nw: 2611, mg: 412, mgx: '398 khách đã có ở Kite', dup: 3, err: 214, e1: 151, e2: 63 } };
const IMP0 = [{ at: '28/11/2026 10:14', u: 'tt', f: 'khach-tiktak-2026.xlsx', rows: 9120, nw: 7904, mg: 1102, err: 114, by: 'Trần Minh Đức' },
  { at: '27/11/2026 16:40', u: 'kite', f: 'ipos-crm-export.xlsx', rows: 39806, nw: 39311, mg: 0, err: 495, by: 'Nguyễn Thu Hà' }];
scr({ code: 'C2', sys: 'web', grp: 'CRM Hub (web)', name: 'Nạp danh sách khách', f: ['F1'],
  render: () => { const im = S.imp;
    return crumb(['CRM Hub', 'C1'], 'Nạp danh sách khách') + head('Nạp danh sách khách', 'Nạp file Excel danh sách khách của từng đơn vị. Trùng SĐT với khách đã có thì hệ thống tự gộp.', `<button class="btn btn-o" onclick="toast('Đã tải mau-danh-sach-khach.xlsx','i')">Tải file mẫu</button>`) + `
    <div class="steps"><div class="on"><i>1</i>Chọn file</div><div><i>2</i>Xem trước và xác nhận</div><div><i>3</i>Xong</div></div>
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start">
      <div class="card">
        <div class="grid g2"><div class="fld"><label>Đơn vị</label><select class="inp" onchange="S.imp.unit=this.value;S.imp.src=SRC[this.value][0];render()"><option value="kite" ${im.unit === 'kite' ? 'selected' : ''}>Kite Coffee</option><option value="tt" ${im.unit === 'tt' ? 'selected' : ''}>Tiktak Co-working</option></select></div>
        <div class="fld"><label>Nguồn dữ liệu</label><select class="inp" onchange="S.imp.src=this.value">${SRC[im.unit].map(x => `<option ${im.src === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div></div>
        <div class="dz" onclick="S.imp.done=false;go('C3')"><span class="ic">${IC.up}</span><b>Kéo file vào đây hoặc bấm để chọn</b><span>.xlsx hoặc .csv, tối đa 50.000 dòng mỗi file</span></div>
      </div>
      <div class="card"><h3>Cột trong file</h3>
        <dl class="dl" style="grid-template-columns:110px 1fr"><dt>Bắt buộc</dt><dd>Họ tên, SĐT</dd><dt>Nên có</dt><dd>Email, ngày sinh, giới tính</dd><dt>Nếu có</dt><dd>Ngày mua gần nhất, tổng chi tiêu</dd></dl>
        <p class="small muted mt16 mb0">SĐT được chuẩn hoá về dạng 0xxx xxx xxx (bỏ +84, dấu cách, dấu chấm).</p></div>
    </div>
    <h3 class="mt24" style="font-size:16px;font-weight:600">Các lần nạp gần đây</h3>
    <div class="tbl"><table><thead><tr><th>Thời gian</th><th>Đơn vị</th><th>File</th><th class="num">Dòng</th><th class="num">Khách mới</th><th class="num">Gộp với khách có sẵn</th><th class="num">Lỗi</th><th>Người nạp</th></tr></thead><tbody>
      ${(im.hist || []).concat(IMP0).map(h => `<tr><td>${h.at}</td><td>${uTag(h.u)}</td><td>${h.f}</td><td class="num">${fmt(h.rows)}</td><td class="num">${fmt(h.nw)}</td><td class="num">${fmt(h.mg)}</td><td class="num">${fmt(h.err)}</td><td>${h.by}</td></tr>`).join('')}
    </tbody></table></div>`; } });

function impConfirm() {
  const u = S.imp.unit, x = IMPF[u];
  S.imp.done = true;
  S.imp.hist = [{ at: '04/12/2026 09:41', u, f: x.f, rows: x.rows, nw: x.nw, mg: x.mg, err: x.err, by: APPROVER[u][0] }].concat(S.imp.hist || []);
  render();
}
scr({ code: 'C3', sys: 'web', grp: 'CRM Hub (web)', name: 'Nạp danh sách khách · xem trước', f: ['F1', 'F5'], nav: 'C2',
  render: () => { const u = S.imp.unit, x = IMPF[u], ok = x.nw + x.mg + x.dup, done = S.imp.done;
    return crumb(['CRM Hub', 'C1'], ['Nạp danh sách khách', 'C2'], done ? 'Xong' : 'Xem trước') + head(done ? 'Đã nạp: ' + x.f : 'Xem trước: ' + x.f, `${UN[u]} · nguồn ${esc(S.imp.src)} · ${fmt(x.rows)} dòng`) + `
    <div class="steps"><div class="done"><i>✓</i>Chọn file</div><div class="${done ? 'done' : 'on'}"><i>${done ? '✓' : 2}</i>Xem trước và xác nhận</div><div class="${done ? 'on' : ''}"><i>3</i>Xong</div></div>
    ${done ? `<div class="al s"><b>Đã nạp ${fmt(ok)} khách vào CRM</b>${fmt(x.nw)} khách mới, ${fmt(x.mg)} khách gộp vào hồ sơ có sẵn, ${x.dup} cặp nghi trùng đưa vào hàng chờ xét. ${fmt(x.err)} dòng lỗi đã bỏ qua.</div>` : ''}
    <div class="grid g4">
      <div class="kpi ok"><div class="k-l">Khách mới</div><div class="k-v">${fmt(x.nw)}</div><div class="k-s">SĐT chưa có trong hệ thống</div></div>
      <div class="kpi vio"><div class="k-l">Gộp với khách có sẵn</div><div class="k-v">${fmt(x.mg)}</div><div class="k-s">trùng SĐT, gồm ${x.mgx}</div></div>
      <div class="kpi warn"><div class="k-l">Nghi trùng, chờ xét</div><div class="k-v">${x.dup}</div><div class="k-s">khác SĐT, trùng tên + email hoặc ngày sinh</div></div>
      <div class="kpi bad"><div class="k-l">Dòng lỗi, bỏ qua</div><div class="k-v">${fmt(x.err)}</div><div class="k-s">SĐT sai ${x.e1} · thiếu SĐT ${x.e2}</div></div>
    </div>
    ${done ? `<div class="row mt24"><button class="btn btn-g" onclick="S.imp.done=false;go('C2')">Nạp file khác</button><span class="sp"></span><button class="btn btn-o" onclick="S.c8tab='wait';go('C8')">Xét ${x.dup} cặp nghi trùng</button><button class="btn btn-p" onclick="S.filt=Object.assign(S.filt,{unit:'${u}',app:'any',last:'any',spend:false,bday:false,cross:false});S.q='';go('C6')">Xem danh sách khách</button></div>`
    : `<div class="row mt24" style="margin-bottom:10px"><h3 style="margin:0;font-size:16px;font-weight:600">Dòng lỗi (${fmt(x.err)})</h3><span class="sp"></span><button class="btn btn-o btn-sm" onclick="toast('Đã tải ${x.f.replace('.xlsx', '')}-dong-loi.xlsx. Sửa xong nạp lại file này.','i')">Tải file lỗi</button></div>
    <div class="tbl"><table><thead><tr><th>Dòng</th><th>Họ tên</th><th>SĐT trong file</th><th>Lỗi</th></tr></thead><tbody>
      <tr><td>14</td><td>Nguyễn Văn Hùng</td><td>091234567</td><td><span class="tag r">SĐT thiếu số (9 số)</span></td></tr>
      <tr><td>88</td><td>Lý Thu Hằng</td><td>—</td><td><span class="tag r">Thiếu SĐT</span></td></tr>
      <tr><td>203</td><td>Trịnh Bảo Ngọc</td><td>+84 24 3999 1234</td><td><span class="tag r">Số máy bàn</span></td></tr>
      <tr><td>1.176</td><td>Mai Anh Tuấn</td><td>0123 456 789</td><td><span class="tag r">Đầu số cũ, chưa chuyển 10 số</span></td></tr>
    </tbody></table></div>
    <div class="row mt24"><button class="btn btn-g" onclick="go('C2')">Chọn file khác</button><span class="sp"></span><button class="btn btn-p" onclick="impConfirm()">Xác nhận nạp ${fmt(ok)} dòng hợp lệ</button></div>`}`; } });

/* ---------- Nạp hoá đơn hằng ngày ---------- */
const STORES = [
  { n: 'Kite · Nguyễn Trãi', u: 'kite', st: 'ooooooo', f: 'hoa-don-kite-nguyen-trai-03-12.xlsx', at: '08:42 04/12', inv: 642, tot: 52180000, mem: 301, pts: 489360, ph: 117, off: 37,
    rows: [['KNT-031226-0412', '08:15', '0912 345 678', 'Phạm Thu Trang', 85000, 85000, '', 1700], ['KNT-031226-0418', '08:31', '0868 230 441', 'Hoàng Gia Huy', 59000, 59000, '', 1180],
      ['KNT-031226-0433', '09:02', '0976 450 318', 'Võ Thanh Tùng', 45000, 45000, '', 'nm'], ['KNT-031226-0440', '09:10', '', '', 120000, 120000, '', 'np'],
      ['KNT-031226-0457', '09:48', '0977 118 640', 'Đỗ Khánh Linh', 78000, 48000, 'p:30000', 960], ['KNT-031226-0471', '10:20', '0903 112 908', 'Nguyễn Minh Anh', 78000, 39000, 'o:Mua 1 tặng 1 Cà phê muối', 780]] },
  { n: 'Kite · Láng Hạ', u: 'kite', st: 'oooolom', f: 'hoa-don-kite-lang-ha-03-12.xlsx', inv: 418, tot: 33860000, mem: 176, pts: 285120, ph: 84, off: 21,
    rows: [['KLH-031226-0162', '17:05', '0903 112 908', 'Nguyễn Minh Anh', 95000, 95000, '', 1900, 'Tự đóng yêu cầu bổ sung điểm của khách'], ['KLH-031226-0170', '17:22', '0971 226 309', 'Lưu Minh Châu', 64000, 64000, '', 'nm'],
      ['KLH-031226-0175', '17:40', '', '', 52000, 52000, '', 'np']] },
  { n: 'Kite · Cầu Giấy', u: 'kite', st: 'oooooom', f: 'hoa-don-kite-cau-giay-03-12.xlsx', inv: 276, tot: 21940000, mem: 112, pts: 178080, ph: 61, off: 12,
    rows: [['KCG-031226-0088', '08:50', '0983 402 115', 'Trịnh Hải Nam', 64000, 64000, '', 1280], ['KCG-031226-0102', '09:30', '0961 118 245', 'Mạc Văn Toàn', 45000, 45000, '', 'nm'], ['KCG-031226-0110', '10:05', '', '', 90000, 90000, '', 'np']] },
  { n: 'Tiktak 1', u: 'tt', st: 'ooooooo', f: 'hoa-don-tiktak-co-so-1-03-12.xlsx', at: '08:20 04/12', inv: 64, tot: 14520000, mem: 29, pts: 201300, ph: 18, off: 6,
    rows: [['TT1-031226-011', '08:05', '0962 330 718', 'Ngô Thảo Vy', 180000, 180000, '', 5400, 'Day Pass · 3%'], ['TT1-031226-014', '09:10', '0939 515 024', 'Phạm Gia Bảo', 2400000, 2400000, '', 24000, 'Gói tháng · 1%'],
      ['TT1-031226-021', '15:30', '0915 662 870', 'Vũ Hoài An', 180000, 0, 'o:Tặng 1 Day Pass cho khách Kite', 0], ['TT1-031226-024', '16:10', '', '', 400000, 400000, '', 'np']] },
  { n: 'Tiktak 2', u: 'tt', st: 'oolnooo', f: 'hoa-don-tiktak-co-so-2-03-12.xlsx', at: '08:55 04/12', inv: 41, tot: 8960000, mem: 17, pts: 118200, ph: 12, off: 3,
    rows: [['TT2-031226-007', '09:00', '0916 774 230', 'Hồ Ngọc Mai', 100000, 100000, '', 3000, 'Half-day Pass · 3%'], ['TT2-031226-009', '13:15', '', '', 180000, 180000, '', 'np']] }
];
const upDay = i => (S.up || []).includes(i) ? 'l' : STORES[i].st.slice(-1);
const missing = () => STORES.map((s, i) => i).filter(i => upDay(i) === 'm');
const byOf = i => APPROVER[STORES[i].u][0];
function upStore(i) {
  if (upDay(i) !== 'm') { S.c5 = i; return go('C5'); }
  S.up = (S.up || []).concat(i); S.c5 = i;
  if (i === 1 && !S.reqDone.r1) { S.reqDone.r1 = 'ok'; S.reqWhy.r1 = 'Tự khớp khi cửa hàng nạp file'; S.ptsAdj['Nguyễn Minh Anh'] = (S.ptsAdj['Nguyễn Minh Anh'] || 0) + 1900; }
  toast(`Đã nạp ${STORES[i].f}. ${fmt(STORES[i].mem)} hoá đơn khớp thành viên.`); go('C5');
}
scr({ code: 'C4', sys: 'web', grp: 'CRM Hub (web)', name: 'Nạp hoá đơn hằng ngày', f: ['F2', 'F13'],
  render: () => { const miss = missing();
    return crumb(['CRM Hub', 'C1'], 'Nạp hoá đơn hằng ngày') + head('Nạp hoá đơn hằng ngày', 'Mỗi cửa hàng nạp file hoá đơn của ngày hôm trước, trước 9:00. Hoá đơn có SĐT thành viên được cộng điểm tự động.', `<button class="btn btn-o" onclick="toast('Đã tải mau-hoa-don.xlsx','i')">Tải file mẫu</button>`) + `
    ${miss.length ? `<div class="al w"><b>${miss.length} cửa hàng chưa nạp file ngày 03/12</b>${miss.map(i => STORES[i].n).join(' và ')}. Khách mua ở ${miss.length > 1 ? 'các' : ''} cửa hàng này chưa được cộng điểm.</div>` : '<div class="al s"><b>Đủ file ngày 03/12</b>Tất cả cửa hàng đã nạp. Điểm dùng được từ 12:00 hôm nay.</div>'}
    <div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start">
      <div class="card"><h3>7 ngày gần nhất</h3>
        <table class="cal"><thead><tr><th>Cửa hàng</th>${['27/11', '28/11', '29/11', '30/11', '01/12', '02/12', '03/12'].map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>
        ${STORES.map((s, i) => `<tr><td>${s.n}</td>${(s.st.slice(0, 6) + upDay(i)).split('').map((c, k) => `<td><span class="cell ${c === 'o' ? 'ok' : c === 'l' ? 'late' : c === 'n' ? 'na' : 'miss'}${k === 6 ? ' click' : ''}" ${k === 6 ? `onclick="upStore(${i})" title="${c === 'm' ? 'Nạp file' : 'Xem kết quả'}"` : ''}>${c === 'o' ? '✓' : c === 'l' ? 'trễ' : c === 'n' ? 'nghỉ' : '✕'}</span></td>`).join('')}</tr>`).join('')}
        </tbody></table>
        <p class="small muted mb0 mt16"><span class="cell ok">✓</span> đã nạp đúng hạn &nbsp; <span class="cell late">trễ</span> nạp sau 9:00 &nbsp; <span class="cell miss">✕</span> chưa nạp &nbsp; <span class="cell na">nghỉ</span> cửa hàng báo nghỉ</p>
      </div>
      <div class="card"><h3>Nạp file</h3>
        ${miss.length ? miss.map(i => `<div class="dz" style="margin-bottom:10px" onclick="upStore(${i})"><span class="ic">${IC.up}</span><b>${STORES[i].f}</b><span>Bấm để nạp file ngày 03/12 của ${STORES[i].n}</span></div>`).join('')
          : `<div class="dz" onclick="toast('Tất cả cửa hàng đã nạp file ngày 03/12.','i')"><span class="ic">${IC.up}</span><b>Kéo file hoá đơn vào đây</b><span>Một hoặc nhiều file .xlsx. Cửa hàng và ngày lấy từ file.</span></div>`}
        <p class="small muted mt16 mb0">Cột cần có: số hoá đơn, giờ, cửa hàng, SĐT khách, tổng tiền, phần trả bằng tiền, mã ưu đãi đã dùng, từng món hoặc dịch vụ trong hoá đơn. Tiktak thêm cột loại dịch vụ (lẻ hay gói tháng).</p>
      </div>
    </div>`; } });

const c5Pts = r => typeof r[7] === 'number' ? `<b>+${fmt(r[7])}</b>` : r[7] === 'nm' ? '<span class="tag">Chưa là thành viên</span>' : '<span class="tag o">Không tích được</span>';
const c5Of = x => !x ? '—' : x[0] === 'p' ? `<span class="tag b">Dùng ${fmt(+x.slice(2))} điểm</span>` : `<span class="tag v">${esc(x.slice(2))}</span>`;
scr({ code: 'C5', sys: 'web', grp: 'CRM Hub (web)', name: 'Kết quả nạp hoá đơn · cộng điểm tự động', f: ['F2', 'F13', 'F10'], nav: 'C4',
  render: () => { const ups = STORES.map((s, i) => i).filter(i => upDay(i) !== 'm'), i = ups.includes(S.c5) ? S.c5 : ups[0], s = STORES[i], np = s.inv - s.mem - s.ph, late = (S.up || []).includes(i);
    return crumb(['CRM Hub', 'C1'], ['Nạp hoá đơn hằng ngày', 'C4'], 'Kết quả') + head('Đã nạp: ' + s.f, `${s.n} · ngày bán 03/12/2026 · nạp lúc ${late ? '09:41 04/12' : s.at} bởi ${byOf(i)}`) + `
    <div class="tabs">${ups.map(k => `<button class="${k === i ? 'on' : ''}" onclick="S.c5=${k};render()">${STORES[k].n}</button>`).join('')}</div>
    <div class="grid g4">
      <div class="kpi"><div class="k-l">Hoá đơn</div><div class="k-v">${fmt(s.inv)}</div><div class="k-s">Tổng ${money(s.tot)}</div></div>
      <div class="kpi ok"><div class="k-l">Khớp thành viên, đã cộng điểm</div><div class="k-v">${fmt(s.mem)}</div><div class="k-s">+${fmt(s.pts)} điểm · dùng được từ 12:00 04/12</div></div>
      <div class="kpi info"><div class="k-l">Có SĐT, chưa là thành viên</div><div class="k-v">${fmt(s.ph)}</div><div class="k-s">ghi vào lịch sử mua trong CRM</div></div>
      <div class="kpi warn"><div class="k-l">Không có SĐT</div><div class="k-v">${fmt(np)}</div><div class="k-s">${pct(np, s.inv)} hoá đơn · không tích được điểm</div></div>
    </div>
    ${np / s.inv > .25 ? `<div class="al w mt16"><b>${pct(np, s.inv)} hoá đơn không có SĐT</b>Nhắc thu ngân ${s.n} hỏi SĐT khách khi thanh toán để khách được tích điểm.</div>` : ''}
    <div class="row" style="margin:16px 0 10px"><h3 style="margin:0;font-size:16px;font-weight:600">Hoá đơn trong file</h3><span class="sp"></span><span class="small muted">${s.off} hoá đơn có dùng ưu đãi hoặc điểm</span></div>
    <div class="tbl"><table><thead><tr><th>Số hoá đơn</th><th>Giờ</th><th>SĐT</th><th>Khách</th><th class="num">Tổng tiền</th><th class="num">Trả bằng tiền</th><th>Ưu đãi, điểm đã dùng</th><th class="num">Điểm cộng</th></tr></thead><tbody>
      ${s.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2] || '—'}</td><td>${r[3] ? r[3] + (r[8] ? `<div class="small muted">${r[8]}</div>` : '') : '<span class="muted">Không có SĐT</span>'}</td><td class="num">${money(r[4])}</td><td class="num">${money(r[5])}</td><td>${c5Of(r[6])}</td><td class="num">${c5Pts(r)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="small muted mt8">Điểm tính trên phần trả bằng tiền, trước VAT. Kite 2%; Tiktak 3% dịch vụ lẻ, 1% gói tháng. 1 điểm = 1đ.</p>`; } });

/* ---------- Danh sách khách + bộ lọc ---------- */
const UNITN = { all: 48215, kite: 39552, tt: 12575, both: 3912 };
const APPF = { any: 1, act: .134398, none: .865602, idle: .021155 };
const LASTF = { any: 1, '30': .52, '60': .7923, '90': .85, o30: .48, o60: .20682, o90: .15 };
const LASTL = { any: 'Bất kỳ', '30': 'Trong 30 ngày', '60': 'Trong 60 ngày', '90': 'Trong 90 ngày', o30: 'Quá 30 ngày chưa mua', o60: 'Quá 60 ngày chưa mua', o90: 'Quá 90 ngày chưa mua' };
const lastOk = (d, k) => { if (k === 'any') return true; const n = lastDays(d), m = +k.replace('o', ''); return k[0] === 'o' ? n > m : n <= m; };
function filtCus() {
  const f = S.filt, q = (S.q || '').trim().toLowerCase(), qd = digits(S.q);
  return CUS.filter(c => (f.unit === 'all' || (f.unit === 'both' ? c.u.length === 2 : c.u.includes(f.unit)))
    && (f.app === 'any' || (f.app === 'act' ? c.app !== 'none' : c.app === f.app)) && lastOk(c.last, f.last)
    && (!f.spend || c.sp >= 2000000) && (!f.bday || /\/12$/.test(c.bd)) && (!f.cross || CROSS_OK.includes(c.id))
    && (!q || c.n.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || (qd.length >= 3 && digits(c.p).includes(qd))));
}
function filtTotal() {
  const f = S.filt; let t = UNITN[f.unit] * APPF[f.app] * LASTF[f.last];
  if (f.spend) t *= .29; if (f.bday) t *= .078428;
  if (f.cross) t = f.app === 'none' ? 0 : t * (f.app === 'any' ? .1064 : .7917);
  return Math.round(t);
}
function filtDesc() {
  const f = S.filt, p = [{ all: 'Kite và Tiktak', kite: 'Kite', tt: 'Tiktak', both: 'dùng cả Kite và Tiktak' }[f.unit]];
  if (f.app !== 'any') p.push({ act: 'đã cài app', none: 'chưa cài app', idle: 'không mở app 60 ngày' }[f.app]);
  if (f.last !== 'any') p.push(LASTL[f.last].toLowerCase());
  if (f.spend) p.push('chi tiêu từ 2 triệu'); if (f.bday) p.push('sinh nhật tháng 12'); if (f.cross) p.push('đồng ý nhận ưu đãi chéo');
  return p.join(' · ');
}
function segOpen() {
  const f = S.filt, home = S.unit === 'Tiktak Co-working' ? 'tt' : 'kite';
  const u = f.cross ? (f.unit === 'kite' ? 'tt' : f.unit === 'tt' ? 'kite' : home) : f.unit === 'tt' || f.unit === 'kite' ? f.unit : home;
  S.segDraft = { name: 'Khách ' + filtDesc(), n: filtTotal(), desc: filtDesc(), u, cross: f.cross }; S.dlg = 'seg'; render();
}
function setF(k, v) { S.filt[k] = typeof v === 'boolean' ? !S.filt[k] : v; render(); }
const chipf = (k, v, l) => `<span class="chipf${S.filt[k] === v ? ' on' : ''}" onclick="setF('${k}','${v}')">${l}</span>`;
const chipb = (k, l) => `<span class="chipf${S.filt[k] ? ' on' : ''}" onclick="setF('${k}',true)">${l}</span>`;
scr({ code: 'C6', sys: 'web', grp: 'CRM Hub (web)', name: 'Danh sách khách + bộ lọc', f: ['F3', 'F4'],
  render: () => { const list = filtCus(), tot = filtTotal(), q = (S.q || '').trim();
    return crumb(['CRM Hub', 'C1'], 'Khách hàng') + head('Khách hàng', 'Khách của Kite và Tiktak, đã gộp trùng theo SĐT.', `<button class="btn btn-o" onclick="toast('Đã xuất danh-sach-khach.xlsx (${fmt(tot)} khách).','i')">Xuất Excel</button>`) + `
    ${S.segFrom === 'R2' ? `<div class="al i"><b>Đang chọn tập khách cho campaign</b>Lọc xong, bấm “Lưu thành tập khách” rồi “Dùng cho campaign đang tạo”. <button class="lk" onclick="S.segFrom='';go('R2')">Quay lại campaign</button></div>` : ''}
    <div class="card" style="margin-bottom:16px">
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><span class="small muted" style="width:120px">Đơn vị</span>${chipf('unit', 'all', 'Tất cả')}${chipf('unit', 'kite', 'Kite')}${chipf('unit', 'tt', 'Tiktak')}${chipf('unit', 'both', 'Dùng cả hai')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><span class="small muted" style="width:120px">App thành viên</span>${chipf('app', 'any', 'Tất cả')}${chipf('app', 'act', 'Đã cài app')}${chipf('app', 'none', 'Chưa cài app')}${chipf('app', 'idle', 'Không mở app 60 ngày')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><span class="small muted" style="width:120px">Mua gần nhất</span>${Object.keys(LASTL).map(k => chipf('last', k, LASTL[k])).join('')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px"><span class="small muted" style="width:120px">Khác</span>${chipb('spend', 'Tổng chi tiêu từ 2.000.000đ')}${chipb('bday', 'Sinh nhật trong tháng 12')}${chipb('cross', 'Đồng ý nhận ưu đãi chéo')}</div>
    </div>
    <div class="row" style="margin-bottom:12px"><div class="srch" style="width:300px">${IC.search}<input id="cq" class="inp" placeholder="Tìm theo tên, SĐT, mã khách" value="${esc(S.q)}" oninput="S.q=this.value;render()"></div><span class="sp"></span><span>${q ? `<b>${list.length}</b> khách khớp từ khoá` : `<b>${fmt(tot)}</b> khách khớp`}</span><button class="btn btn-p" ${tot ? '' : 'disabled'} onclick="segOpen()">Lưu thành tập khách</button></div>
    <div class="tbl"><table><thead><tr><th>Mã khách</th><th>Họ tên</th><th>SĐT</th><th>Đơn vị</th><th>App</th><th>Mua gần nhất</th><th class="num">Tổng chi tiêu</th><th class="num">Điểm</th></tr></thead><tbody>
    ${list.length ? list.map(c => `<tr class="click" onclick="S.cus='${c.id}';S.split=false;go('C7')"><td>${c.id}</td><td><b style="font-weight:500">${c.n}</b></td><td>${c.p}</td><td>${c.u.map(uTag).join(' ')}</td><td>${appTag(c.app)}</td><td>${c.last}</td><td class="num">${money(c.sp)}</td><td class="num">${c.app === 'none' ? '—' : fmt(ptsOf(c.n, c.pts))}</td></tr>`).join('') : `<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">Không có khách khớp. Bỏ bớt điều kiện lọc hoặc từ khoá.</td></tr>`}
    </tbody></table></div>${segDialog()}`; } });

/* ---------- Hồ sơ khách ---------- */
const TR_BUY = [['03/12 08:15', 'kite', 'Nguyễn Trãi', 85000, '', 1700, 'Dùng được từ 12:00 04/12'], ['01/12 13:30', 'tt', 'Tiktak 1 · phòng họp 2 giờ', 400000, 'p:30000', 11100],
  ['29/11 10:00', 'tt', 'Tiktak 1 · gói tháng', 1200000, '', 12000], ['28/11 09:05', 'kite', 'Nguyễn Trãi', 64000, 'p:20000', 880],
  ['25/11 08:40', 'kite', 'Nguyễn Trãi', 64000, '', 1280, 'Bổ sung từ ảnh hoá đơn'], ['24/11 14:12', 'tt', 'Tiktak 1 · Day Pass', 180000, '', 5400]];
function buysOf(c) {
  if (c.id === 'KH-000101') return TR_BUY;
  const st = { kite: ['Nguyễn Trãi', 'Láng Hạ', 'Cầu Giấy'], tt: ['Tiktak 1', 'Tiktak 2'] }, amt = { kite: [59000, 45000, 78000], tt: [180000, 400000, 100000] }, [dd, mm] = c.last.split('/').map(Number);
  return [0, 1, 2].map(i => { const u = c.u[i % c.u.length], d = new Date(Date.UTC(2026, mm - 1, dd - i * 9)), a = amt[u][i];
    return [`${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`, u, st[u][i % st[u].length], a, '', c.app === 'none' ? 0 : Math.round(a * (u === 'kite' ? .02 : .03))]; });
}
const SRCN = { kite: ['K', 'iPOS CRM Kite', 'nạp 27/11/2026'], tt: ['T', 'Danh sách khách Tiktak', 'nạp 28/11/2026'] };
function doSplit(id) {
  if (!S.splitSrc) { S.splitErr = 'Chọn nguồn thuộc về người khác.'; return render(); }
  if (!S.splitWhy.trim()) { S.splitErr = 'Ghi lý do tách để người sau hiểu.'; return render(); }
  S.splitDone[id] = { src: S.splitSrc, why: S.splitWhy.trim(), at: '04/12/2026 09:41' }; S.split = false; S.splitErr = '';
  toast('Đã tách thành 2 hồ sơ. Ghi lại trong lịch sử gộp/tách.'); render();
}
scr({ code: 'C7', sys: 'web', grp: 'CRM Hub (web)', name: 'Hồ sơ khách', f: ['F3', 'F5'], nav: 'C6',
  render: () => { const c = CUS.find(x => x.id === S.cus) || CUS[0], tr = c.id === 'KH-000101', sp = S.splitDone[c.id], srcs = c.u.filter(u => !sp || u !== sp.src);
    const mi = MEMS.findIndex(m => digits(m[1]) === digits(c.p)), offs = tr ? myOffers() : [], bal = ptsOf(c.n, c.pts), buys = buysOf(c);
    return crumb(['CRM Hub', 'C1'], ['Khách hàng', 'C6'], c.n) + `
    <div class="pf-head"><span class="pf-av">${initials(c.n)}</span><div style="flex:1"><h1>${c.n}</h1><div class="pf-tags">${srcs.map(uTag).join(' ')} ${appTag(c.app)}${CROSS_OK.includes(c.id) && (!tr || S.consent.cross) ? '<span class="tag v">Đồng ý nhận ưu đãi chéo</span>' : ''}<span class="muted small">${c.id}</span></div></div>
      ${mi >= 0 ? `<button class="btn btn-o" onclick="S.mem=${mi};go('M3')">Xem thành viên app</button>` : ''}${c.u.length === 2 && !sp ? `<button class="btn btn-o" onclick="S.split=true;S.splitSrc='';S.splitWhy='';S.splitErr='';render()">Tách hồ sơ</button>` : ''}</div>
    ${sp ? `<div class="al i"><b>Đã tách nguồn ${SRCN[sp.src][1]} sang hồ sơ mới</b>${sp.at} · lý do: ${esc(sp.why)}. <button class="lk" onclick="delete S.splitDone['${c.id}'];toast('Đã gộp lại như cũ.','i');render()">Hoàn tác</button></div>` : ''}
    <div class="mini" style="margin-bottom:16px"><div><span>Tổng chi tiêu</span><b>${money(c.sp)}</b></div><div><span>Số lần mua</span><b>${tr ? 58 : Math.max(3, Math.round(c.sp / 80000))}</b></div><div><span>Điểm dùng được</span><b>${c.app === 'none' ? '—' : fmt(bal)}</b></div><div><span>Ưu đãi chưa dùng</span><b>${offs.filter(o => !o.used).length}</b></div></div>
    <div class="pf-cols">
      <div><div class="card"><h3>Lịch sử mua</h3><div class="tbl"><table><thead><tr><th>Ngày</th><th>Đơn vị</th><th>Cửa hàng</th><th class="num">Tiền</th><th>Ưu đãi, điểm</th><th class="num">Điểm cộng</th></tr></thead><tbody>
        ${buys.map(b => `<tr><td>${b[0]}</td><td>${uTag(b[1])}</td><td>${b[2]}</td><td class="num">${money(b[3])}</td><td>${c5Of(b[4])}</td><td class="num">${b[5] ? '+' + fmt(b[5]) : '—'}${b[6] ? `<div class="small muted">${b[6]}</div>` : ''}</td></tr>`).join('')}
      </tbody></table></div></div>
      ${tr ? `<div class="card"><h3>Biến động điểm gần đây</h3>${me().hist.slice(0, 5).map(h => `<div class="sumrow"><span>${esc(h.t)}<div class="small muted">${esc(h.d)}</div></span><b class="num" style="color:${h.a < 0 ? 'var(--error-ink)' : 'inherit'}">${h.a > 0 ? '+' : ''}${fmt(h.a)}</b></div>`).join('')}</div>` : ''}</div>
      <div>
        <div class="card"><h3>Thông tin</h3><dl class="dl" style="grid-template-columns:110px 1fr"><dt>SĐT</dt><dd>${c.p}</dd><dt>Email</dt><dd>${EMAIL[c.id] || '—'}</dd><dt>Ngày sinh</dt><dd>${tr ? TR.dob : c.bd}</dd><dt>App</dt><dd>${tr ? 'Cài 12/11/2026 · mở gần nhất hôm nay' : { act: 'Đã cài app', idle: 'Đã cài, không mở 60 ngày', none: 'Chưa cài app' }[c.app]}</dd></dl></div>
        <div class="card"><h3>Hồ sơ gộp từ ${srcs.length} nguồn</h3>
          ${srcs.map((u, i) => `<div class="todo s"><b>${SRCN[u][0]}</b><div>${SRCN[u][1]} · ${SRCN[u][2]}<br><span class="small muted">${i ? 'Tự gộp vì trùng SĐT' : 'SĐT ' + c.p}</span></div></div>`).join('')}</div>
        <div class="card"><h3>Ưu đãi đang có</h3>${offs.length ? offs.map(o => `<div class="vt mt8"><div class="stub ${o.u === 'vng' ? 'kite' : o.u}">${o.u === 'vng' ? 'VNG 360' : UNAME[o.u]}</div><div class="body"><b>${o.t}</b><span>${o.used ? 'Đã dùng' : (o.cross ? 'Ưu đãi chéo · ' : '') + 'đến ' + o.to.slice(0, 5)}</span></div></div>`).join('') : '<p class="muted mb0">Chưa có ưu đãi nào.</p>'}</div>
      </div>
    </div>
    ${S.split ? `<div class="ov"><div class="dlg"><h2>Tách hồ sơ ${c.n}</h2><p class="muted" style="margin-top:-6px">Chọn nguồn thuộc về người khác. Lịch sử mua và điểm của nguồn đó chuyển sang hồ sơ mới.</p>
      ${c.u.map(u => `<div class="pick radio${S.splitSrc === u ? ' on' : ''}" onclick="S.splitSrc='${u}';S.splitErr='';render()"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">${SRCN[u][1]}</b><div class="small muted">${u === 'kite' ? '37 hoá đơn · 52.300 điểm' : '21 hoá đơn · 34.100 điểm'}</div></div></div>`).join('')}
      <div class="fld mt16"><label>Lý do</label><input id="splitWhy" class="inp" placeholder="Ví dụ: hai người khác nhau dùng chung SĐT cũ" value="${esc(S.splitWhy)}" oninput="S.splitWhy=this.value"></div>
      ${S.splitErr ? `<p class="perr">${S.splitErr}</p>` : ''}
      <div class="ft"><button class="btn btn-g" onclick="S.split=false;render()">Huỷ</button><button class="btn btn-p" onclick="doSplit('${c.id}')">Tách hồ sơ</button></div></div></div>` : ''}`; } });

/* ---------- Khách trùng ---------- */
const DUPS = [
  { a: ['Lê Hoàng Yến', '0935 667 120', 'yen.lh@gmail.com', '27/12/1994', 'Kite'], b: ['Lê Hoàng Yến', '0918 220 466', 'yen.lh@gmail.com', '27/12/1994', 'Tiktak'], why: 'Trùng tên, email, ngày sinh. Khác SĐT.' },
  { a: ['Nguyễn Minh Anh', '0903 112 908', '—', '02/05/1998', 'Kite'], b: ['Nguyễn Minh Anh', '0903 112 980', 'minhanh98@outlook.com', '02/05/1998', 'Tiktak'], why: 'Trùng tên, ngày sinh. SĐT lệch 2 số cuối, có thể nhập sai.' },
  { a: ['Trần Bảo', '0988 201 774', 'bao.tq@vng.vn', '—', 'Tiktak'], b: ['Trần Quốc Bảo', '0977 554 120', 'bao.tq@vng.vn', '19/08/1990', 'Kite'], why: 'Trùng email. Tên gần giống.' }
];
const AUTO = [['Phạm Thu Trang', '0912 345 678', '28/11/2026', 'iPOS CRM Kite + Danh sách khách Tiktak'], ['Bùi Ngọc Hân', '0945 771 006', '28/11/2026', 'iPOS CRM Kite + Danh sách khách Tiktak'], ['Đặng Thị Hồng', '0912 870 334', '28/11/2026', 'iPOS CRM Kite + Danh sách khách Tiktak']];
function dupDo(i, v) { S.dupRes[i] = { v, main: S.dupMain }; S.dupMain = 0; toast(v === 'merge' ? 'Đã gộp thành một hồ sơ. Tách lại được trong hồ sơ khách.' : 'Đã đánh dấu là hai người khác nhau.', v === 'merge' ? '' : 'i'); render(); }
scr({ code: 'C8', sys: 'web', grp: 'CRM Hub (web)', name: 'Khách trùng · hàng chờ xét', f: ['F5'],
  render: () => { const t = S.c8tab || 'wait', i = DUPS.findIndex((x, k) => !S.dupRes[k]), d = DUPS[i], doneN = DUPS.length - dupPending(), splits = Object.keys(S.splitDone || {});
    const tab = (k, l) => `<button class="${t === k ? 'on' : ''}" onclick="S.c8tab='${k}';render()">${l}</button>`;
    let body = '';
    if (t === 'wait') body = d ? `<div class="al w"><b>Cặp ${doneN + 1}/${DUPS.length}</b>${d.why}</div>
    <div class="cmp"><div></div><div>Hồ sơ ở ${d.a[4]}</div><div>Hồ sơ ở ${d.b[4]}</div>
      ${['Họ tên', 'SĐT', 'Email', 'Ngày sinh'].map((k, j) => `<div class="k">${k}</div><div class="${d.a[j] === d.b[j] && d.a[j] !== '—' ? 'm' : ''}">${d.a[j]}</div><div class="${d.a[j] === d.b[j] && d.a[j] !== '—' ? 'm' : ''}">${d.b[j]}</div>`).join('')}
    </div>
    <div class="card mt16"><div class="fld mb0"><label>Nếu gộp, dùng SĐT chính</label><select class="inp" style="max-width:320px" onchange="S.dupMain=+this.value"><option value="0" ${S.dupMain === 0 ? 'selected' : ''}>${d.a[1]} (${d.a[4]})</option><option value="1" ${S.dupMain === 1 ? 'selected' : ''}>${d.b[1]} (${d.b[4]})</option></select><div class="hp">SĐT còn lại lưu thành SĐT phụ để vẫn khớp được hoá đơn cũ.</div></div></div>
    <div class="row mt16"><button class="btn btn-o" onclick="dupDo(${i},'diff')">Không phải một người</button><span class="sp"></span><button class="btn btn-p" onclick="dupDo(${i},'merge')">Gộp hai hồ sơ</button></div>`
      : `<div class="card" style="text-align:center;padding:46px"><b style="font-size:16px">Đã xét hết</b><p class="muted mb0">Không còn cặp nghi trùng nào. <button class="lk" onclick="S.c8tab='done';render()">Xem các cặp đã xét</button></p></div>`;
    else if (t === 'done') body = doneN ? `<div class="tbl"><table><thead><tr><th>Cặp</th><th>SĐT</th><th>Kết quả</th><th></th></tr></thead><tbody>${DUPS.map((x, k) => S.dupRes[k] ? `<tr><td><b style="font-weight:500">${x.a[0]}</b> · ${x.b[0]}</td><td>${x.a[1]} · ${x.b[1]}</td><td>${S.dupRes[k].v === 'merge' ? `<span class="tag g">Đã gộp · SĐT chính ${[x.a, x.b][S.dupRes[k].main][1]}</span>` : '<span class="tag">Hai người khác nhau</span>'}</td><td class="num"><button class="lk" onclick="delete S.dupRes[${k}];S.c8tab='wait';render()">Xét lại</button></td></tr>` : '').join('')}</tbody></table></div>`
      : '<div class="card" style="text-align:center;padding:40px"><p class="muted mb0">Chưa xét cặp nào.</p></div>';
    else if (t === 'auto') body = `<p class="muted">Hồ sơ trùng SĐT được gộp tự động khi nạp file. Hiện ${AUTO.length} hồ sơ mới nhất trên tổng 1.587.</p><div class="tbl"><table><thead><tr><th>Khách</th><th>SĐT</th><th>Gộp lúc</th><th>Nguồn</th></tr></thead><tbody>${AUTO.map(a => `<tr${a[0] === TR.n ? ' class="click" onclick="S.cus=\'KH-000101\';go(\'C7\')"' : ''}><td><b style="font-weight:500">${a[0]}</b></td><td>${a[1]}</td><td>${a[2]}</td><td>${a[3]}</td></tr>`).join('')}</tbody></table></div>`;
    else body = `<div class="tbl"><table><thead><tr><th>Khách</th><th>Nguồn đã tách</th><th>Lý do</th><th>Lúc</th></tr></thead><tbody>
      ${splits.map(id => { const c = CUS.find(x => x.id === id), s = S.splitDone[id]; return `<tr class="click" onclick="S.cus='${id}';go('C7')"><td><b style="font-weight:500">${c.n}</b></td><td>${SRCN[s.src][1]}</td><td>${esc(s.why)}</td><td>${s.at}</td></tr>`; }).join('')}
      <tr><td><b style="font-weight:500">Nguyễn Văn Hải</b></td><td>Danh sách khách Tiktak</td><td>Hai người dùng chung SĐT công ty</td><td>30/11/2026 15:20</td></tr>
      <tr><td><b style="font-weight:500">Trần Thị Mai</b></td><td>iPOS CRM Kite</td><td>Gộp nhầm do trùng tên và ngày sinh</td><td>29/11/2026 10:05</td></tr></tbody></table></div>`;
    return crumb(['CRM Hub', 'C1'], 'Khách trùng') + head('Khách trùng', 'Trùng SĐT thì đã tự gộp. Các cặp chờ xét khác SĐT nhưng có dấu hiệu là một người.') + `
    <div class="tabs">${tab('wait', `Chờ xét (${dupPending()})`)}${tab('done', `Đã xét (${doneN})`)}${tab('auto', 'Đã tự gộp (1.587)')}${tab('split', `Đã tách (${2 + splits.length})`)}</div>${body}`; } });

/* ================= RE-MKT ================= */
const MKT = ['LP', 'Lê Phương', 'Marketing · Kite Coffee'];
const HA = ['TH', 'Nguyễn Thu Hà', 'Quản lý đơn vị · Kite Coffee'];
const ST = { run: ['g', 'Đang chạy'], wait: ['o', 'Chờ duyệt'], sched: ['b', 'Đã lên lịch'], draft: ['', 'Bản nháp'], back: ['r', 'Bị trả lại'], pause: ['o', 'Tạm dừng'], done: ['b', 'Đã kết thúc'] };
const stTag = s => `<span class="tag ${ST[s][0]}">${ST[s][1]}</span>`;
const campGo = c => c.st === 'run' || c.st === 'pause' ? 'R7' : c.st === 'wait' || c.st === 'sched' ? 'R6' : c.st === 'done' ? 'R11' : 'R2';
function openCamp(id) {
  const c = campById(id); S.campSel = id;
  if (c.st === 'draft' || c.st === 'back') { S.camp = { id: c.id, name: c.n, unit: c.u, seg: c.seg, offer: c.of, ch: Object.assign({}, c.ch), date: c.date, time: c.time, until: c.until }; S.cErr = ''; }
  if (c.st === 'done') { S.r11m = c.m; S.r11u = 'all'; }
  go(campGo(c));
}
const newCampObj = (u, seg, offer) => ({ id: '', name: '', unit: u || 'kite', seg: seg || '', offer: offer || '', ch: { push: true, zns: !(segById(seg) || {}).cross }, date: '07/12/2026', time: '10:00', until: '31/12/2026' });
function newCamp() { S.camp = newCampObj(S.unit === 'Tiktak Co-working' ? 'tt' : 'kite'); S.cErr = ''; go('R2'); }

scr({ code: 'R1', sys: 'web', grp: 'Re-MKT (web)', name: 'Danh sách campaign', f: ['F6', 'F7'], user: MKT,
  render: () => { const all = camps(), t = S.r1tab || 'all', list = all.filter(c => t === 'all' || c.st === t || (t === 'run' && c.st === 'pause') || (t === 'draft' && c.st === 'back'));
    const cnt = k => all.filter(c => c.st === k || (k === 'run' && c.st === 'pause') || (k === 'draft' && c.st === 'back')).length;
    return crumb('Re-MKT') + head('Campaign', 'Gửi ưu đãi cho một tập khách qua Zalo và thông báo trong app.', `<button class="btn btn-p" onclick="newCamp()">${IC.plus} Tạo campaign</button>`) + `
    <div class="tabs">${[['all', 'Tất cả', all.length], ['run', 'Đang chạy', cnt('run')], ['wait', 'Chờ duyệt', cnt('wait')], ['sched', 'Đã lên lịch', cnt('sched')], ['draft', 'Bản nháp', cnt('draft')], ['done', 'Đã kết thúc', cnt('done')]].map(([k, l, n]) => `<button class="${t === k ? 'on' : ''}" onclick="S.r1tab='${k}';render()">${l} (${n})</button>`).join('')}</div>
    <div class="tbl"><table><thead><tr><th>Campaign</th><th>Đơn vị</th><th>Tập khách</th><th>Ưu đãi</th><th>Thời gian</th><th>Trạng thái</th><th class="num">Đã dùng / đã gửi</th></tr></thead><tbody>
    ${list.length ? list.map(c => `<tr class="click" onclick="openCamp('${c.id}')"><td><b style="font-weight:500">${esc(c.n)}</b>${c.cross ? ' <span class="tag v">Ưu đãi chéo</span>' : ''}</td><td>${uTag(c.u)}</td><td>${esc(c.segn || (segById(c.seg) || {}).name || '—')}</td><td>${esc((offerById(c.of) || {}).t || '—')}</td><td>${c.d}</td><td>${stTag(c.st)}</td><td class="num">${c.sent ? fmt(c.used) + ' / ' + fmt(c.sent) : '—'}</td></tr>`).join('') : '<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">Không có campaign ở mục này.</td></tr>'}
    </tbody></table></div>`; } });

const stepsBar = n => `<div class="steps">${['Tập khách', 'Ưu đãi', 'Kênh, nội dung, lịch', 'Xem lại'].map((t, i) => `<div class="${i + 1 === n ? 'on' : i + 1 < n ? 'done' : ''}"><i>${i + 1 < n ? '✓' : i + 1}</i>${t}</div>`).join('')}</div>`;
const navBtns = (b, step, nl) => `${S.cErr ? `<p class="perr">${S.cErr}</p>` : ''}<div class="row mt24"><button class="btn btn-g" onclick="S.cErr='';go('${b}')">Quay lại</button><span class="sp"></span><button class="btn btn-o" onclick="saveDraft()">Lưu nháp</button><button class="btn btn-p" onclick="campNext(${step})">${nl || 'Tiếp tục'}</button></div>`;
const campTitle = () => `${esc(S.camp.name || 'Campaign mới')} · ${UN[S.camp.unit]}`;
const okTime = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t).trim()); if (!m) return false; const v = +m[1] * 60 + +m[2]; return v >= 480 && v <= 1260; };
function campErr(step) {
  const c = S.camp, sg = segById(c.seg);
  if (step >= 1 && !sg) return 'Chọn một tập khách.';
  if (step >= 2 && !offerById(c.offer)) return 'Chọn một ưu đãi.';
  if (step >= 3 && !c.ch.push && !c.ch.zns) return 'Chọn ít nhất một kênh gửi.';
  if (step >= 3 && !okTime(c.time)) return 'Giờ gửi phải trong khung 8:00–21:00.';
  return '';
}
function campNext(step) {
  if (!S.camp.name.trim() && segById(S.camp.seg)) S.camp.name = segById(S.camp.seg).name;
  S.cErr = campErr(step); if (S.cErr) return render();
  if (step < 4) return go('R' + (step + 2));
  const c = S.camp, sg = segById(c.seg), id = c.id && (S.camps || []).some(x => x.id === c.id) ? c.id : 'N' + Date.now().toString(36);
  const rec = { id, n: c.name, u: c.unit, cross: sg.cross ? 1 : 0, seg: c.seg, of: c.offer, st: 'wait', d: c.date.slice(0, 5) + ' – ' + c.until.slice(0, 5), sent: 0, used: 0, by: MKT[1], at: 'vừa xong', date: c.date, time: c.time, until: c.until, ch: Object.assign({}, c.ch) };
  S.camps = [rec].concat((S.camps || []).filter(x => x.id !== id));
  if (c.id && !id.startsWith('N')) S.campSt[c.id] = 'gone';
  S.campSel = id; toast(`Đã gửi ${APPROVER[c.unit][0]} duyệt.`); go('R6');
}
function saveDraft() {
  const c = S.camp; if (!c.name.trim()) c.name = (segById(c.seg) || {}).name || 'Campaign mới';
  const id = c.id && (S.camps || []).some(x => x.id === c.id) ? c.id : 'N' + Date.now().toString(36);
  const rec = { id, n: c.name, u: c.unit, cross: (segById(c.seg) || {}).cross ? 1 : 0, seg: c.seg, of: c.offer, st: 'draft', d: 'Chưa lên lịch', sent: 0, used: 0, date: c.date, time: c.time, until: c.until, ch: Object.assign({}, c.ch) };
  S.camps = [rec].concat((S.camps || []).filter(x => x.id !== id)); if (c.id && c.id !== id) S.campSt[c.id] = 'gone';
  c.id = id; toast('Đã lưu bản nháp. Mở lại ở danh sách campaign, mục Bản nháp.', 'i'); render();
}

function reachBox(sg) {
  if (!sg) return '<p class="muted mb0">Chọn một tập khách để xem số khách sẽ nhận.</p>';
  const r = reach(sg);
  return `<dl class="dl" style="grid-template-columns:1fr auto"><dt>Khách trong tập</dt><dd class="num">${fmt(r.n)}</dd>${r.off ? `<dt>Không nhận tin ưu đãi</dt><dd class="num">−${fmt(r.off)}</dd>` : ''}<dt>Vừa nhận campaign khác (7 ngày)</dt><dd class="num">−${fmt(r.recent)}</dd><dt><b style="color:var(--ink)">Còn lại</b></dt><dd class="num"><b>${fmt(r.total)}</b></dd></dl>
    <p class="small muted mt16 mb0">${sg.cross ? 'Ưu đãi chéo chỉ gửi trong app, cho khách đã bật nhận ưu đãi từ thương hiệu khác.' : `Trong đó ${fmt(r.app)} khách có app nhận thông báo trong app, ${fmt(r.zns)} khách nhận tin Zalo.`}</p>`;
}
scr({ code: 'R2', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 1. Tập khách', f: ['F6', 'F4'], nav: 'R1', user: MKT,
  render: () => { const c = S.camp, list = segs().filter(s => s.u === c.unit), sg = segById(c.seg);
    return crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', campTitle()) + stepsBar(1) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start"><div class="card">
      <div class="grid g2"><div class="fld"><label>Tên campaign</label><input id="cName" class="inp" placeholder="Ví dụ: Kéo khách quay lại tháng 12" value="${esc(c.name)}" oninput="S.camp.name=this.value"></div>
        <div class="fld"><label>Đơn vị gửi</label><select class="inp" onchange="S.camp.unit=this.value;S.camp.seg='';S.camp.offer='';render()"><option value="kite" ${c.unit === 'kite' ? 'selected' : ''}>Kite Coffee</option><option value="tt" ${c.unit === 'tt' ? 'selected' : ''}>Tiktak Co-working</option></select></div></div>
      <label style="font-weight:600;display:block;margin-bottom:8px">Tập khách (chọn một)</label>
      ${list.map(s => `<div class="pick radio${c.seg === s.id ? ' on' : ''}" onclick="S.camp.seg='${s.id}';S.camp.offer='';S.camp.ch={push:true,zns:${s.cross ? 'false' : 'true'}};S.cErr='';render()"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">${esc(s.name)}</b>${s.cross ? ' <span class="tag v">Ưu đãi chéo</span>' : ''}${s.mine ? ' <span class="tag b">Vừa lưu</span>' : ''}<div class="small muted">${esc(s.desc)}</div></div><b>${fmt(s.n)}</b></div>`).join('')}
      <button class="lk mt8" onclick="S.segFrom='R2';go('C6')">+ Lọc tập khách mới ở CRM Hub</button></div>
      <div class="card"><h3>Sẽ gửi cho</h3>${reachBox(sg)}</div></div>
    ${navBtns('R1', 1)}`; } });

scr({ code: 'R3', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 2. Ưu đãi', f: ['F6', 'F8'], nav: 'R1', user: MKT,
  render: () => { const c = S.camp, cross = !!(segById(c.seg) || {}).cross, list = offers().filter(o => o.u === c.unit && !!o.cross === cross && o.st !== 'gone'), o = offerById(c.offer);
    const ofRow = x => `<div class="pick radio${c.offer === x.id ? ' on' : ''}" onclick="S.camp.offer='${x.id}';S.cErr='';render()"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">${esc(x.t)}</b>${x.mine ? ' <span class="tag b">Vừa tạo</span>' : ''}<div class="small muted">${esc(x.ex)}</div></div><span class="typ">${x.c} → ${x.r}</span></div>`;
    return crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', campTitle()) + stepsBar(2) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start"><div class="card">
      <div class="row" style="margin-bottom:10px"><label style="font-weight:600">${cross ? 'Ưu đãi chéo' : 'Ưu đãi'} của ${UN[c.unit]} (chọn một)</label><span class="sp"></span><button class="lk" onclick="newOffer('R3')">+ Tạo ưu đãi mới</button></div>
      ${list.length ? list.map(ofRow).join('') : '<p class="muted">Chưa có ưu đãi phù hợp. Bấm "Tạo ưu đãi mới".</p>'}</div>
      <div class="card"><h3>Khách sẽ thấy</h3>${o ? `<div class="vt"><div class="stub ${o.u}">${UNAME[o.u]}</div><div class="body"><b>${esc(o.t)}</b><span>${esc(o.ex)}</span></div></div>` : '<p class="muted mb0">Chọn một ưu đãi.</p>'}
      <p class="small muted mt16 mb0">Ưu đãi gắn với SĐT khách. Tại quầy, thu ngân nhập SĐT là thấy ưu đãi, khách không phải nhớ mã.</p></div></div>
    ${navBtns('R2', 2)}`; } });

function znsText(c) {
  const o = offerById(c.offer) || { t: 'ưu đãi' }, un = UNAME[c.unit];
  return c.offer === 'O2' ? `Chúc mừng sinh nhật <b>{Tên khách}</b>! ${un} tặng bạn <b>1 đồ uống size L</b>, dùng đến <b>${c.until}</b> tại mọi cửa hàng ${un}.`
    : `<b>{Tên khách}</b> ơi, ${un} gửi bạn ưu đãi <b>${esc(o.t)}</b>, dùng đến <b>${c.until}</b> tại mọi ${c.unit === 'tt' ? 'cơ sở' : 'cửa hàng'} ${un}.`;
}
scr({ code: 'R4', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 3. Kênh, nội dung, lịch', f: ['F7'], nav: 'R1', user: MKT,
  render: () => { const c = S.camp, sg = segById(c.seg), r = reach(sg), cross = sg && sg.cross, badT = !okTime(c.time);
    const ch = (k, t, d, n, dis) => `<div class="pick${c.ch[k] ? ' on' : ''}${dis ? ' off' : ''}" ${dis ? '' : `onclick="S.camp.ch.${k}=!S.camp.ch.${k};S.cErr='';render()"`}><span class="ck"></span><div style="flex:1"><b style="font-weight:600">${t}</b><div class="small muted">${d}</div></div><b>${dis ? '—' : fmt(n)}</b></div>`;
    return crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', campTitle()) + stepsBar(3) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 380px;align-items:start"><div>
      <div class="card"><h3>Kênh gửi</h3>
        ${ch('push', 'Thông báo trong app', 'Khách đã cài app · không mất phí', r.app)}
        ${ch('zns', 'Tin Zalo', cross ? 'Ưu đãi chéo chỉ gửi trong app' : 'Khách chưa cài app · có phí mỗi tin · kèm link tải app', r.zns, cross)}
      </div>
      <div class="card"><h3>Lịch gửi</h3><div class="grid g3"><div class="fld mb0"><label>Ngày gửi</label><input id="cDate" class="inp" value="${esc(c.date)}" oninput="S.camp.date=this.value"></div><div class="fld mb0"><label>Giờ gửi</label><input id="cTime" class="inp${badT ? ' bad' : ''}" value="${esc(c.time)}" oninput="S.camp.time=this.value;render()"></div><div class="fld mb0"><label>Ưu đãi dùng đến</label><input id="cUntil" class="inp" value="${esc(c.until)}" oninput="S.camp.until=this.value;render()"></div></div><p class="small mt8 mb0 ${badT ? 'perr' : 'muted'}">Chỉ gửi trong khung 8:00–21:00.</p></div>
    </div>
    <div class="card"><h3>Nội dung tin</h3>
      <div style="background:#EEF3FB;border-radius:10px;padding:14px;font-size:13px;line-height:1.55">
        <b style="color:#0068FF">${UN[c.unit]}</b> · ${c.ch.zns && !cross ? 'tin Zalo' : 'thông báo trong app'}<br><br>${znsText(c)}<br><br>Khi thanh toán, chỉ cần đọc số điện thoại.<br><br><span style="display:block;text-align:center;background:#0068FF;color:#fff;border-radius:6px;padding:8px">${cross ? 'Xem ưu đãi trong app' : 'Tải app VNG 360 để xem ưu đãi'}</span></div>
      <p class="small muted mt8 mb0">Tin Zalo theo mẫu đã đăng ký với Zalo, chỉ thay phần trong ngoặc. Thông báo trong app dùng cùng nội dung.</p></div></div>
    ${navBtns('R3', 3)}`; } });

function campSummary(c) {
  const sg = segById(c.seg), o = offerById(c.of || c.offer) || {}, r = reach(sg), push = c.ch.push ? r.app : 0, zns = c.ch.zns && !(sg && sg.cross) ? r.zns : 0, total = push + zns, use = Math.round(total * .1);
  return `<div class="card"><dl class="dl" style="grid-template-columns:200px 1fr">
  <dt>Campaign</dt><dd><b style="font-weight:600">${esc(c.name || c.n)}</b></dd><dt>Đơn vị</dt><dd>${UN[c.unit || c.u]}</dd>
  <dt>Tập khách</dt><dd>${esc(sg ? sg.name : c.segn || '—')}${sg ? ` · gửi ${fmt(total)} khách (đã loại ${fmt(r.n - r.total)})` : ''}</dd>
  <dt>Ưu đãi</dt><dd>${esc(o.t || '—')} ${o.c ? `<span class="typ">${o.c} → ${o.r}</span>` : ''}</dd>
  <dt>Kênh</dt><dd>${[c.ch.push ? `Thông báo trong app ${fmt(push)}` : '', zns ? `Tin Zalo ${fmt(zns)} tin` : ''].filter(Boolean).join(' · ')}</dd><dt>Gửi lúc</dt><dd>${c.time} ${c.date} · ưu đãi dùng đến ${c.until}</dd>
  <dt>Chi phí ưu đãi ước tính</dt><dd>${o.cost ? `${money(use * o.cost)} nếu 10% khách dùng (${fmt(use)} × ${money(o.cost)})` : '—'}${zns ? `<br><span class="small muted">Chưa gồm phí ${fmt(zns)} tin Zalo theo đơn giá hợp đồng.</span>` : ''}</dd>
  ${sg && sg.cross ? `<dt>Báo cho</dt><dd>${APPROVER[(c.unit || c.u) === 'kite' ? 'tt' : 'kite'][0]} (${APPROVER[(c.unit || c.u) === 'kite' ? 'tt' : 'kite'][1]}) được báo khi campaign gửi cho khách của đơn vị mình.</dd>` : ''}</dl></div>`;
}
scr({ code: 'R5', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 4. Xem lại và gửi duyệt', f: ['F6'], nav: 'R1', user: MKT,
  render: () => crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', campTitle()) + stepsBar(4) + campSummary(S.camp) + `
    <div class="card"><div class="fld mb0"><label>Người duyệt</label><select class="inp" style="max-width:360px"><option>${APPROVER[S.camp.unit][0]} · ${APPROVER[S.camp.unit][1]}</option></select></div></div>
    ${navBtns('R4', 4, 'Gửi duyệt')}` });

scr({ code: 'R6', sys: 'web', grp: 'Re-MKT (web)', name: 'Duyệt campaign', f: ['F6'], nav: 'R1', user: HA,
  render: () => { const c = campById(S.campSel) || campById('C3'), wait = c.st === 'wait', note = (S.campNote || {})[c.id] || '';
    return crumb(['Re-MKT', 'R1'], 'Duyệt campaign') + head(esc(c.n), wait ? `${c.by || MKT[1]} gửi duyệt ${c.at === 'vừa xong' ? 'vừa xong' : 'lúc ' + (c.at || '')}` : c.st === 'sched' ? `Đã duyệt · tự gửi lúc ${c.time} ${c.date}` : '', stTag(c.st)) + campSummary(c) + (wait ? `
    <div class="card"><div class="fld mb0"><label>Ghi chú cho người tạo (bắt buộc nếu trả lại)</label><textarea id="cNote" class="inp" placeholder="Ví dụ: đổi giờ gửi sang 9:00" oninput="S.campNote['${c.id}']=this.value">${esc(note)}</textarea></div>${S.cErr ? `<p class="perr">${S.cErr}</p>` : ''}</div>
    <div class="row mt16"><button class="btn btn-d" onclick="if(!(S.campNote['${c.id}']||'').trim()){S.cErr='Ghi lý do trả lại để người tạo biết sửa gì.';render()}else{S.cErr='';setCampSt('${c.id}','back');toast('Đã trả lại cho người tạo.','i');go('R1')}">Trả lại</button><span class="sp"></span><button class="btn btn-p" onclick="S.cErr='';setCampSt('${c.id}','sched');toast('Đã duyệt. Campaign tự gửi lúc ${c.time} ${c.date}.');S.r1tab='sched';go('R1')">Duyệt và lên lịch</button></div>`
    : `<div class="row mt16"><button class="btn btn-g" onclick="go('R1')">Về danh sách campaign</button>${c.st === 'sched' ? `<span class="sp"></span><button class="btn btn-o" onclick="setCampSt('${c.id}','wait');toast('Đã huỷ lịch gửi. Campaign về Chờ duyệt.','i');render()">Huỷ lịch gửi</button>` : ''}</div>`); } });

const CRES = {
  C1: { reach: 7105, view: 3920, inst: 214, ch: [['Thông báo app', 1020, 702, 161], ['Tin Zalo', 6342, 3218, 451]], stores: [['Kite · Nguyễn Trãi', 288], ['Kite · Láng Hạ', 203], ['Kite · Cầu Giấy', 121]], unitc: 'ly tặng × 39.000đ', day: 'đang ở ngày 7/10' },
  C2: { reach: 1822, view: 1190, inst: 0, ch: [['Thông báo app', 1840, 1190, 148]], stores: [['Kite · Nguyễn Trãi', 71], ['Kite · Láng Hạ', 49], ['Kite · Cầu Giấy', 28]], unitc: 'ly tặng × 35.000đ', day: 'đang ở ngày 4/31' },
  C6: { reach: 2731, view: 1530, inst: 0, ch: [['Thông báo app', 2760, 1530, 86]], stores: [['Tiktak 1', 54], ['Tiktak 2', 32]], unitc: 'Day Pass × 180.000đ', day: 'đang ở ngày 4/17' }
};
scr({ code: 'R7', sys: 'web', grp: 'Re-MKT (web)', name: 'Kết quả campaign đang chạy', f: ['F7', 'F10'], nav: 'R1', user: MKT,
  render: () => { const c = campById(CRES[S.campSel] ? S.campSel : 'C1'), d = CRES[c.id], o = offerById(c.of), run = c.st === 'run', mx = Math.max(...d.stores.map(x => x[1]));
    return crumb(['Re-MKT', 'R1'], esc(c.n)) + head(esc(c.n), `${esc(o.t)} · ${c.d} · ${run ? d.day : 'đang tạm dừng'}`, `${stTag(c.st)}<button class="btn btn-o" onclick="setCampSt('${c.id}','${run ? 'pause' : 'run'}');toast('${run ? 'Đã tạm dừng. Khách đã nhận vẫn dùng được ưu đãi tới hạn.' : 'Campaign chạy tiếp.'}','i');render()">${run ? 'Tạm dừng' : 'Chạy tiếp'}</button><button class="btn btn-o" onclick="S.r11m='12';S.r11u='all';go('R11')">Xem báo cáo</button>`) + `
    <div class="grid g4">
      <div class="kpi"><div class="k-l">Đã gửi</div><div class="k-v">${fmt(c.sent)}</div><div class="k-s">${d.ch.map(x => x[0].replace('Thông báo ', '') + ' ' + fmt(x[1])).join(' · ')}</div></div>
      <div class="kpi info"><div class="k-l">Gửi tới được</div><div class="k-v">${fmt(d.reach)}</div><div class="k-s">${pct(d.reach, c.sent)} số đã gửi</div></div>
      <div class="kpi info"><div class="k-l">Đã xem</div><div class="k-v">${fmt(d.view)}</div><div class="k-s">${pct(d.view, d.reach)} số gửi tới được</div></div>
      <div class="kpi ok"><div class="k-l">Dùng ưu đãi</div><div class="k-v">${fmt(c.used)}</div><div class="k-s">${pct(c.used, c.sent)} số đã gửi</div></div>
    </div>
    <div class="grid g3 mt16">
      <div class="kpi"><div class="k-l">Doanh thu hoá đơn có ưu đãi</div><div class="k-v">${money(c.rev)}</div><div class="k-s">TB ${money(Math.round(c.rev / c.used / 100) * 100)} mỗi hoá đơn</div></div>
      <div class="kpi warn"><div class="k-l">Chi phí ưu đãi</div><div class="k-v">${money(c.cost)}</div><div class="k-s">${fmt(c.used)} ${d.unitc}</div></div>
      <div class="kpi vio"><div class="k-l">${c.cross ? 'Khách mới của ' + UNAME[c.u] : 'Khách cài app nhờ campaign'}</div><div class="k-v">${fmt(c.cross ? c.newc : d.inst)}</div><div class="k-s">${c.cross ? 'lần đầu mua nhờ ưu đãi chéo' : 'bấm link trong tin Zalo'}</div></div>
    </div>
    <div class="grid g2 mt16">
      <div class="card"><h3>Theo kênh</h3><div class="tbl"><table><thead><tr><th>Kênh</th><th class="num">Gửi</th><th class="num">Đã xem</th><th class="num">Dùng</th><th class="num">Tỷ lệ dùng</th></tr></thead><tbody>
        ${d.ch.map(x => `<tr><td>${x[0]}</td><td class="num">${fmt(x[1])}</td><td class="num">${fmt(x[2])}</td><td class="num">${fmt(x[3])}</td><td class="num"><b>${pct(x[3], x[1])}</b></td></tr>`).join('')}</tbody></table></div></div>
      <div class="card"><h3>Theo cửa hàng</h3>${d.stores.map(([n, v]) => `<div class="hb"><span>${n}</span><div class="bar"><i style="width:${Math.round(v / mx * 62)}%"></i></div><b class="num">${v}</b></div>`).join('')}</div>
    </div>`; } });

/* ---------- Thư viện ưu đãi + dựng ưu đãi ---------- */
const MATRIX = [
  ['Không điều kiện', ['Giảm 10% cho mọi hoá đơn', 'Giảm 20.000đ', 'Tặng 1 Trà đào cam sả; tặng 1 Day Pass', 'Tặng 5.000 điểm khi cài app']],
  ['Hoá đơn từ X đồng', ['Từ 100.000đ giảm 20%', 'Từ 150.000đ giảm 30.000đ', 'Từ 200.000đ tặng 1 bánh', 'Từ 100.000đ tặng 10.000 điểm']],
  ['Mua món / dịch vụ', ['Mua Day Pass giảm 15%', 'Mua Day Pass giảm 50.000đ', 'Mua 1 tặng 1; mua 4 tặng 1; mua cà phê tặng bánh', 'Gói tháng tặng 200.000 điểm']],
  ['Theo dịp (sinh nhật, lần đầu, quay lại)', ['Sinh nhật giảm 30%', 'Quay lại sau 60 ngày giảm 25.000đ', 'Sinh nhật tặng ly size L; lần đầu tặng Bạc xỉu', 'Lần đầu đến Tiktak tặng 20.000 điểm']]
];
scr({ code: 'R8', sys: 'web', grp: 'Re-MKT (web)', name: 'Thư viện ưu đãi', f: ['F8', 'A'], user: MKT,
  render: () => { const t = S.r8tab || 'all', q = (S.r8q || '').toLowerCase(), list = offers().filter(o => o.st !== 'gone' && (t === 'all' || o.u === t) && (!q || o.t.toLowerCase().includes(q)));
    return crumb('Re-MKT', 'Ưu đãi') + head('Ưu đãi', 'Ưu đãi của từng đơn vị, dùng lại cho nhiều campaign.', `<button class="btn btn-p" onclick="newOffer('R8')">${IC.plus} Tạo ưu đãi</button>`) + `
    <div class="card" style="margin-bottom:16px"><h3>Khung ưu đãi: Điều kiện × Phần thưởng</h3>
      <div class="tbl"><table><thead><tr><th style="width:230px">Điều kiện \\ Phần thưởng</th><th>Giảm %</th><th>Giảm tiền</th><th>Tặng món / dịch vụ</th><th>Tặng điểm</th></tr></thead><tbody>
      ${MATRIX.map(([c, xs]) => `<tr><td><b style="font-weight:600">${c}</b></td>${xs.map(x => `<td class="small">${x}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div></div>
    <div class="row" style="margin-bottom:12px"><div class="srch" style="width:280px">${IC.search}<input id="r8q" class="inp" placeholder="Tìm ưu đãi" value="${esc(S.r8q)}" oninput="S.r8q=this.value;render()"></div>${[['all', 'Tất cả'], ['kite', 'Kite'], ['tt', 'Tiktak']].map(([k, l]) => `<span class="chipf${t === k ? ' on' : ''}" onclick="S.r8tab='${k}';render()">${l}</span>`).join('')}</div>
    <div class="tbl"><table><thead><tr><th>Ưu đãi</th><th>Đơn vị</th><th>Điều kiện</th><th>Phần thưởng</th><th>Đang dùng trong</th><th class="num">Phát / dùng</th><th>Trạng thái</th></tr></thead><tbody>
    ${list.length ? list.map(o => `<tr class="click" onclick="editOffer('${o.id}')"><td><b style="font-weight:500">${esc(o.t)}</b>${o.cross ? ' <span class="tag v">Chéo</span>' : ''}${o.mine ? ' <span class="tag b">Mới</span>' : ''}</td><td>${uTag(o.u)}</td><td>${o.c}</td><td><span class="typ">${o.r}</span></td><td>${esc(o.camp)}</td><td class="num">${o.pu}</td><td>${o.st === 'draft' ? '<span class="tag">Chưa dùng</span>' : stTag(o.st)}</td></tr>`).join('') : '<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">Không có ưu đãi khớp.</td></tr>'}
    </tbody></table></div>`; } });

const ITEMS = { kite: [['Cà phê muối', 39000], ['Bạc xỉu', 35000], ['Trà đào cam sả', 45000], ['Bánh croissant', 29000], ['Đồ uống bất kỳ', 35000], ['Đồ uống size L bất kỳ', 45000]], tt: [['Day Pass', 180000], ['Half-day Pass', 100000], ['Phòng họp 2 giờ', 400000], ['Combo Work & Coffee', 150000], ['Gói tháng Hot Desk', 2400000]] };
const UNAME = { kite: 'Kite', tt: 'Tiktak' };
const OF0 = { unit: 'kite', cond: 'item', rew: 'item', buyItem: 'Cà phê muối', buyQty: 1, minBill: 100000, occ: 'birthday', getItem: 'Cà phê muối', getQty: 1, pct: 20, cap: 50000, amt: 30000, pts: 20000, limit: 500, days: 14, perCus: 1 };
const TPL = { b1g1: { unit: 'kite', cond: 'item', buyItem: 'Cà phê muối', buyQty: 1, rew: 'item', getItem: 'Cà phê muối', getQty: 1 },
  b4g1: { unit: 'kite', cond: 'item', buyItem: 'Đồ uống bất kỳ', buyQty: 4, rew: 'item', getItem: 'Đồ uống bất kỳ', getQty: 1, days: 30 },
  gift: { unit: 'kite', cond: 'none', rew: 'item', getItem: 'Trà đào cam sả', getQty: 1 },
  kpts: { unit: 'kite', cond: 'bill', minBill: 100000, rew: 'pts', pts: 10000 },
  cake: { unit: 'kite', cond: 'item', buyItem: 'Cà phê muối', buyQty: 1, rew: 'item', getItem: 'Bánh croissant', getQty: 1 },
  bday: { unit: 'kite', cond: 'occ', occ: 'birthday', rew: 'item', getItem: 'Đồ uống size L bất kỳ', getQty: 1, days: 30 },
  bill: { unit: 'kite', cond: 'bill', minBill: 100000, rew: 'pct', pct: 20, cap: 50000, days: 7 },
  pts: { unit: 'tt', cond: 'item', buyItem: 'Gói tháng Hot Desk', buyQty: 1, rew: 'pts', pts: 200000, days: 30 },
  first: { unit: 'tt', cond: 'occ', occ: 'first', rew: 'item', getItem: 'Day Pass', getQty: 1 },
  firstk: { unit: 'kite', cond: 'occ', occ: 'first', rew: 'item', getItem: 'Bạc xỉu', getQty: 1 },
  dp50: { unit: 'tt', cond: 'item', buyItem: 'Day Pass', buyQty: 1, rew: 'amt', amt: 50000 },
  dpfree: { unit: 'tt', cond: 'none', rew: 'item', getItem: 'Day Pass', getQty: 1 },
  room20: { unit: 'tt', cond: 'item', buyItem: 'Phòng họp 2 giờ', buyQty: 1, rew: 'pct', pct: 20, cap: 0 } };
const COND_L = { none: 'Không điều kiện', bill: 'Hoá đơn từ', item: 'Mua món', occ: 'Theo dịp' }, REW_L = { pct: 'Giảm %', amt: 'Giảm tiền', item: 'Tặng món', pts: 'Tặng điểm' };
function ofTitle() {
  const o = S.of, un = UNAME[o.unit];
  const rew = { pct: `giảm ${o.pct}%${o.cap ? `, tối đa ${money(o.cap)}` : ''}`, amt: `giảm ${money(o.amt)}`, item: `tặng ${o.getQty} ${o.getItem}`, pts: `tặng ${fmt(o.pts)} điểm` }[o.rew];
  if (o.cond === 'item' && o.rew === 'item' && o.buyItem === o.getItem) return `Mua ${o.buyQty} tặng ${o.getQty} ${o.buyItem}`;
  const cond = { none: '', bill: `Hoá đơn từ ${money(o.minBill)}`, item: `Mua ${o.buyQty} ${o.buyItem}`, occ: { birthday: 'Sinh nhật', first: `Lần đầu đến ${un}`, back: `Quay lại ${un} sau 60 ngày` }[o.occ] }[o.cond];
  const s = cond ? `${cond} ${rew}` : rew;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function ofCashier() {
  const o = S.of;
  const chk = { none: 'Không cần kiểm tra điều kiện.', bill: `Kiểm tra hoá đơn từ ${money(o.minBill)} trở lên.`, item: `Kiểm tra hoá đơn có ${o.buyQty} ${o.buyItem}.`, occ: 'Hệ thống đã kiểm tra dịp; thu ngân không cần kiểm tra.' }[o.cond];
  const act = { pct: `Giảm ${o.pct}% trên máy bán hàng${o.cap ? `, tối đa ${money(o.cap)}` : ''}.`, amt: `Giảm ${money(o.amt)} trên máy bán hàng.`, item: `Thêm ${o.getQty} ${o.getItem} vào hoá đơn và giảm đúng giá món đó. Không đổi sang món khác.`, pts: `Không giảm tại quầy. ${fmt(o.pts)} điểm được cộng khi file hoá đơn nạp lên.` }[o.rew];
  return `${chk} ${act}`;
}
const ofPer = () => { const o = S.of, p = (ITEMS[o.unit].find(i => i[0] === o.getItem) || [0, 0])[1]; return { pct: o.cap, amt: o.amt, item: p * o.getQty, pts: o.pts }[o.rew] || 0; };
function ofErr() {
  const o = S.of;
  if (o.cond === 'item' && o.buyQty < 1) return 'Số lượng món phải mua tối thiểu là 1.';
  if (o.cond === 'bill' && o.minBill < 1000) return 'Nhập mức hoá đơn tối thiểu.';
  if (o.rew === 'item' && o.getQty < 1) return 'Số lượng món tặng tối thiểu là 1.';
  if (o.rew === 'pct' && (o.pct < 1 || o.pct > 100)) return 'Mức giảm phải từ 1% đến 100%.';
  if (o.rew === 'amt' && o.amt < 1000) return 'Nhập số tiền giảm.';
  if (o.rew === 'pts' && o.pts < 1) return 'Nhập số điểm tặng.';
  if (o.limit < 1 || o.days < 1 || o.perCus < 1) return 'Giới hạn lượt, số lần và hạn dùng phải từ 1 trở lên.';
  return '';
}
function setO(k, v) { S.of[k] = typeof S.of[k] === 'number' ? toInt(v) : v; if (k === 'unit') { S.of.buyItem = ITEMS[v][0][0]; S.of.getItem = ITEMS[v][0][0]; } S.oErr = ''; render(); }
function tpl(n) { S.of = Object.assign({}, OF0, TPL[n]); S.oErr = ''; render(); }
function newOffer(from) { S.of = Object.assign({}, OF0, { unit: from === 'R3' ? S.camp.unit : 'kite' }); if (from === 'R3') { S.of.buyItem = ITEMS[S.of.unit][0][0]; S.of.getItem = S.of.buyItem; } S.ofEdit = ''; S.r9from = from; S.oErr = ''; go('R9'); }
function editOffer(id) { const o = offerById(id); S.of = Object.assign({}, OF0, o.snap || TPL[o.tpl] || {}); S.ofEdit = id; S.r9from = 'R8'; S.oErr = ''; go('R9'); }
function saveOffer() {
  S.oErr = ofErr(); if (S.oErr) return render();
  const o = S.of, t = ofTitle(), rec = { t, u: o.unit, c: o.cond === 'occ' ? 'Theo dịp: ' + { birthday: 'sinh nhật', first: 'lần đầu đến ' + UNAME[o.unit], back: 'quay lại sau 60 ngày' }[o.occ] : COND_L[o.cond], r: REW_L[o.rew], ex: `Hết hạn sau ${o.days} ngày · mỗi khách ${o.perCus} lần`, cost: ofPer(), snap: Object.assign({}, o) };
  const own = (S.lib || []).find(x => x.id === S.ofEdit);
  if (own) Object.assign(own, rec);
  else if (S.ofEdit) { toast(`Đã lưu thay đổi cho “${t}”.`); return go(S.r9from || 'R8'); }
  else { const id = 'L' + Date.now().toString(36); S.lib = [Object.assign({ id, camp: '—', pu: '— / —', st: 'draft', mine: 1, cross: S.r9from === 'R3' && (segById(S.camp.seg) || {}).cross ? 1 : 0 }, rec)].concat(S.lib || []); if (S.r9from === 'R3') S.camp.offer = id; }
  toast(`Đã lưu “${t}” vào thư viện ưu đãi.`); go(S.r9from || 'R8');
}
const opt = (k, v, t, d) => `<button class="opt${S.of[k] === v ? ' on' : ''}" onclick="setO('${k}','${v}')"><b>${t}</b><span>${d}</span></button>`;
const itemSel = k => `<select class="inp" onchange="setO('${k}',this.value)">${ITEMS[S.of.unit].map(([n, p]) => `<option ${S.of[k] === n ? 'selected' : ''} value="${n}">${n} · ${money(p)}</option>`).join('')}</select>`;
const numInp = (k, unit) => `<div style="position:relative"><input id="of_${k}" class="inp" inputmode="numeric" value="${fmt(S.of[k])}" oninput="S.of.${k}=toInt(this.value);S.oErr='';render()"><span class="muted" style="position:absolute;right:12px;top:11px">${unit || ''}</span></div>`;
scr({ code: 'R9', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo ưu đãi · Điều kiện + Phần thưởng', f: ['F8', 'A'], nav: 'R8', user: MKT,
  render: () => { const o = S.of, per = ofPer(), back = S.r9from || 'R8';
    return crumb(['Re-MKT', 'R1'], back === 'R3' ? ['Tạo campaign', 'R3'] : ['Ưu đãi', 'R8'], S.ofEdit ? 'Sửa ưu đãi' : 'Tạo ưu đãi') + head(S.ofEdit ? 'Sửa ưu đãi' : 'Tạo ưu đãi', 'Dựng ưu đãi bằng hai phần: điều kiện để được nhận và phần thưởng khách nhận.') + `
    <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:16px"><span class="small muted">Mẫu nhanh</span>
      ${[['b1g1', 'Mua 1 tặng 1'], ['b4g1', 'Mua 4 tặng 1'], ['cake', 'Mua cà phê tặng bánh'], ['bday', 'Quà sinh nhật'], ['kpts', 'Tặng điểm'], ['gift', 'Tặng món'], ['bill', 'Hoá đơn từ X giảm %'], ['pts', 'Gói tháng tặng điểm'], ['first', 'Lần đầu đến Tiktak']].map(([k, l]) => `<span class="chipf" onclick="tpl('${k}')">${l}</span>`).join('')}</div>
    <div class="ob"><div>
      <div class="ob-sec"><h3><i>1</i>Đơn vị</h3><p>Đơn vị chịu chi phí ưu đãi và là nơi khách dùng ưu đãi.</p>
        <div class="opts c3" style="grid-template-columns:repeat(2,1fr);max-width:420px">${opt('unit', 'kite', 'Kite Coffee', 'Đồ uống, bánh')}${opt('unit', 'tt', 'Tiktak Co-working', 'Day Pass, phòng họp, gói tháng')}</div></div>
      <div class="ob-sec"><h3><i>2</i>Điều kiện</h3><p>Khách phải làm gì, hoặc thuộc dịp nào, để dùng được ưu đãi.</p>
        <div class="opts">${opt('cond', 'none', 'Không điều kiện', 'Có ưu đãi là dùng')}${opt('cond', 'bill', 'Hoá đơn từ', 'Tổng hoá đơn đủ mức')}${opt('cond', 'item', 'Mua món / dịch vụ', 'Có món cụ thể trong hoá đơn')}${opt('cond', 'occ', 'Theo dịp', 'Sinh nhật, lần đầu, quay lại')}</div>
        ${o.cond === 'bill' ? `<div class="fx"><div class="fld"><label>Hoá đơn từ</label>${numInp('minBill', 'đ')}</div></div>` : ''}
        ${o.cond === 'item' ? `<div class="fx"><div class="fld" style="grid-column:span 2"><label>Món / dịch vụ phải mua</label>${itemSel('buyItem')}</div><div class="fld"><label>Số lượng</label>${numInp('buyQty')}</div></div>` : ''}
        ${o.cond === 'occ' ? `<div class="fx"><div class="fld" style="grid-column:span 2"><label>Dịp</label><select class="inp" onchange="setO('occ',this.value)"><option value="birthday" ${o.occ === 'birthday' ? 'selected' : ''}>Sinh nhật (dùng trong tháng sinh nhật)</option><option value="first" ${o.occ === 'first' ? 'selected' : ''}>Lần đầu đến ${UNAME[o.unit]} (dùng cho ưu đãi chéo)</option><option value="back" ${o.occ === 'back' ? 'selected' : ''}>Quay lại sau 60 ngày chưa mua</option></select></div></div>` : ''}
      </div>
      <div class="ob-sec"><h3><i>3</i>Phần thưởng</h3><p>Khách nhận được gì.</p>
        <div class="opts">${opt('rew', 'pct', 'Giảm %', 'Giảm theo phần trăm, có trần')}${opt('rew', 'amt', 'Giảm tiền', 'Giảm số tiền cố định')}${opt('rew', 'item', 'Tặng món / dịch vụ', 'Tặng đúng món, không quy ra tiền')}${opt('rew', 'pts', 'Tặng điểm', 'Cộng điểm khi hoá đơn nạp lên')}</div>
        ${o.rew === 'pct' ? `<div class="fx"><div class="fld"><label>Giảm</label>${numInp('pct', '%')}</div><div class="fld"><label>Tối đa</label>${numInp('cap', 'đ')}</div></div>` : ''}
        ${o.rew === 'amt' ? `<div class="fx"><div class="fld"><label>Giảm</label>${numInp('amt', 'đ')}</div></div>` : ''}
        ${o.rew === 'item' ? `<div class="fx"><div class="fld" style="grid-column:span 2"><label>Món / dịch vụ tặng</label>${itemSel('getItem')}</div><div class="fld"><label>Số lượng</label>${numInp('getQty')}</div></div>` : ''}
        ${o.rew === 'pts' ? `<div class="fx"><div class="fld"><label>Số điểm</label>${numInp('pts', 'điểm')}</div></div>` : ''}
      </div>
      <div class="ob-sec"><h3><i>4</i>Giới hạn</h3><p>Giữ chi phí trong tầm kiểm soát.</p>
        <div class="fx"><div class="fld"><label>Số lượt phát tối đa</label>${numInp('limit', 'lượt')}</div><div class="fld"><label>Mỗi khách dùng tối đa</label>${numInp('perCus', 'lần')}</div><div class="fld"><label>Hạn dùng sau khi nhận</label>${numInp('days', 'ngày')}</div></div>
        <div class="fld mt16 mb0"><label>Áp dụng tại</label><select class="inp" style="max-width:360px"><option>Mọi cửa hàng ${UNAME[o.unit]}</option><option>Chọn cửa hàng…</option></select></div></div>
      ${S.oErr ? `<p class="perr">${S.oErr}</p>` : ''}
      <div class="row"><button class="btn btn-g" onclick="S.oErr='';go('${back}')">Huỷ</button><span class="sp"></span><button class="btn btn-p" onclick="saveOffer()">${back === 'R3' ? 'Lưu và dùng cho campaign' : 'Lưu ưu đãi'}</button></div>
    </div>
    <div class="pv-voucher"><div class="card"><h3>Khách thấy trên app</h3>
      <div class="vt"><div class="stub ${o.unit}">${UNAME[o.unit]}</div><div class="body"><b>${ofTitle()}</b><span>Dùng trong ${fmt(o.days)} ngày kể từ khi nhận · mỗi khách ${fmt(o.perCus)} lần</span></div></div>
      <div class="rule"><b>Loại:</b> <span class="typ">${COND_L[o.cond]} → ${REW_L[o.rew]}</span></div>
      <div class="rule"><b>Thu ngân làm gì:</b> nhập SĐT khách ở trang quầy, chọn ưu đãi. ${ofCashier()}</div>
      <div class="rule"><b>Chi phí tối đa:</b> ${per ? `${fmt(o.limit)} lượt × ${money(per)} = <b>${money(o.limit * per)}</b>` : '—'}</div>
    </div></div></div>`; } });

scr({ code: 'R10', sys: 'web', grp: 'Re-MKT (web)', name: 'Ưu đãi chéo giữa các đơn vị', f: ['F9', 'F10'], user: MKT,
  render: () => { const a = campById('C2'), b = campById('C6');
    const card = (c, from, to, of, segTxt, seg) => `<div class="card"><h3>${uTag(from)} tặng khách ${uTag(to)} ${stTag(c.st)}</h3><div class="vt"><div class="stub ${from}">${UNAME[from]}</div><div class="body"><b>${of}</b><span>${segTxt}</span></div></div>
        <dl class="dl mt16" style="grid-template-columns:1fr auto"><dt>Đã gửi</dt><dd class="num">${fmt(c.sent)}</dd><dt>Đã dùng</dt><dd class="num">${fmt(c.used)} (${pct(c.used, c.sent)})</dd><dt>Thành khách mới của ${UNAME[from]}</dt><dd class="num"><b>${fmt(c.newc)}</b></dd></dl>
        <div class="row mt16"><button class="btn btn-o btn-sm" onclick="S.campSel='${c.id}';go('R7')">Xem kết quả</button><span class="sp"></span><button class="btn btn-p btn-sm" onclick="S.camp=newCampObj('${from}','${seg}');S.cErr='';go('R2')">${IC.plus} Tạo campaign</button></div></div>`;
    return crumb('Re-MKT', 'Ưu đãi chéo') + head('Ưu đãi chéo', 'Đơn vị này tặng ưu đãi cho khách của đơn vị kia. Chỉ gửi trong app, cho khách đã đồng ý.', `<button class="btn btn-p" onclick="S.camp=newCampObj('kite','S3');S.cErr='';go('R2')">${IC.plus} Tạo campaign ưu đãi chéo</button>`) + `
    <div class="grid g3">
      <div class="kpi vio"><div class="k-l">Khách đồng ý nhận ưu đãi chéo</div><div class="k-v">5.130</div><div class="k-s">79% thành viên app</div></div>
      <div class="kpi ok"><div class="k-l">Khách Tiktak lần đầu mua Kite</div><div class="k-v">${fmt(a.newc)}</div><div class="k-s">từ 01/12 nhờ ưu đãi chéo</div></div>
      <div class="kpi ok"><div class="k-l">Khách Kite lần đầu dùng Tiktak</div><div class="k-v">${fmt(b.newc)}</div><div class="k-s">từ 01/12 nhờ ưu đãi chéo</div></div>
    </div>
    <div class="grid g2 mt16">${card(a, 'kite', 'tt', 'Tặng 1 Bạc xỉu lần đầu ghé Kite', 'Khách Tiktak chưa từng mua Kite', 'S3')}${card(b, 'tt', 'kite', 'Tặng 1 Day Pass cho khách Kite', 'Khách Kite đã đồng ý nhận ưu đãi từ thương hiệu khác', 'S5')}</div>
    <div class="al i mt16"><b>Quy tắc</b>Chỉ khách đã đồng ý · tối đa 2 ưu đãi chéo mỗi khách mỗi tháng · đơn vị tặng chịu chi phí · quản lý đơn vị kia được báo khi có campaign.</div>`; } });

const DAILY = [['28/11', 58], ['29/11', 96], ['30/11', 150], ['01/12', 190], ['02/12', 198], ['03/12', 154]];
scr({ code: 'R11', sys: 'web', grp: 'Re-MKT (web)', name: 'Báo cáo Re-MKT', f: ['F10', 'B'], user: MKT,
  render: () => { const m = S.r11m || '12', u = S.r11u || 'all', rows = camps().filter(c => c.m === m && c.sent && (u === 'all' || c.u === u));
    const sum = k => rows.reduce((s, c) => s + (c[k] || 0), 0), sent = sum('sent'), used = sum('used'), rev = sum('rev'), cost = sum('cost'), zns = sum('zns'), allUsed = camps().filter(c => c.m === m).reduce((s, c) => s + (c.used || 0), 0);
    const crossNew = rows.filter(c => c.cross);
    return crumb('Re-MKT', 'Báo cáo') + head('Báo cáo Re-MKT', m === '12' ? 'Tháng 12/2026 · số liệu đến hết 03/12' : 'Tháng 11/2026 · đã chốt', `<select class="inp" style="width:170px" onchange="S.r11m=this.value;render()"><option value="12" ${m === '12' ? 'selected' : ''}>Tháng 12/2026</option><option value="11" ${m === '11' ? 'selected' : ''}>Tháng 11/2026</option></select><button class="btn btn-o" onclick="toast('Đã xuất bao-cao-re-mkt-${m}-2026${u === 'all' ? '' : '-' + u}.xlsx')">Xuất Excel</button>`) + `
    <div class="tabs">${[['all', 'Tất cả đơn vị'], ['kite', 'Kite Coffee'], ['tt', 'Tiktak Co-working']].map(([k, l]) => `<button class="${u === k ? 'on' : ''}" onclick="S.r11u='${k}';render()">${l}</button>`).join('')}</div>
    ${rows.length ? `<div class="grid g3">
      <div class="kpi info"><div class="k-l">Khách nhận ưu đãi</div><div class="k-v">${fmt(sent)}</div><div class="k-s">${rows.length} campaign trong tháng</div></div>
      <div class="kpi ok"><div class="k-l">Tỷ lệ dùng ưu đãi</div><div class="k-v">${pct(used, sent)}</div><div class="k-s">${fmt(used)} lượt dùng / số đã gửi</div></div>
      <div class="kpi ok"><div class="k-l">Doanh thu hoá đơn có ưu đãi</div><div class="k-v">${money(rev)}</div><div class="k-s">TB ${money(Math.round(rev / used / 100) * 100)} mỗi hoá đơn</div></div>
      <div class="kpi warn"><div class="k-l">Chi phí ưu đãi</div><div class="k-v">${money(cost)}</div><div class="k-s">doanh thu / chi phí = ${ratio(rev, cost)}</div></div>
      <div class="kpi"><div class="k-l">Tin Zalo đã gửi</div><div class="k-v">${fmt(zns)}</div><div class="k-s">phí theo đơn giá hợp đồng Zalo</div></div>
      <div class="kpi vio"><div class="k-l">Khách mới từ ưu đãi chéo</div><div class="k-v">${fmt(crossNew.reduce((s, c) => s + c.newc, 0))}</div><div class="k-s">${crossNew.length ? crossNew.map(c => UNAME[c.u] + ' ' + c.newc).join(' · ') : 'không có campaign chéo'}</div></div>
    </div>
    ${m === '12' ? `<div class="card mt16"><h3>Lượt dùng ưu đãi theo ngày (từ 28/11, ngày campaign đầu tiên bắt đầu)</h3><div class="vbars">${DAILY.map(([d, v], i) => { const x = Math.round(v * used / allUsed); return `<div class="${i === DAILY.length - 1 ? 'cur' : ''}"><span>${x}</span><i style="height:${x * .6}px"></i><span>${d}</span></div>`; }).join('')}</div></div>` : ''}
    <h3 class="mt24" style="font-size:16px;font-weight:600">Theo campaign</h3>
    <div class="tbl"><table><thead><tr><th>Campaign</th><th>Đơn vị</th><th class="num">Gửi</th><th class="num">Dùng</th><th class="num">Tỷ lệ dùng</th><th class="num">Doanh thu</th><th class="num">Chi phí ưu đãi</th><th class="num">Doanh thu / chi phí</th></tr></thead><tbody>
      ${rows.map(c => `<tr class="click" onclick="${CRES[c.id] ? `S.campSel='${c.id}';go('R7')` : `toast('Campaign đã kết thúc. Số liệu đầy đủ trong file Excel.','i')`}"><td>${esc(c.n)}${c.cross ? ' <span class="tag v">Chéo</span>' : ''}</td><td>${uTag(c.u)}</td><td class="num">${fmt(c.sent)}</td><td class="num">${fmt(c.used)}</td><td class="num">${pct(c.used, c.sent)}</td><td class="num">${money(c.rev)}</td><td class="num">${money(c.cost)}</td><td class="num"><b${c.rev < c.cost ? ' style="color:var(--error-ink)"' : ''}>${ratio(c.rev, c.cost)}</b></td></tr>`).join('')}
    </tbody></table></div>` : '<div class="card" style="text-align:center;padding:40px"><b>Không có campaign nào trong kỳ này</b><p class="muted mb0">Chọn đơn vị hoặc tháng khác.</p></div>'}`; } });

/* ================= THÀNH VIÊN APP (web) ================= */
scr({ code: 'M1', sys: 'web', grp: 'Thành viên app (web)', name: 'Tổng quan thành viên app', f: ['C', 'F13', 'F14'],
  render: () => crumb('Thành viên app') + head('Tổng quan thành viên app', 'Khách đã cài app VNG 360 và đăng ký bằng SĐT.') + `
    <div class="grid g4">
      <div class="kpi ok click" onclick="S.m2tab='all';go('M2')"><div class="k-l">Thành viên app</div><div class="k-v">6.480</div><div class="k-s">+412 trong tuần này</div></div>
      <div class="kpi info"><div class="k-l">Mở app hôm nay</div><div class="k-v">1.134</div><div class="k-s">17,5% thành viên</div></div>
      <div class="kpi info click" onclick="S.m2tab='act';go('M2')"><div class="k-l">Hoạt động 30 ngày</div><div class="k-v">3.870</div><div class="k-s">59,7% thành viên</div></div>
      <div class="kpi vio"><div class="k-l">Tỷ lệ khách đã cài app</div><div class="k-v">13,4%</div><div class="k-s">6.480 / 48.215 khách</div></div>
    </div>
    <div class="grid g4 mt16">
      <div class="kpi warn click" onclick="S.m2tab='idle';go('M2')"><div class="k-l">Không mở app 60 ngày</div><div class="k-v">1.020</div><div class="k-s">nên kéo lại bằng campaign</div></div>
      <div class="kpi bad click" onclick="S.m2tab='gone';go('M2')"><div class="k-l">Có thể đã xoá app</div><div class="k-v">214</div><div class="k-s">thông báo gửi không tới</div></div>
      <div class="kpi"><div class="k-l">Điểm khách đang có</div><div class="k-v">182.400.000</div><div class="k-s">tương đương 182,4 triệu đồng</div></div>
      <div class="kpi warn"><div class="k-l">Điểm hết hạn trong 30 ngày</div><div class="k-v">0</div><div class="k-s">điểm có hạn 12 tháng từ ngày tích</div></div>
    </div>
    <div class="grid mt16" style="grid-template-columns:1.4fr 1fr">
      <div class="card"><h3>Thành viên mới theo tuần</h3><div class="vbars">${[180, 260, 310, 420, 980, 1240, 412].map((v, i) => `<div class="${i === 6 ? 'cur' : ''}"><span>${fmt(v)}</span><i style="height:${v / 10}px"></i><span>T${i + 43}</span></div>`).join('')}</div><p class="small muted mb0">Tuần 47–48 tăng mạnh: chuyển khách iPOS CRM cũ của Kite sang app. Tuần 49 mới tính 3 ngày.</p></div>
      <div class="card"><h3>Đăng ký từ đâu</h3>
        <div class="hb"><span>QR tại quầy</span><div class="bar"><i style="width:61%"></i></div><b class="num">61%</b></div>
        <div class="hb"><span>Link trong tin Zalo</span><div class="bar"><i style="width:27%"></i></div><b class="num">27%</b></div>
        <div class="hb"><span>Tự tìm trên store</span><div class="bar"><i style="width:12%"></i></div><b class="num">12%</b></div>
        <h3 class="mt16">Tích và dùng điểm tháng 12</h3>
        <dl class="dl" style="grid-template-columns:1fr auto"><dt>Điểm được cộng</dt><dd class="num">+1.284.300</dd><dt>Điểm đã dùng</dt><dd class="num">−642.000</dd><dt>Dùng chéo (tích Kite, dùng Tiktak và ngược lại)</dt><dd class="num">118.400</dd></dl></div>
    </div>` });

const MEMS = [
  ['Phạm Thu Trang', '0912 345 678', '12/11/2026 · QR tại quầy', 'Hôm nay 09:41', 86400, 'iPhone', 'act'],
  ['Đặng Mai Phương', '0914 089 552', '14/11/2026 · Link Zalo', 'Hôm qua', 162000, 'Android', 'act'],
  ['Hoàng Gia Huy', '0868 230 441', '20/11/2026 · QR tại quầy', '02/12/2026', 19600, 'Android', 'act'],
  ['Nguyễn Minh Anh', '0903 112 908', '16/11/2026 · QR tại quầy', '03/12/2026', 25000, 'iPhone', 'act'],
  ['Đỗ Khánh Linh', '0977 118 640', '18/11/2026 · Link Zalo', '02/12/2026', 34400, 'iPhone', 'act'],
  ['Lê Hoàng Yến', '0935 667 120', '28/09/2026 · Chuyển từ iPOS CRM', '05/10/2026', 41200, 'iPhone', 'idle'],
  ['Phan Đức Long', '0909 553 287', '02/09/2026 · Tự tìm trên store', '20/09/2026', 128000, 'iPhone', 'gone'],
  ['Trương Bích Ngọc', '0982 404 113', '15/10/2026 · QR tại quầy', '—', 0, 'Android', 'lock']
];
const memSt = (m, i) => S.locked[i] === true ? 'lock' : S.locked[i] === false && m[6] === 'lock' ? 'act' : m[6];
const memTag = s => ({ act: '<span class="tag g">Đang hoạt động</span>', idle: '<span class="tag o">Không mở 60 ngày</span>', gone: '<span class="tag r">Có thể đã xoá app</span>', lock: '<span class="tag">Đã khoá</span>' })[s];
const M2T = { all: ['Tất cả', 6480, 'Thành viên app'], act: ['Đang hoạt động', 3870, 'Thành viên đang hoạt động'], idle: ['Không mở 60 ngày', 1020, 'Thành viên không mở app 60 ngày'], gone: ['Có thể đã xoá app', 214, 'Thành viên có thể đã xoá app'], lock: ['Đã khoá', 3, 'Thành viên đã khoá'] };

/* Lưu tập khách (dùng chung CRM và Thành viên app) */
function saveSeg() {
  const d = S.segDraft; if (!d.name.trim()) { d.err = 'Đặt tên cho tập khách.'; return render(); }
  const id = 'U' + Date.now().toString(36);
  S.segs = [{ id, name: d.name.trim(), n: d.n, desc: d.desc, u: d.u, cross: d.cross ? 1 : 0, mine: 1 }].concat(S.segs || []);
  S.segDraft = Object.assign(d, { saved: id }); render();
}
function useSeg(id) {
  const sg = segById(id); S.dlg = null;
  if (S.segFrom === 'R2' && S.camp) { S.camp.seg = id; S.camp.unit = sg.u; } else S.camp = newCampObj(sg.u, id);
  S.segFrom = ''; go('R2');
}
function segDialog() {
  const d = S.segDraft; if (S.dlg !== 'seg' || !d) return '';
  return `<div class="ov"><div class="dlg">${d.saved ? `<h2>Đã lưu tập khách</h2><p class="muted" style="margin-top:-6px"><b>${esc(d.name)}</b> · ${fmt(d.n)} khách. Dùng được ở bước 1 khi tạo campaign.</p>
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Đóng</button><button class="btn btn-p" onclick="useSeg('${d.saved}')">${S.segFrom === 'R2' ? 'Dùng cho campaign đang tạo' : 'Tạo campaign với tập này'}</button></div>`
    : `<h2>Lưu thành tập khách</h2><p class="muted" style="margin-top:-6px">${esc(d.desc)} · <b>${fmt(d.n)} khách</b></p>
      <div class="fld"><label>Tên tập khách</label><input id="segName" class="inp" value="${esc(d.name)}" oninput="S.segDraft.name=this.value;S.segDraft.err=''"></div>
      <div class="fld mb0"><label>Đơn vị dùng tập khách này</label><select class="inp" style="max-width:280px" onchange="S.segDraft.u=this.value"><option value="kite" ${d.u === 'kite' ? 'selected' : ''}>Kite Coffee</option><option value="tt" ${d.u === 'tt' ? 'selected' : ''}>Tiktak Co-working</option></select></div>
      ${d.err ? `<p class="perr">${d.err}</p>` : ''}
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Huỷ</button><button class="btn btn-p" onclick="saveSeg()">Lưu tập khách</button></div>`}</div></div>`;
}

scr({ code: 'M2', sys: 'web', grp: 'Thành viên app (web)', name: 'Danh sách thành viên app', f: ['C'],
  render: () => { const t = S.m2tab || 'all', q = (S.mq || '').toLowerCase(), qd = digits(S.mq);
    const rows = MEMS.map((m, i) => [m, i]).filter(([m, i]) => (t === 'all' || memSt(m, i) === t) && (!q || m[0].toLowerCase().includes(q) || (qd && digits(m[1]).includes(qd))));
    return crumb(['Thành viên app', 'M1'], 'Danh sách thành viên') + head('Danh sách thành viên app', '6.480 thành viên', `<button class="btn btn-o" onclick="S.segDraft={name:'${M2T[t][2]}',n:${M2T[t][1]},desc:'Thành viên app · ${M2T[t][0].toLowerCase()}',u:'kite'};S.dlg='seg';render()">Lưu thành tập khách</button>`) + `
    <div class="tabs">${Object.entries(M2T).map(([k, v]) => `<button class="${t === k ? 'on' : ''}" onclick="S.m2tab='${k}';render()">${v[0]} (${fmt(v[1])})</button>`).join('')}</div>
    <div class="row" style="margin-bottom:12px"><div class="srch" style="width:300px">${IC.search}<input id="mq" class="inp" placeholder="Tìm theo tên, SĐT" value="${esc(S.mq)}" oninput="S.mq=this.value;render()"></div></div>
    <div class="tbl"><table><thead><tr><th>Họ tên</th><th>SĐT</th><th>Đăng ký</th><th>Mở app gần nhất</th><th class="num">Điểm</th><th>Máy</th><th>Trạng thái</th></tr></thead><tbody>
    ${rows.length ? rows.map(([m, i]) => `<tr class="click" onclick="S.mem=${i};S.dlg=null;go('M3')"><td><b style="font-weight:500">${m[0]}</b></td><td>${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td><td class="num">${fmt(ptsOf(m[0], m[4]))}</td><td>${m[5]}</td><td>${memTag(memSt(m, i))}</td></tr>`).join('') : '<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">Không có thành viên khớp.</td></tr>'}
    </tbody></table></div>${segDialog()}`; } });

function adjSave() {
  const a = S.adj; if (!toInt(a.n)) { a.err = 'Nhập số điểm.'; return render(); }
  if (!(a.why || '').trim()) { a.err = 'Lý do là bắt buộc.'; return render(); }
  const m = MEMS[S.mem], v = toInt(a.n) * (a.ty === 'minus' ? -1 : 1);
  if (m[0] === TR.n) { S.myHist = [{ t: v > 0 ? 'Cửa hàng cộng điểm bù' : 'Cửa hàng điều chỉnh điểm', d: 'Hôm nay · ' + a.why.trim(), a: v }].concat(S.myHist || []); notify(`${v > 0 ? '+' : '−'}${fmt(Math.abs(v))} điểm do cửa hàng điều chỉnh`, 'Vừa xong · ' + a.why.trim(), "go('A7')"); }
  else S.ptsAdj[m[0]] = (S.ptsAdj[m[0]] || 0) + v;
  S.dlg = null; toast(`Đã ${v > 0 ? 'cộng' : 'trừ'} ${fmt(Math.abs(v))} điểm. Lưu lịch sử kèm lý do.`); render();
}
scr({ code: 'M3', sys: 'web', grp: 'Thành viên app (web)', name: 'Chi tiết thành viên · hỗ trợ khách', f: ['C'], nav: 'M2',
  render: () => { const i = S.mem || 0, m = MEMS[i], st = memSt(m, i), tr = m[0] === TR.n, bal = ptsOf(m[0], m[4]);
    const hist = tr ? TR_HIST.slice(0, 5).map(h => [h.d.split(' · ')[0], h.t + (h.d.includes('·') ? ' · ' + h.d.split(' · ')[1] : ''), h.a]) : [['02/12', 'Tích từ hoá đơn · ' + (m[0].includes('Phương') || m[0].includes('Long') ? 'Tiktak 1' : 'Kite Nguyễn Trãi'), Math.round(m[4] * .03) || 0]];
    const extra = (tr ? S.myHist || [] : []).map(h => ['Hôm nay', h.t + ' · ' + h.d.replace('Hôm nay · ', ''), h.a]);
    const offN = tr ? myOffers().filter(o => !o.used).length : m[6] === 'act' ? 1 : 0;
    return crumb(['Thành viên app', 'M1'], ['Danh sách thành viên', 'M2'], m[0]) + `
    <div class="pf-head"><span class="pf-av">${initials(m[0])}</span><div style="flex:1"><h1>${m[0]}</h1><div class="pf-tags">${memTag(st)}${tr ? `<span class="tag v">Nhận ưu đãi từ thương hiệu khác: ${S.consent.cross ? 'bật' : 'tắt'}</span>` : ''}<span class="muted small">${m[1]} · ${m[5]} · đăng ký ${m[2]}</span></div></div>${CUS.some(c => c.n === m[0]) ? `<button class="btn btn-o" onclick="S.cus='${(CUS.find(c => c.n === m[0]) || {}).id}';go('C7')">Mở hồ sơ khách</button>` : ''}</div>
    ${st === 'lock' ? '<div class="al e"><b>Tài khoản đang khoá</b>Khách không dùng được điểm và ưu đãi cho tới khi mở khoá.</div>' : ''}
    <div class="mini" style="margin-bottom:16px"><div><span>Điểm dùng được</span><b>${fmt(bal)}</b></div><div><span>Điểm chờ (hoá đơn hôm qua)</span><b>${tr ? '1.700' : '0'}</b></div><div><span>Ưu đãi chưa dùng</span><b>${offN}</b></div><div><span>Mở app 30 ngày</span><b>${st === 'act' ? (tr ? 24 : 9) + ' lần' : '0 lần'}</b></div></div>
    <div class="pf-cols">
      <div class="card"><h3>Lịch sử điểm</h3><div class="tbl"><table><thead><tr><th>Ngày</th><th>Nội dung</th><th class="num">Điểm</th></tr></thead><tbody>
        ${extra.concat(hist).map(([d, t, a]) => `<tr><td>${d}</td><td>${esc(t)}</td><td class="num">${a > 0 ? `<b style="color:var(--success-ink)">+${fmt(a)}</b>` : '−' + fmt(-a)}</td></tr>`).join('')}
      </tbody></table></div></div>
      <div><div class="card"><h3>Hỗ trợ khách</h3>
        <div class="pick" onclick="S.dlg='phone';render()"><div style="flex:1"><b style="font-weight:600">Đổi SĐT</b><div class="small muted">Khách mất số, đổi số mới. Điểm và ưu đãi giữ nguyên.</div></div>${IC.chev}</div>
        <div class="pick" onclick="toast('Đã đăng xuất mọi thiết bị. Khách đăng nhập lại bằng mã gửi qua Zalo.','i')"><div style="flex:1"><b style="font-weight:600">Đăng xuất mọi thiết bị</b><div class="small muted">Khi khách mất máy.</div></div>${IC.chev}</div>
        <div class="pick" onclick="S.adj={ty:'plus',n:'',why:'',err:''};S.dlg='pts';render()"><div style="flex:1"><b style="font-weight:600">Điều chỉnh điểm</b><div class="small muted">Cộng hoặc trừ, bắt buộc ghi lý do.</div></div>${IC.chev}</div>
        <div class="pick" onclick="S.dlg='lock';render()"><div style="flex:1"><b style="font-weight:600">${st === 'lock' ? 'Mở khoá tài khoản' : 'Khoá tài khoản'}</b><div class="small muted">${st === 'lock' ? 'Khách dùng lại được điểm và ưu đãi.' : 'Khi nghi gian lận điểm.'}</div></div>${IC.chev}</div>
      </div>
      <div class="card"><h3>Thiết bị</h3><dl class="dl" style="grid-template-columns:110px 1fr"><dt>Máy</dt><dd>${m[5] === 'iPhone' ? 'iPhone 14 · iOS 18.7' : 'Samsung A54 · Android 15'}</dd><dt>Đăng nhập</dt><dd>${m[2].split(' · ')[0]}</dd><dt>Thông báo</dt><dd>${st === 'gone' ? '<span class="tag r">Gửi không tới</span>' : '<span class="tag g">Nhận được</span>'}</dd></dl></div></div>
    </div>
    ${S.dlg === 'phone' ? `<div class="ov"><div class="dlg"><h2>Đổi SĐT cho ${m[0]}</h2>
      <div class="fld"><label>SĐT mới</label><input class="inp" inputmode="numeric" value="0938 222 516"></div>
      <div class="fld"><label>Xác minh chủ tài khoản</label>
        <div class="pick on"><span class="ck"></span><div>Khách đọc đúng ngày sinh và 1 hoá đơn gần nhất</div></div>
        <div class="pick on"><span class="ck"></span><div>Khách nhập mã gửi qua Zalo tới SĐT mới</div></div></div>
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Huỷ</button><button class="btn btn-p" onclick="S.dlg=null;render();toast('Đã đổi SĐT. SĐT cũ lưu thành SĐT phụ để vẫn khớp hoá đơn cũ.')">Đổi SĐT</button></div></div></div>` : ''}
    ${S.dlg === 'pts' ? `<div class="ov"><div class="dlg"><h2>Điều chỉnh điểm · ${m[0]}</h2>
      <div class="grid g2"><div class="fld"><label>Loại</label><select class="inp" onchange="S.adj.ty=this.value"><option value="plus" ${S.adj.ty === 'plus' ? 'selected' : ''}>Cộng điểm</option><option value="minus" ${S.adj.ty === 'minus' ? 'selected' : ''}>Trừ điểm</option></select></div><div class="fld"><label>Số điểm</label><input id="adjN" class="inp" inputmode="numeric" placeholder="Ví dụ 5.000" value="${esc(S.adj.n)}" oninput="S.adj.n=this.value"></div></div>
      <div class="fld"><label>Lý do (bắt buộc)</label><textarea id="adjW" class="inp" placeholder="Ví dụ: bù điểm do máy iPOS lỗi ngày 02/12, có xác nhận của cửa hàng trưởng" oninput="S.adj.why=this.value">${esc(S.adj.why)}</textarea></div>
      ${S.adj.err ? `<p class="perr">${S.adj.err}</p>` : ''}
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Huỷ</button><button class="btn btn-p" onclick="adjSave()">Lưu</button></div></div></div>` : ''}
    ${S.dlg === 'lock' ? `<div class="ov"><div class="dlg"><h2>${st === 'lock' ? 'Mở khoá' : 'Khoá'} tài khoản ${m[0]}?</h2><p class="muted">${st === 'lock' ? 'Khách dùng lại được điểm và ưu đãi ngay.' : 'Khách không dùng được điểm và ưu đãi cho tới khi mở khoá. Điểm vẫn giữ nguyên.'}</p>
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Huỷ</button><button class="btn ${st === 'lock' ? 'btn-p' : 'btn-d'}" onclick="S.locked[${i}]=${st === 'lock' ? 'false' : 'true'};S.dlg=null;toast('${st === 'lock' ? 'Đã mở khoá tài khoản.' : 'Đã khoá tài khoản.'}','i');render()">${st === 'lock' ? 'Mở khoá' : 'Khoá tài khoản'}</button></div></div></div>` : ''}`; } });

const REJ = ['Hoá đơn đã tích điểm cho SĐT khác', 'Ảnh không rõ, chưa xác minh được hoá đơn', 'Hoá đơn quá 7 ngày', 'Không tìm thấy hoá đơn trong dữ liệu cửa hàng'];
function reqDecide(id, v, why) {
  S.reqDone[id] = v; if (why) S.reqWhy[id] = why;
  const r = allReqs().find(x => x.id === id), p = reqPts(r);
  if (id === 'tr') {
    if (v === 'ok') { S.req.st = 'ok'; S.myHist = [{ t: 'Bổ sung từ ảnh hoá đơn', d: `Hôm nay · ${r.st.replace(' · ', ' ')}, hoá đơn 03/12`, a: p }].concat(S.myHist || []); notify(`+${fmt(p)} điểm từ ảnh hoá đơn`, `Vừa xong · ${r.st}, hoá đơn 03/12`, "go('A7')"); }
    if (v === 'no') { S.req.st = 'no'; S.req.why = why; notify('Yêu cầu bổ sung điểm chưa được duyệt', 'Vừa xong · ' + why, "go('A7')"); }
  } else if (v === 'ok') S.ptsAdj[r.n] = (S.ptsAdj[r.n] || 0) + p;
  S.rej = null;
  toast(v === 'ok' ? `Đã cộng ${fmt(p)} điểm. App báo khách.` : v === 'no' ? 'Đã từ chối. App báo khách kèm lý do.' : v === 'ask' ? 'Đã nhờ khách chụp lại ảnh. App báo khách.' : 'Đã để chờ. Hệ thống tự khớp khi cửa hàng nạp file.', v === 'ok' ? '' : 'i');
  const next = allReqs().findIndex(x => !S.reqDone[x.id]); if (next >= 0) S.reqSel = next;
  render();
}
scr({ code: 'M4', sys: 'web', grp: 'Thành viên app (web)', name: 'Yêu cầu bổ sung điểm', f: ['D', 'F13'],
  render: () => { const L = allReqs(); const i = Math.min(S.reqSel || 0, L.length - 1), r = L[i], done = S.reqDone, dv = done[r.id];
    const lbl = v => ({ ok: ['g', 'Đã duyệt'], no: ['', 'Đã từ chối'], hold: ['b', 'Chờ file'], ask: ['b', 'Chờ khách chụp lại'] })[v];
    const acts = r.k === 'r' ? `<button class="btn btn-o" onclick="reqDecide('${r.id}','ok')">Vẫn duyệt</button><span class="sp"></span><button class="btn btn-p" style="background:var(--error);border-color:var(--error)" onclick="S.rej={id:'${r.id}',why:REJ[0]};render()">Từ chối</button>`
      : r.no === 'Không đọc được' ? `<button class="btn btn-d" onclick="S.rej={id:'${r.id}',why:REJ[1]};render()">Từ chối</button><button class="btn btn-o" onclick="reqDecide('${r.id}','ask')">Nhờ khách chụp lại</button><span class="sp"></span><button class="btn btn-p" onclick="reqDecide('${r.id}','ok')">Duyệt, cộng điểm</button>`
      : r.k === 'o' ? `<button class="btn btn-d" onclick="S.rej={id:'${r.id}',why:REJ[3]};render()">Từ chối</button><button class="btn btn-o" onclick="reqDecide('${r.id}','ok')">Duyệt ngay</button><span class="sp"></span><button class="btn btn-p" onclick="reqDecide('${r.id}','hold')">Để chờ file</button>`
      : `<button class="btn btn-d" onclick="S.rej={id:'${r.id}',why:REJ[3]};render()">Từ chối</button><span class="sp"></span><button class="btn btn-p" onclick="reqDecide('${r.id}','ok')">Duyệt, cộng điểm</button>`;
    return crumb('Thành viên app', 'Yêu cầu bổ sung điểm') + head('Yêu cầu bổ sung điểm', `Chỉ những yêu cầu hệ thống không tự khớp được. Tháng này đã tự cộng 37 yêu cầu. Còn ${pendingReqs()} yêu cầu cần xử lý.`) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 420px;align-items:start">
      <div class="tbl"><table><thead><tr><th>Khách, nơi mua</th><th>Ngày mua</th><th class="num">Số tiền</th><th>Vì sao chưa tự khớp</th></tr></thead><tbody>
      ${L.map((q, j) => `<tr class="click${j === i ? ' hl' : ''}" onclick="S.reqSel=${j};S.rej=null;render()"><td><b style="font-weight:500">${q.n}</b>${q.app ? ' <span class="tag v">Mới</span>' : ''}<div class="small muted">${q.st}</div></td><td>${q.d.replace(' ', '<br>')}</td><td class="num">${money(q.amt)}</td><td>${done[q.id] ? `<span class="tag ${lbl(done[q.id])[0]}">${lbl(done[q.id])[1]}</span>` : `<span class="tag ${q.k}" style="white-space:normal">${q.why}</span>`}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="card"><h3>${r.n}</h3>
        <div class="row" style="align-items:flex-start;gap:16px"><div class="receipt">${r.st.toUpperCase()}<br>HĐ: ${r.no}<br>${r.d}<br>--------------------<br>${r.st.startsWith('Kite') ? 'Đồ uống, bánh (' + Math.max(1, Math.round(r.amt / 35000)) + ' món)' : 'Phòng họp 2 giờ x1'}<br>--------------------<br>TỔNG: ${money(r.amt)}</div>
        <dl class="dl" style="grid-template-columns:1fr;gap:2px"><dt>Số hoá đơn khách gửi</dt><dd>${r.no}</dd><dt class="mt8">Điểm sẽ cộng</dt><dd><b>${fmt(reqPts(r))}</b></dd></dl></div>
        <div class="al ${r.k === 'r' ? 'e' : r.k === 'b' ? 's' : 'w'} mt16"><b>${r.why}</b>${r.hint}${r.k === 'o' && r.no !== 'Không đọc được' ? ' Nếu duyệt ngay, hoá đơn được đánh dấu đã tích và không cộng lại khi file về.' : ''}</div>
        ${dv && dv !== 'hold' ? `<p class="muted mb0">Đã xử lý${S.reqWhy[r.id] ? ': ' + S.reqWhy[r.id] : ''}.</p>` : S.rej && S.rej.id === r.id ? `<div class="fld"><label>Lý do từ chối (khách thấy trên app)</label><select class="inp" onchange="S.rej.why=this.value">${REJ.map(x => `<option ${x === S.rej.why ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div class="row"><button class="btn btn-g" onclick="S.rej=null;render()">Huỷ</button><span class="sp"></span><button class="btn btn-p" style="background:var(--error);border-color:var(--error)" onclick="reqDecide('${r.id}','no',S.rej.why)">Xác nhận từ chối</button></div>` : `<div class="row" style="flex-wrap:wrap;gap:8px">${acts}</div>`}
      </div></div>`; } });

scr({ code: 'M5', sys: 'web', grp: 'Thành viên app (web)', name: 'Thương hiệu trên app', f: ['F15'],
  render: () => { const nw = S.bsel === 'new', k = nw ? '' : brandKeys().includes(S.bsel) ? S.bsel : 'kite', b = nw ? {} : brand(k), ed = nw ? {} : S.bdraft && S.bdraft.k === k ? S.bdraft : (S.bdraft = { k, desc: b.desc, show: b.show });
    return crumb('Thành viên app', 'Thương hiệu trên app') + head('Thương hiệu trên app', 'Các thương hiệu của VNGroup hiện trong app thành viên. Sửa ở đây, app cập nhật theo.', nw ? '' : `<button class="btn btn-p" onclick="newBrand()">${IC.plus}Thêm thương hiệu</button>`) + `
    <div class="tbl"><table><thead><tr><th>Thương hiệu</th><th>Hiện trên app</th><th>Tích, dùng điểm</th><th>Cửa hàng</th><th>Link</th><th>Sửa lần cuối</th></tr></thead><tbody>
      ${brandKeys().map(brand).map(x => `<tr class="click${x.k === k ? ' hl' : ''}" onclick="S.bsel='${x.k}';S.bdraft=null;render()"><td><b style="font-weight:500">${esc(x.n)}</b></td><td>${x.show ? '<span class="tag g">Đang hiện</span>' : '<span class="tag">Đang ẩn</span>'}</td><td>${x.pts}</td><td>${x.stores.length ? x.stores.length + (x.k === 'tt' ? ' cơ sở' : ' cửa hàng') : '—'}</td><td>${esc(x.link || '—')}</td><td>${x.upd}</td></tr>`).join('')}
    </tbody></table></div>
    ${nw ? brandForm() : `<div class="card mt16"><h3>Sửa: ${esc(b.n)}</h3><div class="grid g2">
      <div><div class="fld"><label>Mô tả ngắn</label><textarea id="bDesc" class="inp" oninput="S.bdraft.desc=this.value">${esc(ed.desc)}</textarea></div>
        <div class="fld"><label>Ảnh bìa</label><div class="dz" style="min-height:90px" onclick="toast('Chọn ảnh bìa mới (.jpg, .png, rộng tối thiểu 1200px)','i')"><b>${b.cover}</b><span>Bấm để đổi ảnh</span></div></div>
        <div class="pick${ed.show ? ' on' : ''}" onclick="S.bdraft.show=!S.bdraft.show;render()"><span class="ck"></span><div>Hiện thương hiệu này trên app</div></div></div>
      <div><div class="fld"><label>${k === 'tt' ? 'Cơ sở' : 'Cửa hàng'}</label>${b.stores.length ? b.stores.map(([n, h]) => `<div class="pick" style="cursor:default"><div style="flex:1">${n}<div class="small muted">${h}</div></div></div>`).join('') : (k === 'resort' ? '<p class="muted small">Chưa có cửa hàng. Khách đặt phòng qua link.</p>' : '<p class="muted small">Chưa có cửa hàng.</p>')}</div></div>
    </div><div class="row"><span class="sp"></span><button class="btn btn-p" onclick="S.brands['${k}']=Object.assign({},S.brands['${k}'],{desc:S.bdraft.desc,show:S.bdraft.show,upd:'${TODAY}'});toast('Đã lưu. App cập nhật trong vài phút.');render()">Lưu</button></div></div>`}`; } });
const BNEW = () => ({ n: '', desc: '', cover: '', pts: 'Chưa', earn: '', stores: [], sn: '', sh: '', link: '', url: '', show: false, err: '' });
function newBrand() { S.bsel = 'new'; S.bnew = BNEW(); render(); setTimeout(() => { const i = $('#bnN'); if (i) i.focus(); }, 30); }
function addStore() {
  const d = S.bnew; if (!d.sn.trim()) { toast('Nhập tên cửa hàng trước.', 'i'); return; }
  d.stores.push([d.sn.trim(), d.sh.trim() || 'Chưa có giờ mở cửa']); d.sn = ''; d.sh = ''; render(); setTimeout(() => { const i = $('#bnS'); if (i) i.focus(); }, 30);
}
function saveBrand() {
  const d = S.bnew, n = d.n.replace(/[<>&"'`]/g, '').trim();
  if (!n) { d.err = 'Nhập tên thương hiệu.'; render(); return; }
  if (brandKeys().map(brand).some(x => x.n.toLowerCase() === n.toLowerCase())) { d.err = 'Đã có thương hiệu tên này.'; render(); return; }
  const k = 'b' + Date.now().toString(36); S.brands = S.brands || {};
  S.brands[k] = { n, art: 'nb', desc: d.desc.trim() || 'Thương hiệu của VNGroup.', show: d.show, pts: d.pts, earn: d.pts === 'Có' ? (d.earn.trim() || 'Tích, dùng điểm') : 'Chưa tích điểm', stores: d.stores, link: d.link.trim(), url: d.url.trim(), upd: TODAY, cover: d.cover || 'Chưa có ảnh' };
  S.bsel = k; S.bnew = null; S.bdraft = null; toast(d.show ? 'Đã thêm ' + n + '. App cập nhật trong vài phút.' : 'Đã thêm ' + n + ', đang ẩn trên app.'); render();
}
function brandForm() {
  const d = S.bnew || (S.bnew = BNEW()), pk = (on, js, t, h) => `<div class="pick${on ? ' on' : ''}" onclick="${js};render()"><span class="ck"></span><div>${t}${h ? `<div class="small muted">${h}</div>` : ''}</div></div>`;
  return `<div class="card mt16"><h3>Thêm thương hiệu</h3><div class="grid g2">
    <div><div class="fld"><label>Tên thương hiệu</label><input id="bnN" class="inp${d.err ? ' bad' : ''}" value="${esc(d.n)}" placeholder="Ví dụ: Kite Bakery" oninput="S.bnew.n=this.value;if(S.bnew.err){S.bnew.err='';render()}">${d.err ? `<div class="hp perr">${d.err}</div>` : ''}</div>
      <div class="fld"><label>Mô tả ngắn</label><textarea id="bnD" class="inp" placeholder="Một hai câu giới thiệu, hiện ở trang thương hiệu trong app" oninput="S.bnew.desc=this.value">${esc(d.desc)}</textarea></div>
      <div class="fld"><label>Ảnh bìa</label><div class="dz" style="min-height:90px" onclick="S.bnew.cover='anh-bia.jpg';toast('Đã chọn ảnh bìa.','i');render()"><b>${d.cover || 'Chưa có ảnh'}</b><span>Bấm để chọn ảnh .jpg, .png, rộng tối thiểu 1200px</span></div></div>
      <div class="fld"><label>Tích, dùng điểm</label>${pk(d.pts === 'Có', "S.bnew.pts='Có'", 'Có', 'Cần nạp file hoá đơn hằng ngày của thương hiệu này')}${pk(d.pts === 'Chưa', "S.bnew.pts='Chưa'", 'Chưa, chỉ giới thiệu trên app')}
        ${d.pts === 'Có' ? `<input id="bnE" class="inp" value="${esc(d.earn)}" placeholder="Ví dụ: Tích 2% mọi hoá đơn" oninput="S.bnew.earn=this.value">` : ''}</div></div>
    <div><div class="fld"><label>Cửa hàng</label>${d.stores.map(([n, h], i) => `<div class="pick" style="cursor:default"><div style="flex:1">${esc(n)}<div class="small muted">${esc(h)}</div></div><button class="btn btn-g" onclick="S.bnew.stores.splice(${i},1);render()">Bỏ</button></div>`).join('') || '<p class="muted small">Chưa có cửa hàng. Để trống nếu khách đặt qua link.</p>'}
        <div class="row" style="gap:8px;flex-wrap:wrap"><input id="bnS" class="inp" style="flex:1 1 160px;width:auto" placeholder="Tên cửa hàng" value="${esc(d.sn)}" oninput="S.bnew.sn=this.value" onkeydown="if(event.key==='Enter')addStore()"><input id="bnH" class="inp" style="flex:0 1 130px;width:auto" placeholder="7:00–22:00" value="${esc(d.sh)}" oninput="S.bnew.sh=this.value" onkeydown="if(event.key==='Enter')addStore()"><button class="btn btn-o" onclick="addStore()">Thêm cửa hàng</button></div></div>
      <div class="fld"><label>Nút trên app</label><input id="bnL" class="inp" value="${esc(d.link)}" placeholder="Ví dụ: Xem thực đơn, Đặt phòng" oninput="S.bnew.link=this.value"><div class="hp">Để trống nếu không cần nút</div></div>
      <div class="fld"><label>Đường dẫn của nút</label><input id="bnU" class="inp" value="${esc(d.url)}" placeholder="https://" oninput="S.bnew.url=this.value"></div>
      ${pk(d.show, 'S.bnew.show=!S.bnew.show', 'Hiện ngay trên app', 'Bỏ chọn để lưu ẩn, chỉnh xong rồi bật ở bảng trên')}</div></div>
    <div class="row"><span class="sp"></span><button class="btn btn-g" onclick="S.bsel='kite';S.bnew=null;render()">Huỷ</button><button class="btn btn-p" onclick="saveBrand()">Thêm thương hiệu</button></div></div>`;
}

/* ================= MÁY QUẦY ================= */
const STORE_N = { kite: 'Kite Coffee · Nguyễn Trãi', tt: 'Tiktak 1' };
const storeShort = () => S.store === 'tt' ? 'Tiktak 1' : 'Kite Nguyễn Trãi';
const offVal = o => o.k === 'wel' ? Math.min(50000, Math.round(S.bill * .1)) : o.val;
const posOffers = () => myOffers().map(o => Object.assign({}, o, { block: o.used ? 'Đã dùng' : o.u !== 'vng' && o.u !== S.store ? (o.u === 'tt' ? 'Chỉ dùng tại Tiktak' : 'Chỉ dùng tại Kite') : o.minBill && S.bill < o.minBill ? `Hoá đơn chưa đủ ${money(o.minBill)}` : '' }));
const posMax = () => Math.max(0, Math.min(me().bal, S.bill - (S.posDone.offVal || 0)));
function posFind() {
  const d = digits(S.posPh);
  if (!/^0\d{9}$/.test(d)) { S.posErr = 'SĐT cần đủ 10 số, bắt đầu bằng 0.'; S.posStep = 0; return render(); }
  Object.assign(S, { posErr: '', posPh: fmtPh(d), posDone: {}, posPick: '' });
  if (d === '0912345678') { Object.assign(S, { posStep: 1, posFound: 'trang', fresh: false, newbie: false, appPhone: TR.p, prof: { n: TR.n, dob: TR.dob } }); }
  else { const c = CUS.find(x => digits(x.p) === d); S.posStep = 6; S.posFound = c ? c.id : ''; }
  render();
}
function posNext() {
  Object.assign(S, { posPh: '', posStep: 0, posPick: '', posPts: 20000, bill: 95000, posErr: '', posDone: {}, posFound: '', banner: 0 });
  go('Q1'); setTimeout(() => { const i = $('#posPh'); if (i) i.focus(); }, 30);
}
function posApply() {
  const o = posOffers().find(x => x.k === S.posPick); if (!o || o.block) return;
  S.used[o.k] = true; S.posDone.offer = o.k; S.posDone.offVal = offVal(o); S.posStep = 7; S.posPick = '';
  if (o.pts) notify(`+${fmt(o.pts)} điểm quà Kite đang chờ cộng`, `Vừa xong · cộng từ 12:00 ngày 05/12 cùng hoá đơn ${money(S.bill)}`, "go('A7')");
  render();
}
function posSend() {
  const pts = toInt(S.posPts), bal = me().bal;
  S.posErr = !pts ? 'Nhập số điểm muốn dùng.' : pts > bal ? `Khách chỉ có ${fmt(bal)} điểm.` : pts > posMax() ? `Không dùng quá số tiền còn phải trả (${money(posMax())}).` : '';
  if (S.posErr) return render();
  S.posPts = pts; S.posStep = 2; S.posT0 = Date.now(); go('Q2');
}
const posCustomer = () => `<div class="card"><div class="pos-cust"><span class="pf-av">PT</span><div style="flex:1"><b style="font-size:18px">${TR.n}</b><div class="small muted">${TR.p} · Thành viên VNG 360</div></div><div style="text-align:right"><div class="pos-pts">${fmt(me().bal)}</div><div class="small muted">điểm dùng được = ${money(me().bal)}</div></div></div></div>`;
function posNotFound() {
  const c = CUS.find(x => x.id === S.posFound);
  return `<div class="card"><h3>${c ? `${c.n} chưa cài app VNG 360` : 'Chưa có khách với SĐT này'}</h3><p class="muted">${c ? 'Khách có trong danh sách khách của ' + c.u.map(u => UN[u]).join(', ') + ' nhưng chưa là thành viên app, nên chưa có điểm và ưu đãi.' : 'Kiểm tra lại số khách đọc.'}</p>
    <div class="al i"><b>Mời khách cài app</b>Quét QR ở quầy, đăng ký bằng SĐT này để nhận quà chào mừng giảm 10%. Hoá đơn hôm nay vẫn nhập SĐT vào iPOS như bình thường.</div>
    <div class="row"><button class="btn btn-o" onclick="S.posStep=0;render();setTimeout(()=>{const i=$('#posPh');if(i){i.focus();i.select()}},30)">Nhập lại SĐT</button><span class="sp"></span><button class="btn btn-p" style="background:#0F766E" onclick="posNext()">Khách tiếp theo</button></div></div>`;
}
function posLines() {
  const L = [], d = S.posDone;
  if (d.offer) { const o = MYOF[d.offer]; L.push([`Ưu đãi: ${o.t}`, o.k === 'wel' ? `Giảm ${money(d.offVal)} bằng nút giảm giá "VNG 360"` : o.pts ? `Không giảm trên iPOS · ${fmt(o.pts)} điểm cộng từ 12:00 ngày mai` : `${o.ipos} bằng nút giảm giá "VNG 360"`]); }
  if (d.pts) L.push([`Điểm: ${fmt(d.pts)} điểm`, `Giảm ${money(d.pts)} bằng nút giảm giá "VNG 360"`]);
  return L;
}
const posSumCard = () => `<div class="card" style="text-align:left"><h3>Nhập trên iPOS</h3>${posLines().map(([a, b]) => `<div class="sumrow"><b>${a}</b><span>${b}</span></div>`).join('')}<div class="sumrow tot"><b>Tổng giảm trên hoá đơn ${money(S.bill)}</b><b>${money((S.posDone.offVal || 0) + (S.posDone.pts || 0))}</b></div></div>`;
function posPanel() {
  const offs = posOffers(), here = offs.filter(o => !o.block || o.block.startsWith('Hoá đơn')), away = offs.filter(o => !here.includes(o)), tag = o => o.u === 'tt' ? '<span class="tag tt">Tiktak</span>' : o.u === 'kite' ? '<span class="tag kite">Kite</span>' : '<span class="tag v">VNG 360</span>';
  return `<div class="card"><div class="row"><h3 style="margin:0;flex:1">Tổng hoá đơn trên iPOS</h3><input id="posBill" class="inp" inputmode="numeric" style="height:40px;width:150px;text-align:right" value="${fmt(S.bill)}" oninput="S.bill=toInt(this.value);render()"><span class="muted">đ</span></div></div>
    <div class="card"><h3>Ưu đãi khách đang có</h3>
      ${here.length ? here.map(o => `<div class="vrow${S.posPick === o.k ? ' on' : ''}${o.block ? ' dis' : ''}" ${o.block ? '' : `onclick="S.posPick='${o.k}';S.posErr='';render()"`}>${tag(o)}<div style="flex:1"><b>${o.t}</b><div class="small muted">${o.block || (o.k === 'wel' ? `Giảm 10%, tối đa 50.000đ: ${money(offVal(o))} cho hoá đơn này.` : o.hint)}</div></div></div>`).join('') : '<p class="muted mb0">Khách chưa có ưu đãi dùng được ở đây.</p>'}${away.length ? `<p class="small muted mb0 mt8">${[away.filter(o => !o.used).length ? `${away.filter(o => !o.used).length} ưu đãi chỉ dùng tại ${S.store === 'tt' ? 'Kite' : 'Tiktak'}` : '', away.filter(o => o.used).length ? `${away.filter(o => o.used).length} ưu đãi đã dùng` : ''].filter(Boolean).join(' · ')}, không hiện ở đây.</p>` : ''}</div>
    <div class="card"><h3>Dùng điểm</h3><div class="vrow${S.posPick === 'pts' ? ' on' : ''}" onclick="if(S.posPick!=='pts'){S.posPick='pts';S.posErr='';render()}"><div style="flex:1"><div class="small muted">Số điểm dùng (1 điểm = 1đ)</div><input id="posPts" class="inp" inputmode="numeric" style="height:40px;margin-top:4px" value="${fmt(S.posPts)}" oninput="S.posPts=toInt(this.value)" onfocus="if(S.posPick!=='pts'){S.posPick='pts';render()}"><div class="small muted mt8">Tối đa ${fmt(posMax())} điểm cho hoá đơn này</div></div></div>
      ${S.posErr ? `<p class="perr">${S.posErr}</p>` : ''}</div>
    <button class="btn btn-p posgo" ${S.posPick ? '' : 'disabled'} onclick="${S.posPick === 'pts' ? 'posSend()' : 'posApply()'}">${S.posPick === 'pts' ? 'Gửi yêu cầu tới app khách' : S.posPick ? 'Áp dụng ưu đãi' : 'Chọn ưu đãi hoặc dùng điểm'}</button>
    <button class="btn btn-g mt8" style="width:100%" onclick="posNext()">Khách tiếp theo</button>`;
}
function posDoneView() {
  return `${posSumCard()}${S.posDone.pts ? '' : `<button class="btn btn-o" style="width:100%;height:46px" onclick="S.posStep=1;S.posPick='pts';S.posPts=Math.min(20000,posMax());render()">Dùng thêm điểm cho hoá đơn này</button>`}
    <button class="btn btn-p posgo mt8" onclick="posNext()">Xong · khách tiếp theo</button>`;
}
scr({ code: 'Q1', sys: 'pos', grp: 'Máy quầy', name: 'Tra khách theo SĐT · dùng ưu đãi, điểm', f: ['F14', 'F8', 'F9'],
  render: () => { const st = S.posStep, found = st === 1 || st === 7; return `<div class="devs">${tablet(`
    <div class="pos-cols"><div>
      <div class="card"><h3 style="margin-bottom:10px">SĐT khách</h3><div class="row"><input class="inp bigin" id="posPh" inputmode="numeric" autocomplete="off" placeholder="Nhập SĐT khách" value="${esc(S.posPh)}" oninput="S.posPh=this.value" onkeydown="if(event.key==='Enter')posFind()">${S.posPh ? `<button class="btn btn-g" style="height:56px;width:48px;padding:0" title="Xoá" onclick="posNext()">${IC.close}</button>` : ''}<button class="btn btn-p" style="height:56px;padding:0 22px;background:#0F766E" onclick="posFind()">Tìm</button></div>
        ${S.posErr && !found ? `<p class="perr">${S.posErr}</p>` : ''}
        <p class="small muted mb0 mt8">Tích điểm không cần làm ở đây: nhập SĐT khách vào máy iPOS khi thanh toán là đủ.</p></div>
      ${found ? posCustomer() : st === 6 ? posNotFound() : `<div class="card" style="text-align:center;color:var(--ink-muted);padding:40px">Nhập SĐT khách để xem điểm và ưu đãi</div>`}
    </div><div>${found ? (st === 7 ? posDoneView() : posPanel()) : ''}</div></div>`)}</div>`; } });

scr({ code: 'Q2', sys: 'pos', grp: 'Máy quầy', name: 'Khách bấm Đồng ý trên app (hai máy)', f: ['F14'],
  render: () => { const st = S.posStep, end = (S.posT0 || Date.now()) + 180000;
    const tab = st === 3 ? `<div class="wait-c" style="padding-top:28px"><div class="mico" style="width:64px;height:64px;background:#DCF3E4;color:#15803D">${IC.check}</div><b style="font-size:22px">Đã trừ ${fmt(S.posDone.pts)} điểm</b><p class="muted" style="margin:0">Khách còn ${fmt(me().bal)} điểm.</p><div style="width:560px">${posSumCard()}</div><button class="btn btn-p" style="background:#0F766E" onclick="posNext()">Khách tiếp theo</button></div>`
      : st === 4 || st === 5 ? `<div class="wait-c" style="padding-top:60px"><div class="mico" style="width:64px;height:64px;background:#FEF0C7;color:#B54708;font-size:28px;font-weight:700">!</div><b style="font-size:22px">${st === 4 ? 'Khách đã từ chối' : 'Hết thời gian chờ'}</b><p class="muted" style="margin:0">Chưa trừ điểm của khách.</p>
        <div class="row" style="gap:10px;margin-top:8px"><button class="btn btn-o" onclick="S.posStep=2;S.posT0=Date.now();render()">Gửi lại yêu cầu</button><button class="btn btn-o" onclick="S.posStep=1;S.posPick='pts';go('Q1')">Đổi số điểm</button><button class="btn btn-p" style="background:#0F766E" onclick="${S.posDone.offer ? "S.posStep=7;go('Q1')" : 'posNext()'}">Thanh toán không dùng điểm</button></div></div>`
      : `<div class="wait-c" style="padding-top:70px"><div class="spin"></div><b style="font-size:20px">Đang chờ khách bấm Đồng ý trên app</b><p class="muted" style="margin:0">${TR.n} · dùng ${fmt(S.posPts)} điểm cho hoá đơn ${money(S.bill)}</p><p class="small muted">Còn <b data-cd="${end}" data-cdend="if(S.posStep===2&&S.cur==='Q2'){S.posStep=5;render()}">${cdText(end)}</b> · khách không thấy thông báo thì nhắc khách mở app VNG 360</p>
        <div class="row" style="gap:10px"><button class="btn btn-o" onclick="toast('Đã gửi lại thông báo tới app khách.','i')">Gửi lại thông báo</button><button class="btn btn-g" onclick="S.posStep=1;S.posPick='pts';go('Q1')">Huỷ yêu cầu</button></div></div>`;
    return `<div class="devs">${tablet(tab)}<div class="devcol"><span class="devlabel">Điện thoại của khách · app VNG 360</span>${phone(appHome(true) + (st === 2 ? consentSheet() : st === 3 && bannerOn() ? banner() : ''))}</div></div>`; } });

/* ================= APP KHÁCH HÀNG ================= */
function appWrap(label, inner, opt) { return `<div class="devs appdev"><div class="devcol"><span class="devlabel">${label}</span>${phone(inner, opt)}</div></div>`; }
const ticket = (o, sub) => `<button class="ticket${o.used ? ' used' : ''}" onclick="S.ofk='${o.k}';go('A10')"><div class="stub ${o.u === 'tt' ? 'tk' : o.u}">${o.stub}<span style="font-weight:500">${o.st2}</span></div><div class="tb2"><div class="tt">${o.t}</div>${sub === false ? '' : `<div class="ts">${o.s}</div>`}<div class="td${o.urg && !o.used ? ' urg' : ''}">${o.used ? 'Đã dùng' : o.short}</div></div></button>`;
const bannerOn = () => S.banner && Date.now() - S.banner < 5000;
const banner = () => `<div class="push" onclick="S.banner=0;${S.cur === 'Q2' ? 'render()' : "go('A7')"}"><span class="pi">V</span><div><b>VNG 360</b><p>Đã dùng ${fmt(S.posDone.pts || S.posPts)} điểm tại ${storeShort()}. Còn ${fmt(me().bal)} điểm.</p></div></div>`;
function sheet(title, body, actions) {
  return `<div class="mdim" onclick="S.sheet=null;render()"></div><div class="msheet"><div class="grab"></div><div class="mstack"><div class="mh3" style="text-align:center">${title}</div>${body}${actions || `<button class="mbtn sec" onclick="S.sheet=null;render()">Đóng</button>`}</div></div>`;
}
function docSheet() {
  if (S.sheet === 'terms') return sheet('Điều khoản sử dụng', `<div class="mmut msm" style="line-height:1.6">VNG 360 là chương trình thành viên chung của các thương hiệu VNGroup. Điểm tích ở thương hiệu này dùng được ở thương hiệu khác, 1 điểm = 1đ. Điểm có hạn 12 tháng kể từ ngày tích. Mỗi lần dùng điểm, bạn xác nhận trên app.</div>`);
  if (S.sheet === 'privacy') return sheet('Chính sách dữ liệu', `<div class="mmut msm" style="line-height:1.6">Chúng tôi dùng SĐT, họ tên, ngày sinh và lịch sử mua để tích điểm và gửi ưu đãi. Dữ liệu chỉ chia sẻ giữa các thương hiệu VNGroup khi bạn bật "Nhận ưu đãi từ các thương hiệu khác". Bạn tắt được bất cứ lúc nào, hoặc yêu cầu xoá tài khoản trong mục Tài khoản.</div>`);
  return '';
}

function appHome(noTab) {
  const m = me(), offs = myOffers().filter(o => !o.used), n = unread();
  return `<div class="mscroll${noTab ? '' : ' tab'}"><div class="mpad mstack">
    <div class="row" style="justify-content:space-between;margin-top:4px"><div><div class="mmut msm">Chào buổi sáng</div><div class="mh2">${esc(firstName())}</div></div>
      <div class="row" style="gap:8px"><button class="mib" aria-label="Thông báo" onclick="go('A14')">${IC.bell}${n ? `<span class="mbadge">${n}</span>` : ''}</button><button class="mib" aria-label="Tài khoản" onclick="go('A13')">${IC.user}</button></div></div>
    <div class="mcardpts"><div class="lbl">Điểm của bạn</div><div class="pts">${fmt(m.bal)}<small>điểm</small></div><div class="lbl" style="margin-top:2px">1 điểm = 1đ · dùng ở Kite và Tiktak</div>${m.pend ? `<span class="exp">+${fmt(m.pend)} điểm đang chờ · dùng được từ 12:00 hôm nay</span>` : ''}<button class="qbtn" onclick="go('A6')">${IC.qr}Mã</button></div>
    ${S.req && S.req.st === 'wait' ? `<button class="mband info" style="border:0;text-align:left;width:100%" onclick="go('A7')"><span class="mico p" style="width:34px;height:34px">${IC.clock}</span><span style="flex:1"><b>Yêu cầu bổ sung điểm đang xét</b><br><span class="mmut msm">Hoá đơn 03/12 · ${esc(S.req.store)}</span></span>${IC.chev}</button>` : ''}
    <button class="mband info" style="border:0;text-align:left;width:100%" onclick="S.a8=0;go('A8')"><span class="mico p" style="width:34px;height:34px">${IC.receipt}</span><span style="flex:1"><b>Thiếu điểm cho một hoá đơn?</b><br><span class="mmut msm">Chụp hoá đơn gửi trong 7 ngày</span></span>${IC.chev}</button>
    <div class="row" style="justify-content:space-between;margin-top:6px"><span class="mh3">Ưu đãi của bạn</span><button class="lk mlk" onclick="S.of9='all';go('A9')">Xem tất cả</button></div>
    ${offs.slice(0, 2).map(o => ticket(o, false)).join('') || '<div class="mgrp mmut msm">Chưa có ưu đãi nào.</div>'}
    <div class="row" style="justify-content:space-between;margin-top:6px"><span class="mh3">Thương hiệu VNGroup</span><button class="lk mlk" onclick="go('A12')">Xem tất cả</button></div>
    <div class="bgrid">${['kite', 'tt'].map(k => { const b = brand(k); return `<div class="bcard" onclick="S.brand='${k}';go('A15')"><div class="art ${b.art}">${b.n.split(' ')[0]}</div><div class="bb"><b>${b.n}</b><span>${k === 'kite' ? 'Tích 2%' : 'Tích đến 3%'}</span></div></div>`; }).join('')}</div>
  </div></div>${noTab ? '' : tabbar('home')}`;
}

scr({ code: 'A1', sys: 'app', grp: 'App khách hàng', name: 'Chào mừng (lần đầu mở app)', f: ['F11'],
  render: () => appWrap('App khách hàng · lần đầu mở app', `<div class="mscroll edge"><div style="background:linear-gradient(160deg,#4A1673,#3D1060 55%,#24093A);color:#fff;padding:96px 24px 40px;border-radius:0 0 28px 28px">
      <div style="width:56px;height:56px;border-radius:14px;background:#E8521A;display:grid;place-items:center;font-weight:700;font-size:26px">V</div>
      <div style="font-size:30px;font-weight:700;line-height:1.2;margin-top:22px">Một app cho Kite, Tiktak và các thương hiệu VNGroup</div></div>
    <div class="mpad mstack" style="margin-top:24px">
      ${[['Tích điểm tự động', 'Đọc SĐT khi thanh toán là được cộng điểm'], ['Dùng điểm chéo', 'Tích ở Kite, dùng ở Tiktak và ngược lại'], ['Ưu đãi riêng cho bạn', 'Quà sinh nhật, quà từ các thương hiệu khác']].map(([t, d]) => `<div class="row"><span class="mico">${IC.check}</span><div><b>${t}</b><div class="mmut msm">${d}</div></div></div>`).join('')}
      <button class="mbtn" style="margin-top:18px" onclick="startReg()">Bắt đầu bằng số điện thoại</button><div class="mmut msm" style="text-align:center">Đăng ký chưa đến 1 phút</div></div></div>`, { light: true }) });
function startReg() { S.fresh = true; S.newbie = false; S.consent = { cross: false, terms: false }; S.phErr = ''; S.a4err = ''; S.gift = false; go('A2'); }

function sendOtp() {
  const d = digits(S.appPhone);
  if (!/^0\d{9}$/.test(d)) { S.phErr = 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.'; return render(); }
  S.phErr = ''; S.appPhone = fmtPh(d); S.otpEnd = Date.now() + 60000;
  S.prof = isTrang() ? { n: TR.n, dob: TR.dob } : { n: '', dob: '' };
  go('A3');
}
scr({ code: 'A2', sys: 'app', grp: 'App khách hàng', name: 'Nhập SĐT', f: ['F12'],
  render: () => appWrap('App khách hàng · đăng ký', `<div class="mscroll">${mhd('', 'A1')}<div class="mpad mstack">
    <div class="mh2">Số điện thoại của bạn</div><div class="mmut">Dùng số bạn hay đọc khi thanh toán ở Kite, Tiktak để điểm được cộng tự động.</div>
    <div class="phonebox${S.phErr ? ' err' : ''}" style="margin-top:8px"><span class="cc">+84</span><input id="appPh" inputmode="numeric" autocomplete="tel" placeholder="Nhập số điện thoại" value="${esc(S.appPhone)}" oninput="S.appPhone=this.value" onkeydown="if(event.key==='Enter')sendOtp()"></div>
    ${S.phErr ? `<div class="merr">${S.phErr}</div>` : ''}
    <div class="mband info msm">Mã xác nhận gửi qua <b>&nbsp;Zalo&nbsp;</b> của số này.</div>
    <button class="mbtn" style="margin-top:8px" onclick="sendOtp()">Nhận mã qua Zalo</button></div></div>`) });

scr({ code: 'A3', sys: 'app', grp: 'App khách hàng', name: 'Nhập mã OTP gửi qua Zalo', f: ['F12'],
  render: () => { const wait = S.otpEnd && Date.now() < S.otpEnd; return appWrap('App khách hàng · đăng ký', `<div class="mscroll">${mhd('', 'A2')}<div class="mpad mstack">
    <div class="mh2">Nhập mã 6 số</div><div class="mmut">Đã gửi qua Zalo tới ${esc(S.appPhone)} · <a class="mlink" onclick="go('A2')">Đổi số</a></div>
    <div class="otpc" style="margin-top:8px">${'482915'.split('').map(d => `<div class="f">${d}</div>`).join('')}</div>
    ${wait ? `<div class="mmut msm">Gửi lại mã sau <span data-cd="${S.otpEnd}" data-cdend="render()">${cdText(S.otpEnd)}</span></div>` : `<button class="lk mlk" style="align-self:flex-start" onclick="S.otpEnd=Date.now()+60000;toast('Đã gửi lại mã qua Zalo.');render()">Gửi lại mã</button>`}
    <button class="mbtn" style="margin-top:8px" onclick="S.a4err='';go('A4')">Xác nhận</button>
    <div class="mband warn msm" style="margin-top:8px"><span><b>Không dùng Zalo?</b> Hiện mã chỉ gửi qua Zalo. Bạn vẫn đọc SĐT ở quầy như bình thường và có thể cài app sau.</span></div></div></div>`); } });

function finishReg() {
  if (!(S.prof.n || '').trim()) { S.a4err = 'Nhập họ tên để hoàn tất.'; return render(); }
  if (!S.consent.terms) { S.a4err = 'Bạn cần đồng ý Điều khoản và Chính sách dữ liệu để dùng app.'; return render(); }
  S.a4err = ''; S.fresh = true; S.newbie = !isTrang(); S.myHist = []; S.used = {}; S.req = null; S.gift = true; render();
}
scr({ code: 'A4', sys: 'app', grp: 'App khách hàng', name: 'Hoàn tất hồ sơ · quà chào mừng', f: ['F12', 'F9'],
  render: () => appWrap('App khách hàng · đăng ký', `<div class="mscroll">${mhd('Hồ sơ', 'A3')}<div class="mpad mstack">
    ${isTrang() ? '<div class="mband ok msm">Bạn đã là khách của Kite và Tiktak. Chúng tôi điền sẵn thông tin, bạn kiểm tra lại nhé.</div>' : '<div class="mband info msm">Chào bạn mới! Điền tên để hoàn tất.</div>'}
    <div class="mfield"><label>Họ tên</label><input id="pfN" class="minp" value="${esc(S.prof.n)}" oninput="S.prof.n=this.value"></div>
    <div class="mfield"><label>Ngày sinh (để nhận quà sinh nhật)</label><input id="pfD" class="minp" inputmode="numeric" placeholder="dd/mm/yyyy" value="${esc(S.prof.dob)}" oninput="S.prof.dob=this.value"></div>
    <div class="mcb ${S.consent.cross ? 'on' : ''}" role="checkbox" onclick="S.consent.cross=!S.consent.cross;render()"><span class="box">${IC.check}</span><span><b>Nhận ưu đãi từ các thương hiệu khác của VNGroup</b><br><span class="mmut">Ví dụ: là khách Kite, nhận quà từ Tiktak. Tắt được trong Tài khoản.</span></span></div>
    <div class="mcb ${S.consent.terms ? 'on' : ''}" role="checkbox" onclick="S.consent.terms=!S.consent.terms;S.a4err='';render()"><span class="box">${IC.check}</span><span>Tôi đồng ý <a class="mlink" onclick="event.stopPropagation();S.sheet='terms';render()">Điều khoản</a> và <a class="mlink" onclick="event.stopPropagation();S.sheet='privacy';render()">Chính sách dữ liệu</a></span></div>
    ${S.a4err ? `<div class="merr">${S.a4err}</div>` : ''}
    <button class="mbtn${S.consent.terms ? '' : ' dis'}" style="margin-top:8px" onclick="finishReg()">Hoàn tất</button></div></div>
    ${S.gift ? `<div class="mdim"></div><div class="msheet"><div class="grab"></div><div class="mstack" style="text-align:center"><div style="font-size:46px">🎁</div><div class="mh2">Quà chào mừng</div><div class="mmut">Giảm 10%, tối đa 50.000đ cho một hoá đơn ở Kite hoặc Tiktak. Dùng đến 03/01/2027.</div>
      ${S.newbie ? '' : `<div class="mband ok msm" style="text-align:left">Điểm Kite cũ của bạn đã chuyển sang: <b>&nbsp;${fmt(MIGRATED)} điểm</b></div>`}
      <button class="mbtn" onclick="S.gift=false;S.notif=[];notify('Chào mừng bạn đến VNG 360','Vừa xong · quà giảm 10% đã vào mục Ưu đãi',&quot;S.ofk='wel';go('A10')&quot;);go('A5')">Vào trang chủ</button></div></div>` : docSheet()}`) });

scr({ code: 'A5', sys: 'app', grp: 'App khách hàng', name: 'Trang chủ', f: ['F13', 'F14', 'F15'],
  render: () => appWrap('App khách hàng · trang chủ', appHome() + (bannerOn() ? banner() : '')) });

scr({ code: 'A6', sys: 'app', grp: 'App khách hàng', name: 'Mã thành viên', f: ['F13', 'F14'],
  render: () => appWrap('App khách hàng · mã thành viên', `<div class="mscroll tab">${mhd('Mã thành viên', 'A5')}<div class="mpad mstack">
    <div class="qrbox">${qrSvg(220, 11)}<div style="font-size:28px;font-weight:700;letter-spacing:.04em">${esc(S.appPhone)}</div><div class="mmut msm">${esc(S.prof.n)} · ${fmt(me().bal)} điểm</div></div>
    <div class="mband ok msm">Đọc số này cho thu ngân khi thanh toán. Điểm tự cộng sau khi cửa hàng nạp hoá đơn. Ưu đãi của bạn hiện trên máy quầy.</div></div></div>${tabbar('')}`) });

function reqCard() {
  const r = S.req; if (!r || r.st === 'ok') return '';
  if (r.st === 'no') return `<div class="mband warn msm"><span><b>Yêu cầu bổ sung điểm chưa được duyệt</b><br>Hoá đơn ${esc(r.no)} · ${esc(r.store)}. Lý do: ${esc(r.why || 'không xác minh được hoá đơn')}.</span></div>`;
  return `<div class="mgrp"><div class="row" style="justify-content:space-between"><span><b>Đang xét: bổ sung điểm</b><br><span class="mmut msm">Hoá đơn ${esc(r.no)} · ${esc(r.store)} · có kết quả trong 2 ngày làm việc</span></span><span class="mmut">+${fmt(r.pts)}</span></div></div>`;
}
scr({ code: 'A7', sys: 'app', grp: 'App khách hàng', name: 'Lịch sử điểm', f: ['F13', 'F14'],
  render: () => { const m = me(), f = S.hf || 'all', rows = m.hist.filter(h => f === 'all' || (f === 'earn' ? h.a > 0 : h.a < 0));
    const chip = (k, l) => `<button class="mchip${f === k ? ' on' : ''}" onclick="S.hf='${k}';render()">${l}</button>`;
    return appWrap('App khách hàng · lịch sử điểm', `<div class="mscroll tab">${mhd('Lịch sử điểm', 'A5')}
    <div class="mchips">${chip('all', 'Tất cả')}${chip('earn', 'Được cộng')}${chip('use', 'Đã dùng')}</div>
    <div class="mpad mstack" style="margin-top:12px">
    ${reqCard()}
    ${m.pend && f !== 'use' ? `<div class="mgrp"><div class="row" style="justify-content:space-between"><span><b>Đang chờ</b><br><span class="mmut msm">Hoá đơn Kite Nguyễn Trãi 03/12 · dùng được từ 12:00 hôm nay</span></span><span class="amt-p">+${fmt(m.pend)}</span></div></div>` : ''}
    ${rows.length ? `<div class="mlist">${rows.map(h => `<div class="mrow"><span class="mico ${h.a > 0 ? '' : 'o'}">${h.a > 0 ? IC.plus : IC.minus}</span><div class="tx"><div class="t1">${h.t}</div><div class="t2">${h.d}</div></div><span class="${h.a > 0 ? 'amt-p' : 'amt-m'}">${h.a > 0 ? '+' : '−'}${fmt(Math.abs(h.a))}</span></div>`).join('')}</div>` : '<div class="mgrp mmut msm">Chưa có giao dịch ở mục này.</div>'}
    ${m.oldest ? `<div class="mmut msm">Điểm hết hạn sau 12 tháng kể từ ngày tích, dùng điểm cũ trước. Sớm nhất: ${fmt(m.oldest)} điểm hết hạn ${m.oldestTo}.</div>` : ''}
    <button class="mbtn sec" onclick="S.a8=0;go('A8')">Thiếu điểm cho một hoá đơn?</button></div></div>${tabbar('his')}`); } });

function sendReq() {
  const q = S.rq; if (!toInt(q.amt) || !String(q.no).trim()) { S.rqErr = 'Kiểm tra lại số hoá đơn và số tiền.'; return render(); }
  const amt = toInt(q.amt);
  S.rqErr = ''; S.req = { st: 'wait', store: q.store, no: q.no, amt, d: '03/12/2026 18:20', pts: Math.round(amt * (String(q.store).startsWith('Tiktak') ? .03 : .02)) }; S.a8 = 2; render();
}
scr({ code: 'A8', sys: 'app', grp: 'App khách hàng', name: 'Bổ sung điểm bằng ảnh hoá đơn', f: ['D'],
  render: () => { if (!S.rq) S.rq = { store: 'Kite · Nguyễn Trãi', no: 'KNT-031226-0371', amt: '110.000' };
    const st = S.a8 || 0, q = S.rq, left = S.req ? 2 : 3;
    const body = st === 2 ? `<div style="text-align:center;padding:30px 0 10px"><span class="mico" style="width:72px;height:72px;margin:0 auto;background:#DCF3E4;color:#15803D">${IC.check}</span><div class="mh2" style="margin-top:14px">Đã gửi yêu cầu</div>
        <div class="mmut" style="margin-top:6px">Cửa hàng đối chiếu hoá đơn ${esc(S.req.no)} và trả lời trong 2 ngày làm việc. Nếu khớp, bạn được cộng khoảng <b>${fmt(S.req.pts)} điểm</b>. Kết quả báo qua thông báo trong app.</div></div>
        <button class="mbtn" onclick="S.a8=0;go('A7')">Xem trong Lịch sử điểm</button><button class="mbtn ghost" onclick="S.a8=0;go('A5')">Về trang chủ</button>`
      : st === 1 ? `<div class="photo"><div class="receipt" style="width:170px;transform:rotate(-2deg)">KITE · NGUYỄN TRÃI<br>HĐ: KNT-031226-0371<br>03/12/2026 18:20<br>----------------<br>TỔNG: 110.000đ</div><button class="mchip" style="position:absolute;right:12px;bottom:12px" onclick="S.a8=0;render()">Chụp lại</button></div>
        <div class="mfield"><label>Nơi mua</label><select class="minp" onchange="S.rq.store=this.value">${['Kite · Nguyễn Trãi', 'Kite · Láng Hạ', 'Kite · Cầu Giấy', 'Tiktak 1', 'Tiktak 2'].map(x => `<option ${x === q.store ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
        <div class="row"><div class="mfield" style="flex:1"><label>Số hoá đơn</label><input id="rqNo" class="minp" value="${esc(q.no)}" oninput="S.rq.no=this.value"></div><div class="mfield" style="width:130px"><label>Số tiền</label><input id="rqAmt" class="minp" inputmode="numeric" value="${esc(q.amt)}" oninput="S.rq.amt=this.value"></div></div>
        <div class="mmut msm">Ngày mua 03/12/2026 18:20 · app đọc từ ảnh, bạn kiểm tra lại.</div>${S.rqErr ? `<div class="merr">${S.rqErr}</div>` : ''}
        <button class="mbtn" onclick="sendReq()">Gửi yêu cầu</button>`
      : `<div class="photo"><span class="mico p" style="width:64px;height:64px">${IC.cam}</span><span class="msm mmut">Chụp rõ số hoá đơn, ngày và tổng tiền</span></div>
        <button class="mbtn" onclick="S.a8=1;render()">Chụp hoá đơn</button><button class="mbtn sec" onclick="S.a8=1;render()">Chọn ảnh có sẵn</button>
        <div class="mmut msm">Gửi trong 7 ngày kể từ ngày mua. Tháng 12 bạn còn ${left} lần gửi.</div>`;
    return appWrap('App khách hàng · bổ sung điểm', `<div class="mscroll">${mhd('Bổ sung điểm', st === 1 ? 'A8' : 'A7')}<div class="mpad mstack">${body}</div></div>`); },
  after: () => { const b = document.querySelector('#stage .mhd .mib'); if (b && (S.a8 || 0) === 1) b.setAttribute('onclick', 'S.a8=0;render()'); } });

scr({ code: 'A9', sys: 'app', grp: 'App khách hàng', name: 'Ưu đãi của tôi', f: ['F8', 'F9'],
  render: () => { const all = myOffers(), f = S.of9 || 'all', live = all.filter(o => !o.used);
    const list = f === 'used' ? all.filter(o => o.used) : live.filter(o => f === 'all' || o.u === f || o.u === 'vng');
    const chip = (k, l) => `<button class="mchip${f === k ? ' on' : ''}" onclick="S.of9='${k}';render()">${l}</button>`;
    return appWrap('App khách hàng · ưu đãi', `<div class="mscroll tab"><div class="mhd"><h1 style="text-align:left">Ưu đãi của tôi</h1></div>
    <div class="mchips">${chip('all', `Tất cả (${live.length})`)}${chip('kite', 'Kite')}${chip('tt', 'Tiktak')}${chip('used', 'Đã dùng')}</div>
    <div class="mpad mstack" style="margin-top:12px">${list.map(o => ticket(o)).join('') || '<div class="mgrp mmut msm">Chưa có ưu đãi ở mục này.</div>'}
    ${!S.consent.cross && f !== 'used' ? '<div class="mband info msm"><span>Bạn đang tắt ưu đãi từ các thương hiệu khác. <a class="mlink" onclick="go(\'A13\')">Bật trong Tài khoản</a></span></div>' : ''}</div></div>${tabbar('vc')}`); } });

function bookSheet() {
  if (S.sheet !== 'book') return '';
  return sheet('Đặt chỗ ở Tiktak', `<div class="mlist">${brand('tt').stores.map(([n, h]) => `<div class="mrow"><div class="tx"><div class="t1">${n}</div><div class="t2">${h}</div></div><button class="mchip" onclick="toast('Đang gọi ${n}…','i')">Gọi</button></div>`).join('')}</div>
    <button class="mbtn" onclick="S.sheet=null;toast('Mở trang đặt chỗ của Tiktak','i');render()">Đặt trên web Tiktak</button>`);
}
scr({ code: 'A10', sys: 'app', grp: 'App khách hàng', name: 'Chi tiết ưu đãi', f: ['F8', 'F9'],
  render: () => { const all = myOffers(), o = all.find(x => x.k === S.ofk) || all[0];
    if (!o) return appWrap('App khách hàng · ưu đãi', `<div class="mscroll">${mhd('Ưu đãi', 'A9')}<div class="mpad"><div class="mgrp mmut">Ưu đãi này không còn.</div></div></div>`);
    const from = o.u === 'tt' ? 'Tiktak Co-working' : o.u === 'kite' ? 'Kite Coffee' : 'Kite và Tiktak';
    return appWrap('App khách hàng · chi tiết ưu đãi', `<div class="mscroll edge"><div class="ofhero art ${o.u === 'vng' ? 'vngart' : o.u}"><button class="mib" onclick="go('A9')">${IC.back}</button><span class="k">${o.cross ? 'Quà từ' : o.u === 'vng' ? 'Quà VNG 360' : 'Ưu đãi của'}</span><span class="n">${from}</span></div>
    <div class="mpad mstack" style="margin-top:18px">
      <div class="mh2">${o.t}</div><div class="mmut">${o.desc}</div>
      ${o.used ? '<div class="mband ok msm">Bạn đã dùng ưu đãi này.</div>' : ''}
      <div class="mlist">${[['Dùng đến', o.to], ['Điều kiện', o.cond], ['Cách dùng', o.how], ['Dùng tại', o.where]].map(([k, v]) => `<div class="mrow"><div class="tx"><div class="t2">${k}</div><div class="t1">${v}</div></div></div>`).join('')}</div>
      ${o.book && !o.used ? `<button class="mbtn" onclick="S.sheet='book';render()">Đặt chỗ trước</button>` : ''}
      ${o.used ? '' : `<button class="mbtn${o.book ? ' sec' : ''}" onclick="go('A6')">Đưa mã thành viên ở quầy</button>`}
      <div class="mband info msm"><span><b>Vì sao tôi nhận được?</b> ${o.why}${o.cross ? ' <a class="mlink" onclick="go(\'A13\')">Tắt trong Tài khoản</a>' : ''}</span></div></div></div>${bookSheet()}`); } });

function consentSheet() {
  const pts = S.posPts, left = me().bal - pts, end = (S.posT0 || Date.now()) + 180000;
  return `<div class="mdim"></div><div class="msheet"><div class="grab"></div>
    <div class="mstack"><div style="text-align:center"><div class="mmut msm">${storeShort()}</div><div class="mh2" style="margin-top:4px">Dùng ${fmt(pts)} điểm?</div><div class="mmut" style="margin-top:6px">Cho hoá đơn ${money(S.bill)}. Sau khi dùng bạn còn ${fmt(left)} điểm.</div></div>
    <div class="mgrp"><div class="row" style="justify-content:space-between"><span class="mmut">Giảm trên hoá đơn</span><b>${money(pts)}</b></div></div>
    <button class="mbtn" onclick="posAgree()">Đồng ý</button><button class="mbtn ghost" onclick="posDecline()">Từ chối</button>
    <div class="mmut msm" style="text-align:center">Yêu cầu hết hạn sau <span data-cd="${end}">${cdText(end)}</span></div></div></div>`;
}
function posAgree() {
  const pts = S.posPts;
  S.myHist = [{ t: `Dùng ở ${storeShort()}`, d: 'Hôm nay · bạn đã bấm Đồng ý', a: -pts }].concat(S.myHist || []);
  S.posDone.pts = pts; S.posStep = 3; S.banner = Date.now();
  notify(`Đã dùng ${fmt(pts)} điểm tại ${storeShort()}`, 'Vừa xong · bạn đã bấm Đồng ý', "go('A7')");
  S.notif[0].unread = 0;
  render(); setTimeout(() => { if (findScr(S.cur)) render(); }, 5200);
}
function posDecline() { S.posStep = 4; toast('Bạn đã từ chối. Không trừ điểm.', 'i'); render(); }
scr({ code: 'A11', sys: 'app', grp: 'App khách hàng', name: 'Đồng ý dùng điểm tại quầy', f: ['F14'],
  render: () => appWrap('App khách hàng · thu ngân gửi yêu cầu dùng điểm', appHome() + (S.posStep === 2 ? consentSheet() : bannerOn() ? banner() : '')) });

scr({ code: 'A12', sys: 'app', grp: 'App khách hàng', name: 'Thương hiệu VNGroup', f: ['F15'],
  render: () => appWrap('App khách hàng · thương hiệu', `<div class="mscroll tab"><div class="mhd"><h1 style="text-align:left">Thương hiệu VNGroup</h1></div><div class="mpad mstack">
    ${brandKeys().map(brand).filter(b => b.show).map(b => `<button class="bcard" style="width:100%" onclick="S.brand='${b.k}';go('A15')"><div class="art ${b.art}" style="height:110px">${b.n}</div><div class="bb"><b>${b.n}</b><span>${b.earn}</span><br><span>${b.stores.length ? b.stores.length + (b.k === 'tt' ? ' cơ sở' : ' cửa hàng') : b.link}</span></div></button>`).join('')}
  </div></div>${tabbar('br')}`) });

const tog = (on, js) => `<button class="mtog${on ? ' on' : ''}" role="switch" aria-checked="${on}" onclick="${js}"><i></i></button>`;
function acctSheet() {
  if (S.sheet === 'prof') return sheet('Thông tin cá nhân', `<div class="mfield"><label>Họ tên</label><input id="acN" class="minp" value="${esc(S.prof.n)}" oninput="S.prof.n=this.value"></div><div class="mfield"><label>Ngày sinh</label><input id="acD" class="minp" inputmode="numeric" value="${esc(S.prof.dob)}" oninput="S.prof.dob=this.value"></div>`,
    `<button class="mbtn" onclick="S.sheet=null;toast('Đã lưu thông tin.');render()">Lưu</button>`);
  if (S.sheet === 'logout') return sheet('Đăng xuất khỏi máy này?', '<div class="mmut msm" style="text-align:center">Điểm và ưu đãi vẫn giữ. Đăng nhập lại bằng SĐT và mã gửi qua Zalo.</div>',
    `<button class="mbtn" onclick="S.sheet=null;toast('Đã đăng xuất.','i');go('A2')">Đăng xuất</button><button class="mbtn ghost" onclick="S.sheet=null;render()">Huỷ</button>`);
  if (S.sheet === 'delete') return sheet('Xoá tài khoản?', `<div class="mmut msm" style="text-align:center">Bạn sẽ mất ${fmt(me().bal)} điểm và các ưu đãi đang có. Không khôi phục được.</div>`,
    `<button class="mbtn" style="background:#B42318" onclick="S.sheet=null;toast('Đã gửi yêu cầu xoá tài khoản.','i');go('A1')">Xoá tài khoản</button><button class="mbtn ghost" onclick="S.sheet=null;render()">Giữ tài khoản</button>`);
  return docSheet();
}
scr({ code: 'A13', sys: 'app', grp: 'App khách hàng', name: 'Tài khoản', f: ['F12', 'F9'],
  render: () => appWrap('App khách hàng · tài khoản', `<div class="mscroll">${mhd('Tài khoản', 'A5')}<div class="mpad mstack">
    <div class="mcard row" style="gap:14px"><span class="mav">${initials(S.prof.n)}</span><div style="flex:1"><b>${esc(S.prof.n)}</b><div class="mmut msm">${esc(S.appPhone)} · thành viên từ ${me().since}</div></div></div>
    <div class="mlist">
      <div class="mrow"><div class="tx"><div class="t1">Nhận ưu đãi từ các thương hiệu khác</div><div class="t2">Ví dụ: là khách Kite, nhận quà từ Tiktak</div></div>${tog(S.consent.cross, "S.consent.cross=!S.consent.cross;toast(S.consent.cross?'Đã bật ưu đãi từ thương hiệu khác.':'Đã tắt. Bạn không nhận ưu đãi từ thương hiệu khác nữa.','i');render()")}</div>
      <div class="mrow"><div class="tx"><div class="t1">Thông báo ưu đãi và điểm</div><div class="t2">Báo khi được cộng điểm, có ưu đãi mới</div></div>${tog(S.pushOn, 'S.pushOn=!S.pushOn;render()')}</div></div>
    <div class="mlist">${[['Thông tin cá nhân', 'prof'], ['Điều khoản sử dụng', 'terms'], ['Chính sách dữ liệu', 'privacy']].map(([t, k]) => `<button class="mrow" onclick="S.sheet='${k}';render()"><div class="tx"><div class="t1">${t}</div></div>${IC.chev}</button>`).join('')}</div>
    <button class="mbtn sec" onclick="S.sheet='logout';render()">Đăng xuất</button>
    <button class="mbtn ghost" style="color:#B42318" onclick="S.sheet='delete';render()">Xoá tài khoản</button></div></div>${acctSheet()}`) });

scr({ code: 'A14', sys: 'app', grp: 'App khách hàng', name: 'Thông báo', f: ['F7', 'F13'],
  render: () => { const L = myNotifs(); setTimeout(() => { if ((S.notif || []).some(n => n.unread)) { S.notif.forEach(n => { n.unread = 0; }); saveS(); } }, 0);
    return appWrap('App khách hàng · thông báo', `<div class="mscroll">${mhd('Thông báo', 'A5')}<div class="mpad mstack">
    ${L.length ? `<div class="mlist">${L.map((n, i) => `<button class="mrow${n.unread ? ' unread' : ''}" onclick="${esc(n.go)}"><span class="mico p">${IC.bell}</span><div class="tx"><div class="t1">${n.t}</div><div class="t2">${n.d}</div></div>${IC.chev}</button>`).join('')}</div>` : '<div class="mgrp mmut msm">Chưa có thông báo.</div>'}</div></div>`); } });

scr({ code: 'A15', sys: 'app', grp: 'App khách hàng', name: 'Chi tiết thương hiệu', f: ['F15'],
  render: () => { const b = brand(S.brand || 'kite'), offs = myOffers().filter(o => !o.used && (o.u === b.k || (o.u === 'vng' && (b.k === 'kite' || b.k === 'tt'))));
    return appWrap('App khách hàng · thương hiệu', `<div class="mscroll edge"><div class="ofhero art ${b.art}"><button class="mib" onclick="go('A12')">${IC.back}</button><span class="n">${b.n}</span><span class="k">${b.earn}</span></div>
    <div class="mpad mstack" style="margin-top:18px"><div class="mmut">${esc(b.desc)}</div>
      ${(() => { const st = b.stores.length ? `<div class="mh3">${b.k === 'tt' ? 'Cơ sở' : 'Cửa hàng'}</div><div class="mlist">${b.stores.map(([n, h]) => `<div class="mrow"><div class="tx"><div class="t1">${n}</div><div class="t2">Mở cửa ${h}</div></div><button class="mchip" onclick="toast('Mở bản đồ: ${n}','i')">Chỉ đường</button></div>`).join('')}</div>` : '';
        const bt = b.k === 'kite' || (!BRANDS0[b.k] && !b.link) ? '' : !BRANDS0[b.k] ? `<button class="mbtn" onclick="toast('Mở trang của thương hiệu','i')">${esc(b.link)}</button>` : `<button class="mbtn" onclick="${b.k === 'tt' ? "S.sheet='book';render()" : "toast('Mở trang đặt phòng của Resort','i')"}">${b.k === 'tt' ? 'Đặt chỗ, đặt phòng họp' : 'Đặt phòng trên web'}</button>`;
        const of = offs.length ? `<div class="mh3">Ưu đãi của bạn ở đây</div>${offs.map(o => ticket(o, false)).join('')}` : '';
        return b.k === 'tt' ? bt + of + st : st + bt + of; })()}</div></div>${bookSheet()}`); } });

/* ================= Vừa khung, khởi động ================= */
function fit() {
  const w = document.querySelector('#stage > .app');
  if (w) {
    const st = $('#stage'); w.style.zoom = 1; w.style.height = '';
    const z = Math.min(1, st.clientWidth / 1180);
    if (z < 1) { w.style.zoom = z; w.style.height = Math.max(760, st.clientHeight / z) + 'px'; }
  }
  const d = document.querySelector('#stage .devs'); if (!d) return;
  d.style.zoom = 1;
  if (document.body.classList.contains('mobile') && d.classList.contains('appdev')) return;
  const st = $('#stage'), z = Math.min(1, (st.clientWidth - 16) / d.scrollWidth, (st.clientHeight - 8) / d.scrollHeight);
  d.style.zoom = Math.max(document.body.classList.contains('mobile') ? .2 : .5, z);
}
const DEFAULT = { index: 'MVP', crm: 'C1', remkt: 'R1', mem: 'A1' };
function start() {
  loadS();
  document.body.classList.add('p-' + P);
  if (P === 'mem' && window.innerWidth < 600) document.body.classList.add('mobile');
  S.notes = false;
  document.body.classList.toggle('notes-on', S.notes);
  const h = decodeURIComponent(location.hash.slice(1));
  S.cur = local().some(s => s.code === h) ? h : DEFAULT[P];
  S.jr = S.jr || 0;
  if (P === 'mem') syncJourney(S.cur);
  render();
}
window.addEventListener('resize', () => { if (P === 'mem') document.body.classList.toggle('mobile', window.innerWidth < 600); render(); });
window.addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && h !== S.cur && findScr(h) && prodOf(h) === P) go(h); });
start();
