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
  crm: [{ g: 'Khách hàng', items: [['C1', 'Tổng quan'], ['C6', 'Khách hàng'], ['C2', 'Nạp danh sách khách'], ['C4', 'Nạp hoá đơn hằng ngày'], ['C8', 'Khách trùng', '3']] },
    { g: 'Thành viên app', items: [['M1', 'Tổng quan thành viên'], ['M2', 'Danh sách thành viên'], ['M4', 'Yêu cầu bổ sung điểm', '4'], ['M5', 'Thương hiệu trên app']] }],
  remkt: [{ g: 'Re-MKT', items: [['R1', 'Campaign'], ['R8', 'Ưu đãi'], ['R10', 'Ưu đãi chéo'], ['R11', 'Báo cáo']] }]
};
function webShell(s, body) {
  const navKey = s.nav || s.code;
  const u = s.user || ['TH', 'Nguyễn Thu Hà', 'Quản lý đơn vị · Kite Coffee'];
  const nav = (NAVS[P] || []).map(g => `<div class="sb-g">${g.g}</div>` + g.items.map(([c, t, n]) =>
    `<div class="nv${c === navKey ? ' act' : ''}" onclick="go('${c}')">${t}${n ? `<span class="cnt">${n}</span>` : ''}</div>`).join('')).join('');
  return `<div class="app">
    <aside class="sb">
      <div class="sb-head"><span class="logo">V</span>${PNAME[P]}<small>MVP</small></div>
      <nav class="sb-nav">${nav}</nav>
      <div class="sb-foot"><span class="av">${u[0]}</span><div><b>${u[1]}</b><span>${u[2]}</span></div></div>
    </aside>
    <section class="mn">
      <div class="tb"><span class="lbl">Đơn vị</span>
        <select class="inp" onchange="S.unit=this.value;render()"><option ${S.unit === 'Kite Coffee' ? 'selected' : ''}>Kite Coffee</option><option ${S.unit === 'Tiktak Co-working' ? 'selected' : ''}>Tiktak Co-working</option><option ${S.unit === 'Tất cả đơn vị (HO)' ? 'selected' : ''}>Tất cả đơn vị (HO)</option></select>
        <span class="sp"></span><span class="muted small">Dữ liệu hoá đơn đến hết 03/12/2026 · nạp lúc 08:42</span></div>
      <div class="ct">${body}</div>
    </section>
  </div>`;
}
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
function tablet(inner, store) {
  return `<div class="devcol"><span class="devlabel">Máy tính bảng tại quầy · trang nhân viên quầy (web)</span>
  <div class="tablet"><div class="scr"><div class="pos-h"><b>VNG 360 · Quầy</b><span>${store || 'Kite Coffee · Nguyễn Trãi'}</span><span class="sp"></span><span>Thu ngân: Lan · 09:41</span></div><div class="pos-b">${inner}</div></div></div></div>`;
}

/* ================= Hành trình (Membership) ================= */
const JOURNEYS = [
  { t: 'Đăng ký lần đầu', steps: [['A1'], ['A2'], ['A3'], ['A4', 'S.gift=false'], ['A5']] },
  { t: 'Đọc SĐT ở quầy, điểm tự cộng', steps: [['A6'], ['A5'], ['A7']] },
  { t: 'Dùng điểm tại quầy (hai máy)', steps: [['Q1', "S.posStep=1;S.posPick='pts'"], ['Q2', 'S.posStep=2']] },
  { t: 'Ưu đãi và ưu đãi chéo', steps: [['A9'], ['A10'], ['Q1', "S.posStep=1;S.posPick='v1'"]] },
  { t: 'Thiếu điểm, gửi ảnh hoá đơn', steps: [['A7'], ['A8', 'S.a8=false']] },
  { t: 'Khách bấm Đồng ý dùng điểm', steps: [['A11', 'S.a11=0']] },
  { t: 'Thương hiệu VNGroup', steps: [['A12']] }
];
function syncJourney(code) {
  const j = JOURNEYS[S.jr || 0];
  if (j && j.steps.some(x => x[0] === code)) return;
  const k = JOURNEYS.findIndex(x => x.steps.some(y => y[0] === code));
  if (k >= 0) S.jr = k;
}
function jstep(i) { const st = JOURNEYS[S.jr].steps[i]; if (st[1]) new Function(st[1])(); S.jstep = i; go(st[0]); }
function jpick(k) { S.jr = +k; jstep(0); }

/* ================= Thanh trên cùng ================= */
function barWeb(s) {
  const tabs = ['index', 'crm', 'remkt', 'mem'].map(k => `<a class="${k === P ? 'on' : ''}" href="${FILES[k]}">${k === 'mem' ? 'Membership · app' : PNAME[k]}</a>`).join('');
  const cur = P === 'index' ? '' : `<b>${s.code}</b><span class="pv-name">${s.name}</span>${(s.f || []).map(f => fchip(f)).join('')}`;
  return `${P === 'index' ? '' : '<button class="pv-btn" onclick="toggleDrawer()">☰ Danh sách màn</button>'}
    <div class="pv-brand">VNG 360 <span class="pv-mvp">MVP</span></div>
    <div class="pv-seg">${tabs}</div>
    <div class="pv-cur">${cur}</div>
    ${P === 'index' ? '' : `<button class="pv-btn" onclick="step(-1)" title="Màn trước">‹</button><button class="pv-btn" onclick="step(1)" title="Màn sau">›</button><button class="pv-btn${S.notes ? ' on' : ''}" onclick="toggleNotes()">Ghi chú</button>`}`;
}
function barMem(s) {
  const mode = s.code === 'Q2' ? 'duo' : s.sys === 'pos' ? 'nv' : 'kh';
  const j = JOURNEYS[S.jr || 0];
  const si = j.steps.findIndex(x => x[0] === s.code);
  return `<button class="pv-btn" onclick="toggleDrawer()">☰ Danh sách màn</button>
    <span class="lb-title">Membership <span class="pv-mvp">MVP</span><small>App khách hàng và máy quầy · Ver 1 tối thiểu</small></span>
    <span class="lb-seg"><button class="${mode === 'kh' ? 'on' : ''}" onclick="go('A5')">App KH</button><button class="${mode === 'nv' ? 'on' : ''}" onclick="S.posStep=1;go('Q1')" title="Trang nhân viên quầy trên máy tính bảng">Máy quầy</button><button class="${mode === 'duo' ? 'on' : ''}" onclick="S.posStep=2;go('Q2')">Hai máy</button></span>
    <span class="sp"></span>
    <span class="lb-links"><a href="${FILES.index}">Bản đồ tính năng</a><a href="${FILES.crm}">CRM Hub</a><a href="${FILES.remkt}">Re-MKT</a></span>
    <button class="pv-btn${S.notes ? ' on' : ''}" onclick="toggleNotes()">Ghi chú</button>
    <nav class="jb"><select class="jb-sel" onchange="jpick(this.value)">${JOURNEYS.map((x, k) => `<option value="${k}" ${k === (S.jr || 0) ? 'selected' : ''}>Hành trình ${k + 1}: ${x.t}</option>`).join('')}</select>
      ${j.steps.map((x, i) => `${i ? '<span class="jb-arrow">→</span>' : ''}<button class="jb-step${i === si ? ' on' : ''}" onclick="jstep(${i})"><i>${i + 1}</i>${findScr(x[0]).name}</button>`).join('')}</nav>`;
}

/* ================= Hiển thị ================= */
function render() {
  const s = findScr(S.cur);
  const st = $('#stage');
  const same = S._last === S.cur, oldCt = $('.ct'), keep = same && oldCt ? oldCt.scrollTop : 0, keepSt = same ? st.scrollTop : 0;
  S._last = S.cur;
  let html = s.render();
  if (s.sys === 'web') html = webShell(s, html);
  st.innerHTML = html;
  st.scrollTop = keepSt; const ct = $('.ct'); if (ct) ct.scrollTop = keep;
  if (s.after) s.after();
  $('#pv-bar').innerHTML = P === 'mem' ? barMem(s) : barWeb(s);
  const h = document.body.classList.contains('mobile') ? 0 : $('#pv-bar').offsetHeight;
  $('#pv-main').style.top = h + 'px'; $('#pv-drawer').style.top = h + 'px';
  fit();
  renderDrawer(); renderNotes(s);
}
function go(code) {
  if (!findScr(code)) return;
  if (prodOf(code) !== P) { location.href = FILES[prodOf(code)] + '#' + code; return; }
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
  const item = s => `<div class="pv-item${s.code === S.cur ? ' cur' : ''}" onclick="go('${s.code}');toggleDrawer()"><span class="pv-code">${s.code}</span><div class="pv-t">${s.name}<div class="pv-fs">${(s.f || []).map(f => fchip(f)).join('')}</div></div></div>`;
  let h = '';
  if (P === 'mem') h += JOURNEYS.map((j, k) => `<h3>Hành trình ${k + 1} · ${j.t}</h3>` + j.steps.map((x, i) => `<div class="pv-item${x[0] === S.cur && k === S.jr ? ' cur' : ''}" onclick="S.jr=${k};jstep(${i});toggleDrawer()"><span class="pv-code">${i + 1}</span><div class="pv-t">${x[0]} · ${findScr(x[0]).name}</div></div>`).join('')).join('');
  else h += GROUPS[P].map(g => `<h3>${g}</h3>` + local().filter(s => s.grp === g).map(item).join('')).join('');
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

/* ================= TRANG TỔNG: BẢN ĐỒ TÍNH NĂNG ================= */
const FMAP = [
  { g: 'CRM Hub', rows: [
    ['F1', 'Nạp file Excel danh sách khách của Kite và Tiktak. Kiểm tra từng dòng, chuẩn hoá SĐT, trùng SĐT thì tự gộp.', ['C2', 'C3'], ''],
    ['F2', 'Quản lý đơn vị nạp file hoá đơn của từng cửa hàng mỗi ngày trước 9:00. Có bảng theo dõi cửa hàng nào chưa nạp.', ['C4', 'C5'], 'Chưa nối thẳng iPOS nên nạp file.'],
    ['F3', 'Danh sách khách gộp hai đơn vị và hồ sơ khách: thông tin, lịch sử mua, điểm, ưu đãi đang có, trạng thái app.', ['C6', 'C7'], ''],
    ['F4', 'Bộ lọc: đơn vị, trạng thái app, lần mua gần nhất, chi tiêu, sinh nhật, đồng ý nhận ưu đãi chéo. Lưu thành tập khách để chạy campaign.', ['C6', 'R2'], ''],
    ['F5', 'Trùng SĐT thì tự gộp. Khác SĐT nhưng trùng tên + email hoặc ngày sinh thì vào hàng chờ cho người xét. Gộp nhầm thì tách lại.', ['C8', 'C7'], '<span class="boss">Ghi rõ là gộp khách trùng, không phải bộ lọc.</span>']
  ] },
  { g: 'Re-MKT', rows: [
    ['F6', 'Tạo campaign 4 bước: tập khách, ưu đãi, kênh và lịch gửi, xem lại. Quản lý đơn vị duyệt một cấp.', ['R1', 'R2', 'R3', 'R5', 'R6'], ''],
    ['F7', 'Gửi qua Zalo ZNS và thông báo trong app, theo lịch, khung giờ 8:00–21:00. Tạm dừng được khi đang chạy.', ['R4', 'R7'], '<span class="boss">Chốt kênh, không để lửng.</span>'],
    ['F8', 'Thư viện ưu đãi của từng đơn vị, dựng theo khung Điều kiện + Phần thưởng.', ['R8', 'R9'], '<span class="boss">Không chỉ có voucher giảm tiền/giảm %.</span>'],
    ['F9', 'Đơn vị này tặng ưu đãi cho khách của đơn vị kia (chỉ khách đã đồng ý). Đo khách mới mà ưu đãi chéo mang về.', ['R10', 'A10'], ''],
    ['F10', 'Mỗi campaign có phễu: gửi, nhận, mở, dùng ưu đãi, doanh thu, chi phí. Gom lại thành báo cáo theo đơn vị.', ['R7', 'R11'], '<span class="boss">Phải ra báo cáo theo mẫu, không chỉ đếm lượt.</span>']
  ] },
  { g: 'Membership', rows: [
    ['F11', 'Một app cho iOS và Android. Khách tải qua QR tại quầy.', ['A1'], ''],
    ['F12', 'Đăng ký, đăng nhập bằng SĐT + OTP qua Zalo. Hồ sơ ngắn, xong dưới 60 giây, có quà chào mừng.', ['A2', 'A3', 'A4'], ''],
    ['F13', 'Tích tự động: thu ngân nhập SĐT vào máy bán hàng như hiện nay, file hoá đơn nạp lên thì hệ thống khớp SĐT và cộng điểm.', ['C5', 'A5', 'A7'], '<span class="boss">Phải tự động, khách không phải làm gì.</span>'],
    ['F14', 'Dùng điểm, ưu đãi tại quầy: thu ngân nhập SĐT trên trang quầy, khách bấm Đồng ý trên app. Điểm dùng chéo Kite và Tiktak.', ['Q1', 'Q2', 'A11'], ''],
    ['F15', 'Trang thương hiệu của tập đoàn trên app. Quản trị sửa trên web, app cập nhật theo.', ['A12', 'M5'], '']
  ] },
  { g: 'Bổ sung theo góp ý của anh (03/12/2026)', rows: [
    ['A', 'Khung ưu đãi = Điều kiện (không điều kiện, hoá đơn từ X, mua món, theo dịp) × Phần thưởng (giảm %, giảm tiền, tặng món, tặng điểm). Mua 1 tặng 1, mua cà phê tặng bánh, quà sinh nhật đều dựng được.', ['R9', 'R8'], '<span class="boss">Đang chờ Kite, Tiktak gửi 10 hình thức để đối chiếu.</span>'],
    ['B', 'Báo cáo Re-MKT: 6 chỉ số chính, bảng theo campaign, tách theo đơn vị, xuất Excel.', ['R11'], '<span class="boss">Bộ chỉ số dùng tạm, hỏi các đơn vị sau.</span>'],
    ['C', 'Quản trị thành viên app: dashboard nhỏ (số user, hoạt động hôm nay, tỷ lệ cài app, không mở app) + danh sách + hỗ trợ khách (đổi SĐT, khoá, điều chỉnh điểm).', ['M1', 'M2', 'M3'], '<span class="boss">Trước đây gộp vào CRM nên bị mất.</span>'],
    ['D', 'Khách thiếu điểm (quên đọc SĐT, máy lỗi): chụp hoá đơn gửi trên app. Hệ thống tự khớp số hoá đơn; không khớp thì vào hàng chờ duyệt tay.', ['A8', 'M4'], '']
  ] }
];
scr({ code: 'MVP', sys: 'doc', grp: 'Tổng quan', name: 'Bản đồ tính năng MVP ↔ màn', f: [],
  notes: { why: 'Trang đầu để đối chiếu danh sách tính năng với mockup, đúng ý anh: danh sách tính năng dùng để tính tiền, mockup để nhìn ra chỗ thiếu; hai bản phải khớp nhau.',
    flow: ['Đọc bảng theo từng nhóm.', 'Bấm mã màn (C2, R9…) để mở màn đó.', 'Dùng nút ‹ › trên thanh trên cùng để đi lần lượt.'],
    po: ['Bản này dựng riêng, không sửa ba prototype đầy đủ (CRM Hub, Re-MKT, Membership). Ba bản đó giữ làm tham chiếu cho V2.'] },
  render: () => `<div class="doc">
    <h1>VNG 360 · Bản MVP</h1>
    <p class="lead">Dựng từ danh sách tính năng Ver 1 tối thiểu và các góp ý của anh trong buổi review 03/12/2026. Ba sản phẩm, mỗi sản phẩm một trang riêng như bản đầy đủ. Bấm mã màn trong bảng để mở thẳng màn đó.</p>
    <div class="sysmap">
      <a class="sysc" href="crm-hub.html"><b>CRM Hub · web</b><span>Nạp khách, nạp hoá đơn, danh sách và hồ sơ khách, lọc, gộp trùng. Nhóm Thành viên app: dashboard nhỏ, hỗ trợ khách, duyệt bổ sung điểm, thương hiệu.</span><span class="path">mvp/crm-hub.html</span><br><span class="go">Mở CRM Hub →</span></a>
      <a class="sysc" href="re-mkt.html"><b>Re-MKT · web</b><span>Campaign 4 bước, thư viện ưu đãi Điều kiện × Phần thưởng, ưu đãi chéo, báo cáo.</span><span class="path">mvp/re-mkt.html</span><br><span class="go">Mở Re-MKT →</span></a>
      <a class="sysc" href="membership.html"><b>Membership · app</b><span>App khách hàng theo từng hành trình: đăng ký, điểm, ưu đãi, thương hiệu. Máy quầy và chế độ hai máy.</span><span class="path">mvp/membership.html</span><br><span class="go">Mở app Membership →</span></a>
    </div>
    <h2>Tính năng và màn</h2>
    <table class="ftbl"><thead><tr><th>#</th><th style="width:220px">Tính năng</th><th>MVP làm gì</th><th style="width:170px">Màn</th><th style="width:220px">Ghi chú</th></tr></thead><tbody>
    ${FMAP.map(g => `<tr class="grp"><td colspan="5">${g.g}</td></tr>` + g.rows.map(([f, d, sc, n]) =>
      `<tr><td class="no">${isAdd(f) ? f : f.replace('F', '')}</td><td><b>${FEAT[f]}</b></td><td>${d}</td><td><div class="scr">${sc.map(c => `<span class="sl" onclick="go('${c}')">${c}</span>`).join('')}</div></td><td>${n}</td></tr>`).join('')).join('')}
    </tbody></table>
    <h2>Quyết định, việc chờ và phần để sau</h2>
    <div class="cols3">
      <div class="lst po"><h3>PO đề xuất, đã dựng vào bản này</h3><ul>
        <li><b>Đăng nhập chỉ bằng SĐT + OTP qua Zalo.</b> Không có Google nên App Store không bắt buộc Apple ID. Không có mật khẩu nên không cần màn đặt lại mật khẩu.</li>
        <li><b>Kênh gửi campaign: Zalo ZNS + thông báo trong app.</b> Chưa làm email. Khách cũ đều có SĐT, ít có email.</li>
        <li><b>Tích điểm tự động từ file hoá đơn</b>, khớp theo SĐT. Điểm vào app 12:00 hôm sau. Tỷ lệ giữ như bản 12/11: Kite 2%; Tiktak 3% dịch vụ lẻ, 1% gói tháng. 1 điểm = 1đ.</li>
        <li><b>Dùng điểm tại quầy:</b> khách bấm Đồng ý trên app, không cần mã PIN.</li>
        <li><b>Duyệt campaign một cấp:</b> quản lý đơn vị.</li>
        <li><b>Chưa có hạng thành viên.</b> Quà chào mừng giảm 10%, tối đa 50.000đ.</li>
        <li><b>Ưu đãi chéo</b> chỉ gửi cho khách đã đồng ý nhận ưu đãi từ thương hiệu khác; tối đa 2 ưu đãi chéo mỗi khách mỗi tháng.</li>
      </ul></div>
      <div class="lst wt"><h3>Còn chờ thông tin</h3><ul>
        <li><b>10 hình thức ưu đãi của Kite và Tiktak</b>: xếp vào khung Điều kiện + Phần thưởng ở R9. Cái nào không xếp được thì thêm loại điều kiện.</li>
        <li><b>File hoá đơn iPOS và Tiktak có cột SĐT khách không.</b> Tích điểm tự động phụ thuộc vào cột này.</li>
        <li><b>Bộ chỉ số báo cáo</b>: đang dùng bộ tạm, cần hỏi các đơn vị đang theo dõi số nào.</li>
        <li><b>Khách không dùng Zalo</b>: MVP chưa có OTP qua SMS. Cần anh xác nhận chấp nhận mất tỷ lệ này cả ở bước đăng ký.</li>
      </ul></div>
      <div class="lst v2"><h3>Để sang V2</h3><ul>
        <li>Nối API iPOS để tích điểm ngay sau khi thanh toán</li>
        <li>OTP qua SMS, gửi campaign qua email, SMS</li>
        <li>Đăng nhập Google, Apple ID</li>
        <li>Hạng thành viên, đổi quà trên app, mã PIN</li>
        <li>Duyệt cấp HO, quỹ điểm, sổ quỹ, đối soát</li>
        <li>Nhóm đối chứng, cảnh báo khách sắp rời bỏ</li>
        <li>Hoàn tác lô nạp, nhật ký thao tác chi tiết</li>
        <li>Resort, khách doanh nghiệp Tiktak</li>
      </ul></div>
    </div>
  </div>` });

/* ================= CRM HUB ================= */
scr({ code: 'C1', sys: 'web', grp: 'CRM Hub (web)', name: 'Tổng quan CRM', f: ['F3'],
  notes: { why: 'Màn vào đầu tiên của quản lý đơn vị: số khách, việc cần làm trong ngày (file chưa nạp, khách nghi trùng, yêu cầu bổ sung điểm).',
    flow: ['Bấm từng việc cần làm để đi thẳng tới màn xử lý.'] },
  render: () => crumb('CRM Hub') + head('Tổng quan', 'Khách của Kite và Tiktak gom về một nơi. Số liệu đến hết 03/12/2026.') + `
    <div class="grid g4">
      <div class="kpi info click" onclick="go('C6')"><div class="k-l">Tổng khách</div><div class="k-v">48.215</div><div class="k-s">+1.204 trong 7 ngày</div></div>
      <div class="kpi vio"><div class="k-l">Khách dùng cả Kite và Tiktak</div><div class="k-v">3.912</div><div class="k-s">8,1% tổng khách</div></div>
      <div class="kpi ok click" onclick="go('M1')"><div class="k-l">Thành viên app</div><div class="k-v">6.480</div><div class="k-s">13,4% khách đã cài app</div></div>
      <div class="kpi"><div class="k-l">Hoá đơn 03/12 khớp thành viên</div><div class="k-v">1.284</div><div class="k-s">trên 3.906 hoá đơn đã nạp</div></div>
    </div>
    <div class="grid mt16" style="grid-template-columns:1.5fr 1fr">
      <div class="card"><h3>Khách mới theo tuần</h3>
        <div class="vbars">${[620, 710, 690, 840, 910, 1020, 1204].map((v, i) => `<div class="${i === 6 ? 'cur' : ''}"><span>${fmt(v)}</span><i style="height:${v / 9}px"></i><span>T${i + 43}</span></div>`).join('')}</div></div>
      <div class="card"><h3>Việc cần làm hôm nay</h3>
        <div class="todo w"><b>2</b><div>cửa hàng chưa nạp file hoá đơn ngày 03/12<br><button class="lk" onclick="go('C4')">Xem cửa hàng thiếu file</button></div></div>
        <div class="todo w"><b>3</b><div>cặp khách nghi trùng chờ xét<br><button class="lk" onclick="go('C8')">Xét khách trùng</button></div></div>
        <div class="todo"><b>4</b><div>yêu cầu bổ sung điểm chờ duyệt<br><button class="lk" onclick="go('M4')">Duyệt yêu cầu</button></div></div>
      </div>
    </div>
    <div class="card mt16"><h3>Khách theo đơn vị</h3>
      <div class="hb"><span>Chỉ mua ở Kite</span><div class="bar"><i style="width:74%;background:#A87650"></i></div><b class="num">35.640</b></div>
      <div class="hb"><span>Chỉ dùng Tiktak</span><div class="bar"><i style="width:18%;background:#0F766E"></i></div><b class="num">8.663</b></div>
      <div class="hb"><span>Cả hai đơn vị</span><div class="bar"><i style="width:8%;background:#8128C3"></i></div><b class="num">3.912</b></div>
    </div>` });

scr({ code: 'C2', sys: 'web', grp: 'CRM Hub (web)', name: 'Nạp danh sách khách', f: ['F1'],
  notes: { why: 'Đưa danh sách khách cũ của từng đơn vị lên một lần lúc ra mắt, sau đó nạp bổ sung khi cần.',
    flow: ['Chọn đơn vị và nguồn dữ liệu.', 'Kéo file Excel vào (theo file mẫu).', 'Xem trước dòng lỗi, rồi xác nhận nạp (C3).'],
    po: ['Cột bắt buộc: Họ tên, SĐT. SĐT là khoá chính để gộp khách giữa hai đơn vị và để tích điểm.'],
    v2: ['Hoàn tác một lần nạp sai (một bên báo giá có, MVP chưa làm).'] },
  render: () => crumb(['CRM Hub', 'C1'], 'Nạp danh sách khách') + head('Nạp danh sách khách', 'Nạp file Excel danh sách khách của từng đơn vị. Trùng SĐT với khách đã có thì hệ thống tự gộp.', `<button class="btn btn-o">Tải file mẫu</button>`) + `
    <div class="steps"><div class="on"><i>1</i>Chọn file</div><div><i>2</i>Xem trước và xác nhận</div><div><i>3</i>Xong</div></div>
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start">
      <div class="card">
        <div class="grid g2"><div class="fld"><label>Đơn vị</label><select class="inp"><option>Kite Coffee</option><option>Tiktak Co-working</option></select></div>
        <div class="fld"><label>Nguồn dữ liệu</label><select class="inp"><option>iPOS CRM (khách cũ của Kite)</option><option>File Excel nội bộ</option><option>Danh sách khách Tiktak</option></select></div></div>
        <div class="dz" onclick="go('C3')"><span class="ic">${IC.up}</span><b>Kéo file vào đây hoặc bấm để chọn</b><span>.xlsx hoặc .csv, tối đa 50.000 dòng mỗi file</span></div>
      </div>
      <div class="card"><h3>Cột trong file</h3>
        <dl class="dl" style="grid-template-columns:110px 1fr"><dt>Bắt buộc</dt><dd>Họ tên, SĐT</dd><dt>Nên có</dt><dd>Email, ngày sinh, giới tính</dd><dt>Nếu có</dt><dd>Ngày mua gần nhất, tổng chi tiêu</dd></dl>
        <p class="small muted mt16 mb0">SĐT được chuẩn hoá về dạng 0xxx xxx xxx (bỏ +84, dấu cách, dấu chấm).</p></div>
    </div>
    <h3 class="mt24" style="font-size:16px;font-weight:600">Các lần nạp gần đây</h3>
    <div class="tbl"><table><thead><tr><th>Thời gian</th><th>Đơn vị</th><th>File</th><th class="num">Dòng</th><th class="num">Khách mới</th><th class="num">Gộp với khách có sẵn</th><th class="num">Lỗi</th><th>Người nạp</th></tr></thead><tbody>
      <tr><td>28/11/2026 10:14</td><td>${uTag('tt')}</td><td>khach-tiktak-2026.xlsx</td><td class="num">9.120</td><td class="num">7.904</td><td class="num">1.102</td><td class="num">114</td><td>Trần Minh Đức</td></tr>
      <tr><td>27/11/2026 16:40</td><td>${uTag('kite')}</td><td>ipos-crm-export.xlsx</td><td class="num">39.806</td><td class="num">39.311</td><td class="num">0</td><td class="num">495</td><td>Nguyễn Thu Hà</td></tr>
    </tbody></table></div>` });

scr({ code: 'C3', sys: 'web', grp: 'CRM Hub (web)', name: 'Nạp danh sách khách · xem trước', f: ['F1', 'F5'], nav: 'C2',
  notes: { why: 'Cho người nạp thấy trước file sẽ thêm bao nhiêu khách, gộp bao nhiêu, lỗi bao nhiêu, trước khi ghi vào hệ thống.',
    flow: ['Xem số dòng hợp lệ, gộp, lỗi.', 'Tải file lỗi về sửa nếu cần.', 'Bấm Xác nhận nạp: dòng hợp lệ được ghi, dòng lỗi bỏ qua.'],
    po: ['Dòng lỗi không chặn cả file: nạp phần hợp lệ, phần lỗi tải về sửa rồi nạp lại.'] },
  render: () => crumb(['CRM Hub', 'C1'], ['Nạp danh sách khách', 'C2'], 'Xem trước') + head('Xem trước: khach-kite-bo-sung-12-2026.xlsx', 'Kite Coffee · nguồn File Excel nội bộ · 12.480 dòng') + `
    <div class="steps"><div class="done"><i>✓</i>Chọn file</div><div class="on"><i>2</i>Xem trước và xác nhận</div><div><i>3</i>Xong</div></div>
    <div class="grid g4">
      <div class="kpi ok"><div class="k-l">Khách mới</div><div class="k-v">10.315</div><div class="k-s">SĐT chưa có trong hệ thống</div></div>
      <div class="kpi vio"><div class="k-l">Gộp với khách có sẵn</div><div class="k-v">1.587</div><div class="k-s">trùng SĐT, gồm 402 khách Tiktak</div></div>
      <div class="kpi warn"><div class="k-l">Nghi trùng, chờ xét</div><div class="k-v">3</div><div class="k-s">khác SĐT, trùng tên + email</div></div>
      <div class="kpi bad"><div class="k-l">Dòng lỗi, bỏ qua</div><div class="k-v">575</div><div class="k-s">SĐT sai 409 · thiếu SĐT 166</div></div>
    </div>
    <div class="row mt24" style="margin-bottom:10px"><h3 style="margin:0;font-size:16px;font-weight:600">Dòng lỗi (575)</h3><span class="sp"></span><button class="btn btn-o btn-sm">Tải file lỗi</button></div>
    <div class="tbl"><table><thead><tr><th>Dòng</th><th>Họ tên</th><th>SĐT trong file</th><th>Lỗi</th></tr></thead><tbody>
      <tr><td>14</td><td>Nguyễn Văn Hùng</td><td>091234567</td><td><span class="tag r">SĐT thiếu số (9 số)</span></td></tr>
      <tr><td>88</td><td>Lý Thu Hằng</td><td>—</td><td><span class="tag r">Thiếu SĐT</span></td></tr>
      <tr><td>203</td><td>Trịnh Bảo Ngọc</td><td>+84 24 3999 1234</td><td><span class="tag r">Số máy bàn</span></td></tr>
      <tr><td>1.176</td><td>Mai Anh Tuấn</td><td>0123 456 789</td><td><span class="tag r">Đầu số cũ, chưa chuyển 10 số</span></td></tr>
    </tbody></table></div>
    <div class="row mt24"><button class="btn btn-g" onclick="go('C2')">Chọn file khác</button><span class="sp"></span><button class="btn btn-p" onclick="toast('Đã nạp 11.902 khách. 3 cặp nghi trùng đưa vào hàng chờ.');go('C6')">Xác nhận nạp 11.902 dòng</button></div>` });

const STORES = [['Kite · Nguyễn Trãi', 'kite', 'ooooooo'], ['Kite · Cửa hàng 02', 'kite', 'oooolom'], ['Kite · Cửa hàng 03', 'kite', 'oooooom'], ['Tiktak · Cơ sở 1', 'tt', 'ooooooo'], ['Tiktak · Cơ sở 2', 'tt', 'oolnooo']];
scr({ code: 'C4', sys: 'web', grp: 'CRM Hub (web)', name: 'Nạp hoá đơn hằng ngày', f: ['F2', 'F13'],
  notes: { why: 'Dữ liệu bán hàng là nguồn để tích điểm, đo kết quả campaign và làm hồ sơ khách. V1 chưa nối thẳng iPOS nên các đơn vị nạp file mỗi ngày.',
    flow: ['Xem bảng 7 ngày: ô đỏ là cửa hàng chưa nạp.', 'Kéo file hoá đơn vào. Hệ thống tự nhận cửa hàng và ngày từ file.', 'Xem kết quả khớp thành viên và điểm được cộng (C5).'],
    boss: ['"Nạp dữ liệu kinh doanh hằng ngày cũng cần phải có, vì mình không nối được thẳng về iPOS."'],
    po: ['Hạn nạp: trước 9:00 sáng hôm sau. 9:30 hệ thống nhắc quản lý đơn vị nếu còn cửa hàng thiếu file.', 'Một mẫu file chung cho Kite (xuất từ iPOS) và Tiktak.'],
    wait: ['Cần xác nhận file xuất từ iPOS và từ hệ thống Tiktak <b>có cột SĐT khách</b>. Không có cột này thì không tích điểm tự động được.'],
    v2: ['Nối API iPOS để điểm vào ngay sau khi thanh toán.'] },
  render: () => crumb(['CRM Hub', 'C1'], 'Nạp hoá đơn hằng ngày') + head('Nạp hoá đơn hằng ngày', 'Mỗi cửa hàng nạp file hoá đơn của ngày hôm trước, trước 9:00. Hoá đơn có SĐT thành viên sẽ được cộng điểm tự động.', `<button class="btn btn-o">Tải file mẫu</button>`) + `
    <div class="al w"><b>2 cửa hàng chưa nạp file ngày 03/12</b>Kite · Cửa hàng 02 và Kite · Cửa hàng 03. Khách mua ở hai cửa hàng này chưa được cộng điểm.</div>
    <div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start">
      <div class="card"><h3>7 ngày gần nhất</h3>
        <table class="cal"><thead><tr><th>Cửa hàng</th>${['27/11', '28/11', '29/11', '30/11', '01/12', '02/12', '03/12'].map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>
        ${STORES.map(([n, u, st]) => `<tr><td>${n}</td>${st.split('').map(c => `<td><span class="cell ${c === 'o' ? 'ok' : c === 'l' ? 'late' : c === 'n' ? 'na' : 'miss'}">${c === 'o' ? '✓' : c === 'l' ? 'trễ' : c === 'n' ? 'nghỉ' : '✕'}</span></td>`).join('')}</tr>`).join('')}
        </tbody></table>
        <p class="small muted mb0 mt16"><span class="cell ok">✓</span> đã nạp đúng hạn &nbsp; <span class="cell late">trễ</span> nạp sau 9:00 &nbsp; <span class="cell miss">✕</span> chưa nạp &nbsp; <span class="cell na">nghỉ</span> cửa hàng báo nghỉ</p>
      </div>
      <div class="card"><h3>Nạp file</h3>
        <div class="dz" onclick="go('C5')"><span class="ic">${IC.up}</span><b>Kéo file hoá đơn vào đây</b><span>Một hoặc nhiều file .xlsx. Cửa hàng và ngày lấy từ file.</span></div>
        <p class="small muted mt16 mb0">Cột cần có: số hoá đơn, giờ, cửa hàng, SĐT khách, tổng tiền, phần trả bằng tiền, mã ưu đãi đã dùng (nếu có).</p>
      </div>
    </div>` });

scr({ code: 'C5', sys: 'web', grp: 'CRM Hub (web)', name: 'Kết quả nạp hoá đơn · cộng điểm tự động', f: ['F2', 'F13', 'F10'], nav: 'C4',
  notes: { why: 'Đây là chỗ tích điểm tự động xảy ra. Thu ngân không phải làm thêm gì ngoài nhập SĐT khách vào máy bán hàng như hiện nay.',
    flow: ['Hệ thống đọc file, khớp SĐT trên hoá đơn với thành viên app.', 'Thành viên được cộng điểm, điểm dùng được từ 12:00 hôm sau; app báo cho khách.', 'Hoá đơn có SĐT nhưng chưa là thành viên: ghi vào lịch sử mua của khách trong CRM.', 'Hoá đơn có mã ưu đãi: ghi nhận cho báo cáo campaign.'],
    boss: ['"Tích điểm là em không làm gì cả, đến mua cà phê, đọc số điện thoại, tối về thấy được cộng điểm."'],
    po: ['Vì nạp file nên điểm về chậm một ngày (12:00 hôm sau), không phải "tối về thấy ngay". Muốn có ngay phải nối API iPOS (V2).', 'Hoá đơn không có SĐT: khách tự gửi ảnh hoá đơn trong 7 ngày (A8, M4).'] },
  render: () => crumb(['CRM Hub', 'C1'], ['Nạp hoá đơn hằng ngày', 'C4'], 'Kết quả') + head('Đã nạp: hoa-don-kite-nguyen-trai-03-12.xlsx', 'Kite · Nguyễn Trãi · ngày bán 03/12/2026 · nạp lúc 08:42 bởi Nguyễn Thu Hà') + `
    <div class="grid g4">
      <div class="kpi"><div class="k-l">Hoá đơn</div><div class="k-v">642</div><div class="k-s">Tổng 52.180.000đ</div></div>
      <div class="kpi ok"><div class="k-l">Khớp thành viên, đã cộng điểm</div><div class="k-v">301</div><div class="k-s">+38.420 điểm · dùng được từ 12:00 04/12</div></div>
      <div class="kpi info"><div class="k-l">Có SĐT, chưa là thành viên</div><div class="k-v">117</div><div class="k-s">ghi vào lịch sử mua trong CRM</div></div>
      <div class="kpi warn"><div class="k-l">Không có SĐT</div><div class="k-v">224</div><div class="k-s">không tích được điểm</div></div>
    </div>
    <div class="al i mt16"><b>Thu ngân không cần màn tích điểm riêng</b>Chỉ cần nhập SĐT khách vào máy bán hàng khi thanh toán. Tỷ lệ 224/642 hoá đơn không có SĐT là chỉ số cửa hàng cần kèm thu ngân.</div>
    <div class="row" style="margin:6px 0 10px"><h3 style="margin:0;font-size:16px;font-weight:600">Hoá đơn trong file</h3><span class="sp"></span><span class="small muted">37 hoá đơn có dùng ưu đãi · ghi nhận cho báo cáo campaign</span></div>
    <div class="tbl"><table><thead><tr><th>Số hoá đơn</th><th>Giờ</th><th>SĐT</th><th>Khách</th><th class="num">Tổng tiền</th><th class="num">Trả bằng tiền</th><th>Ưu đãi</th><th class="num">Điểm cộng</th></tr></thead><tbody>
      <tr><td>KNT-031224-0412</td><td>08:15</td><td>0912 345 678</td><td>Phạm Thu Trang</td><td class="num">95.000đ</td><td class="num">85.000đ</td><td><span class="tag v">Mua 1 tặng 1</span></td><td class="num"><b>+1.700</b></td></tr>
      <tr><td>KNT-031224-0418</td><td>08:31</td><td>0868 230 441</td><td>Hoàng Gia Huy</td><td class="num">59.000đ</td><td class="num">59.000đ</td><td>—</td><td class="num"><b>+1.180</b></td></tr>
      <tr><td>KNT-031224-0433</td><td>09:02</td><td>0976 450 318</td><td>Võ Thanh Tùng</td><td class="num">45.000đ</td><td class="num">45.000đ</td><td>—</td><td class="num"><span class="tag">Chưa là thành viên</span></td></tr>
      <tr><td>KNT-031224-0440</td><td>09:10</td><td>—</td><td class="muted">Không có SĐT</td><td class="num">120.000đ</td><td class="num">120.000đ</td><td>—</td><td class="num"><span class="tag o">Không tích được</span></td></tr>
      <tr><td>KNT-031224-0457</td><td>09:48</td><td>0977 118 640</td><td>Đỗ Khánh Linh</td><td class="num">78.000đ</td><td class="num">48.000đ</td><td><span class="tag b">Dùng 30.000 điểm</span></td><td class="num"><b>+960</b></td></tr>
    </tbody></table></div>
    <p class="small muted mt8">Điểm tính trên phần trả bằng tiền, trước VAT. Kite 2%; Tiktak 3% dịch vụ lẻ, 1% gói tháng. 1 điểm = 1đ.</p>` });

function filtCus() {
  const f = S.filt;
  return CUS.filter(c => (f.unit === 'all' || (f.unit === 'both' ? c.u.length === 2 : c.u.includes(f.unit)))
    && (f.app === 'any' || c.app === f.app) && (!f.spend || c.sp >= 2000000) && (!f.bday || /\/12$/.test(c.bd)));
}
function filtTotal() {
  const f = S.filt; let t = 48215;
  t *= { all: 1, kite: .82, tt: .26, both: .081 }[f.unit];
  t *= { any: 1, act: .134, none: .78, idle: .086 }[f.app];
  t *= { '30': .34, '60': .52, '90': .66, 'old': .34, 'any': 1 }[f.last];
  if (f.spend) t *= .29; if (f.bday) t *= .083;
  return Math.max(0, Math.round(t));
}
function setF(k, v) { S.filt[k] = S.filt[k] === v && typeof v === 'boolean' ? !v : v; render(); }
const chipf = (k, v, l) => `<span class="chipf${S.filt[k] === v ? ' on' : ''}" onclick="setF('${k}',${typeof v === 'string' ? `'${v}'` : v})">${l}</span>`;
scr({ code: 'C6', sys: 'web', grp: 'CRM Hub (web)', name: 'Danh sách khách + bộ lọc', f: ['F3', 'F4'],
  notes: { why: 'Một danh sách khách cho cả Kite và Tiktak. Bộ lọc dùng để xem nhanh và để tạo tập khách cho campaign.',
    flow: ['Bấm các lựa chọn lọc, số khách khớp cập nhật ngay.', 'Bấm "Lưu thành tập khách" để dùng ở bước 1 tạo campaign (R2).', 'Bấm một dòng để mở hồ sơ khách (C7).'],
    po: ['Bộ lọc MVP gồm 6 điều kiện: đơn vị, trạng thái app, lần mua gần nhất, tổng chi tiêu, sinh nhật trong tháng, đồng ý nhận ưu đãi chéo. Đủ cho các campaign Kite và Tiktak đang chạy.'],
    v2: ['Lọc theo món đã mua, theo cửa hàng, theo nhãn tự gắn.'] },
  render: () => { const list = filtCus(); const tot = filtTotal(); return crumb(['CRM Hub', 'C1'], 'Khách hàng') + head('Khách hàng', 'Khách của Kite và Tiktak, đã gộp trùng theo SĐT.', `<button class="btn btn-o">Xuất Excel</button>`) + `
    <div class="card" style="margin-bottom:16px">
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><span class="small muted" style="width:120px">Đơn vị</span>${chipf('unit', 'all', 'Tất cả')}${chipf('unit', 'kite', 'Kite')}${chipf('unit', 'tt', 'Tiktak')}${chipf('unit', 'both', 'Dùng cả hai')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><span class="small muted" style="width:120px">App thành viên</span>${chipf('app', 'any', 'Tất cả')}${chipf('app', 'act', 'Đang dùng app')}${chipf('app', 'none', 'Chưa cài app')}${chipf('app', 'idle', 'Không mở app 60 ngày')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><span class="small muted" style="width:120px">Mua gần nhất</span>${chipf('last', 'any', 'Bất kỳ')}${chipf('last', '30', 'Trong 30 ngày')}${chipf('last', '60', 'Trong 60 ngày')}${chipf('last', '90', 'Trong 90 ngày')}${chipf('last', 'old', 'Quá 90 ngày chưa quay lại')}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px"><span class="small muted" style="width:120px">Khác</span><span class="chipf${S.filt.spend ? ' on' : ''}" onclick="setF('spend',${S.filt.spend})">Tổng chi tiêu từ 2.000.000đ</span><span class="chipf${S.filt.bday ? ' on' : ''}" onclick="setF('bday',${S.filt.bday})">Sinh nhật trong tháng 12</span><span class="chipf">Đồng ý nhận ưu đãi chéo</span></div>
    </div>
    <div class="row" style="margin-bottom:12px"><div class="srch" style="width:300px">${IC.search}<input class="inp" placeholder="Tìm theo tên, SĐT, mã khách"></div><span class="sp"></span><span><b>${fmt(tot)}</b> khách khớp</span><button class="btn btn-p" onclick="toast('Đã lưu tập khách “Khách Kite chưa quay lại 60 ngày” (${fmt(tot)} khách). Dùng được khi tạo campaign.')">Lưu thành tập khách</button></div>
    <div class="tbl"><table><thead><tr><th>Mã khách</th><th>Họ tên</th><th>SĐT</th><th>Đơn vị</th><th>App</th><th>Mua gần nhất</th><th class="num">Tổng chi tiêu</th><th class="num">Điểm</th></tr></thead><tbody>
    ${list.length ? list.map(c => `<tr class="click" onclick="go('C7')"><td>${c.id}</td><td><b style="font-weight:500">${c.n}</b></td><td>${c.p}</td><td>${c.u.map(uTag).join(' ')}</td><td>${appTag(c.app)}</td><td>${c.last}</td><td class="num">${money(c.sp)}</td><td class="num">${c.pts ? fmt(c.pts) : '—'}</td></tr>`).join('') : `<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">Không có khách mẫu khớp bộ lọc này.</td></tr>`}
    </tbody></table></div><p class="small muted mt8">Bảng hiện 10 khách mẫu. Số khách khớp là minh hoạ.</p>`; } });

scr({ code: 'C7', sys: 'web', grp: 'CRM Hub (web)', name: 'Hồ sơ khách', f: ['F3', 'F5'], nav: 'C6',
  notes: { why: 'Nhìn một khách trên cả hai đơn vị: mua gì, ở đâu, còn bao nhiêu điểm, đang có ưu đãi nào, có dùng app không.',
    flow: ['Xem lịch sử mua gộp Kite và Tiktak.', 'Nếu hồ sơ bị gộp nhầm: bấm "Tách hồ sơ", chọn phần dữ liệu thuộc người kia.'],
    po: ['Tách hồ sơ: chọn nguồn (Kite hoặc Tiktak) cần tách ra; lịch sử mua và điểm của nguồn đó đi theo.'] },
  render: () => crumb(['CRM Hub', 'C1'], ['Khách hàng', 'C6'], 'Phạm Thu Trang') + `
    <div class="pf-head"><span class="pf-av">PT</span><div style="flex:1"><h1>Phạm Thu Trang</h1><div class="pf-tags">${uTag('kite')} ${uTag('tt')} <span class="tag g">Đang dùng app</span><span class="tag v">Đồng ý nhận ưu đãi chéo</span><span class="muted small">KH-000101</span></div></div><button class="btn btn-o" onclick="S.split=true;render()">Tách hồ sơ</button></div>
    <div class="mini" style="margin-bottom:16px"><div><span>Tổng chi tiêu</span><b>4.860.000đ</b></div><div><span>Số lần mua</span><b>58</b></div><div><span>Điểm dùng được</span><b>86.400</b></div><div><span>Ưu đãi đang có</span><b>2</b></div></div>
    <div class="pf-cols">
      <div class="card"><h3>Lịch sử mua</h3><div class="tbl"><table><thead><tr><th>Ngày</th><th>Đơn vị</th><th>Cửa hàng</th><th class="num">Tiền</th><th>Ưu đãi</th><th class="num">Điểm</th></tr></thead><tbody>
        <tr><td>03/12 08:15</td><td>${uTag('kite')}</td><td>Nguyễn Trãi</td><td class="num">95.000đ</td><td><span class="tag v">Mua 1 tặng 1</span></td><td class="num">+1.700</td></tr>
        <tr><td>01/12 13:30</td><td>${uTag('tt')}</td><td>Cơ sở 1</td><td class="num">1.200.000đ</td><td>—</td><td class="num">+12.000</td></tr>
        <tr><td>28/11 09:05</td><td>${uTag('kite')}</td><td>Nguyễn Trãi</td><td class="num">64.000đ</td><td><span class="tag b">Dùng 20.000 điểm</span></td><td class="num">+880</td></tr>
        <tr><td>24/11 14:12</td><td>${uTag('tt')}</td><td>Cơ sở 1</td><td class="num">180.000đ</td><td><span class="tag v">Day Pass giảm 50.000đ</span></td><td class="num">+3.900</td></tr>
      </tbody></table></div></div>
      <div>
        <div class="card"><h3>Thông tin</h3><dl class="dl" style="grid-template-columns:110px 1fr"><dt>SĐT</dt><dd>0912 345 678</dd><dt>Email</dt><dd>trang.pt@gmail.com</dd><dt>Ngày sinh</dt><dd>14/12/1995</dd><dt>App</dt><dd>Cài 12/11/2026 · mở gần nhất hôm nay</dd></dl></div>
        <div class="card"><h3>Hồ sơ gộp từ 2 nguồn</h3>
          <div class="todo s"><b>K</b><div>iPOS CRM Kite · nạp 27/11/2026<br><span class="small muted">SĐT 0912 345 678</span></div></div>
          <div class="todo s"><b>T</b><div>Danh sách khách Tiktak · nạp 28/11/2026<br><span class="small muted">Tự gộp vì trùng SĐT</span></div></div></div>
        <div class="card"><h3>Ưu đãi đang có</h3><div class="vt"><div class="stub tt">Tiktak</div><div class="body"><b>Day Pass miễn phí lần đầu</b><span>Ưu đãi chéo · hết hạn 17/12</span></div></div>
          <div class="vt mt8"><div class="stub kite">Kite</div><div class="body"><b>Tặng 1 đồ uống size L dịp sinh nhật</b><span>Từ 07/12 đến 21/12</span></div></div></div>
      </div>
    </div>
    ${S.split ? `<div class="ov"><div class="dlg"><h2>Tách hồ sơ Phạm Thu Trang</h2><p class="muted" style="margin-top:-6px">Chọn nguồn thuộc về người khác. Lịch sử mua và điểm của nguồn đó chuyển sang hồ sơ mới.</p>
      <div class="pick"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">iPOS CRM Kite</b><div class="small muted">37 hoá đơn · 52.300 điểm</div></div></div>
      <div class="pick on"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">Danh sách khách Tiktak</b><div class="small muted">21 hoá đơn · 34.100 điểm</div></div></div>
      <div class="fld mt16"><label>Lý do</label><input class="inp" value="Hai người khác nhau dùng chung SĐT cũ"></div>
      <div class="ft"><button class="btn btn-g" onclick="S.split=false;render()">Huỷ</button><button class="btn btn-p" onclick="S.split=false;render();toast('Đã tách thành 2 hồ sơ. Ghi lại trong lịch sử gộp/tách.')">Tách hồ sơ</button></div></div></div>` : ''}` });

const DUPS = [
  { a: ['Lê Hoàng Yến', '0935 667 120', 'yen.lh@gmail.com', '27/12/1994', 'Kite'], b: ['Lê Hoàng Yến', '0918 220 466', 'yen.lh@gmail.com', '27/12/1994', 'Tiktak'], why: 'Trùng tên, email, ngày sinh. Khác SĐT.' },
  { a: ['Nguyễn Minh Anh', '0903 112 908', '—', '02/05/1998', 'Kite'], b: ['Nguyễn Minh Anh', '0903 112 980', 'minhanh98@outlook.com', '02/05/1998', 'Tiktak'], why: 'Trùng tên, ngày sinh. SĐT lệch 2 số cuối, có thể nhập sai.' },
  { a: ['Trần Bảo', '0988 201 774', 'bao.tq@vng.vn', '—', 'Tiktak'], b: ['Trần Quốc Bảo', '0977 554 120', 'bao.tq@vng.vn', '19/08/1990', 'Kite'], why: 'Trùng email. Tên gần giống.' }
];
scr({ code: 'C8', sys: 'web', grp: 'CRM Hub (web)', name: 'Khách trùng · hàng chờ xét', f: ['F5'],
  notes: { why: 'Khách dùng cả Kite và Tiktak phải là một hồ sơ, nếu không sẽ đo sai ưu đãi chéo và cộng điểm vào hai nơi.',
    flow: ['Trùng SĐT: hệ thống tự gộp, không cần xét.', 'Khác SĐT nhưng trùng tên + email hoặc ngày sinh: vào hàng chờ này.', 'Người xét so từng dòng, bấm Gộp (chọn SĐT chính) hoặc Không phải một người.'],
    boss: ['"Lọc trùng" phải mô tả rõ ra, không người ta tưởng là filter.'] },
  render: () => { const d = DUPS[S.dupIdx]; return crumb(['CRM Hub', 'C1'], 'Khách trùng') + head('Khách trùng', 'Trùng SĐT thì đã tự gộp. Các cặp dưới đây khác SĐT nhưng có dấu hiệu là một người.') + `
    <div class="tabs"><button class="on">Chờ xét (${DUPS.length - S.dupIdx})</button><button>Đã tự gộp (1.587)</button><button>Đã tách (2)</button></div>
    ${d ? `<div class="al w"><b>Cặp ${S.dupIdx + 1}/${DUPS.length}</b>${d.why}</div>
    <div class="cmp"><div></div><div>Hồ sơ ở ${d.a[4]}</div><div>Hồ sơ ở ${d.b[4]}</div>
      ${['Họ tên', 'SĐT', 'Email', 'Ngày sinh'].map((k, i) => `<div class="k">${k}</div><div class="${d.a[i] === d.b[i] && d.a[i] !== '—' ? 'm' : ''}">${d.a[i]}</div><div class="${d.a[i] === d.b[i] && d.a[i] !== '—' ? 'm' : ''}">${d.b[i]}</div>`).join('')}
    </div>
    <div class="card mt16"><div class="fld mb0"><label>Nếu gộp, dùng SĐT chính</label><select class="inp" style="max-width:320px"><option>${d.a[1]} (${d.a[4]})</option><option>${d.b[1]} (${d.b[4]})</option></select><div class="hp">SĐT còn lại lưu thành SĐT phụ để vẫn khớp được hoá đơn cũ.</div></div></div>
    <div class="row mt16"><button class="btn btn-o" onclick="S.dupIdx++;render();toast('Đã đánh dấu là hai người khác nhau.','i')">Không phải một người</button><span class="sp"></span><button class="btn btn-p" onclick="S.dupIdx++;render();toast('Đã gộp thành một hồ sơ. Tách lại được trong hồ sơ khách.')">Gộp hai hồ sơ</button></div>`
    : `<div class="card" style="text-align:center;padding:46px"><b style="font-size:16px">Đã xét hết</b><p class="muted">Không còn cặp nghi trùng nào. <button class="lk" onclick="S.dupIdx=0;render()">Xem lại từ đầu</button></p></div>`}`; } });

/* ================= RE-MKT ================= */
const MKT = ['LP', 'Lê Phương', 'Marketing · Kite Coffee'];
const CAMPS = [
  { n: 'Kéo khách Kite quay lại tháng 12', u: 'kite', seg: 'Khách Kite chưa quay lại 60 ngày', of: 'Mua 1 tặng 1 Cà phê muối', st: 'run', d: '28/11 – 07/12', sent: 7362, used: 612, go: 'R7' },
  { n: 'Khách Tiktak ghé thử Kite', u: 'kite', cross: 1, seg: 'Khách Tiktak chưa từng mua Kite', of: 'Tặng 1 Bạc xỉu lần đầu ghé Kite', st: 'run', d: '01/12 – 31/12', sent: 2960, used: 148, go: 'R10' },
  { n: 'Sinh nhật tháng 12', u: 'kite', seg: 'Khách Kite sinh nhật tháng 12', of: 'Tặng 1 đồ uống size L dịp sinh nhật', st: 'wait', d: '07/12 – 31/12', sent: 3102, used: 0, go: 'R6' },
  { n: 'Day Pass cuối năm', u: 'tt', seg: 'Khách Tiktak dùng Day Pass 90 ngày', of: 'Giảm 50.000đ Day Pass', st: 'draft', d: 'Chưa lên lịch', sent: 0, used: 0, go: 'R2' },
  { n: 'Chào tháng 11', u: 'kite', seg: 'Khách Kite mua trong 30 ngày', of: 'Giảm 20% hoá đơn từ 100.000đ', st: 'done', d: '01/11 – 15/11', sent: 9840, used: 1027, go: 'R11' }
];
const stTag = s => ({ run: '<span class="tag g">Đang chạy</span>', wait: '<span class="tag o">Chờ duyệt</span>', draft: '<span class="tag">Bản nháp</span>', done: '<span class="tag b">Đã kết thúc</span>' })[s];
scr({ code: 'R1', sys: 'web', grp: 'Re-MKT (web)', name: 'Danh sách campaign', f: ['F6', 'F7'],
  notes: { why: 'Nơi marketing của đơn vị tạo và theo dõi campaign; quản lý đơn vị duyệt.',
    flow: ['Bấm "Tạo campaign" để vào 4 bước (R2–R5).', 'Campaign chờ duyệt mở ra màn duyệt (R6).', 'Campaign đang chạy mở ra kết quả (R7).'] },
  render: () => crumb('Re-MKT') + head('Campaign', 'Gửi ưu đãi cho một tập khách qua Zalo và thông báo trong app.', `<button class="btn btn-p" onclick="go('R2')">${IC.plus} Tạo campaign</button>`) + `
    <div class="tabs"><button class="on">Tất cả (5)</button><button>Đang chạy (2)</button><button>Chờ duyệt (1)</button><button>Bản nháp (1)</button><button>Đã kết thúc (1)</button></div>
    <div class="tbl"><table><thead><tr><th>Campaign</th><th>Đơn vị</th><th>Tập khách</th><th>Ưu đãi</th><th>Thời gian</th><th>Trạng thái</th><th class="num">Đã dùng / đã gửi</th></tr></thead><tbody>
    ${CAMPS.map(c => `<tr class="click" onclick="go('${c.go}')"><td><b style="font-weight:500">${c.n}</b>${c.cross ? ' <span class="tag v">Ưu đãi chéo</span>' : ''}</td><td>${uTag(c.u)}</td><td>${c.seg}</td><td>${c.of}</td><td>${c.d}</td><td>${stTag(c.st)}</td><td class="num">${c.sent ? fmt(c.used) + ' / ' + fmt(c.sent) : '—'}</td></tr>`).join('')}
    </tbody></table></div>` });

const SEGS = { S1: ['Khách Kite chưa quay lại 60 ngày', 8214, 'Kite · mua gần nhất quá 60 ngày'], S2: ['Khách Kite sinh nhật tháng 12', 3102, 'Kite · sinh nhật trong tháng 12'], S3: ['Khách Tiktak chưa từng mua Kite', 2960, 'Tiktak · đã đồng ý nhận ưu đãi chéo'] };
const stepsBar = n => `<div class="steps">${['Tập khách', 'Ưu đãi', 'Kênh, nội dung, lịch', 'Xem lại'].map((t, i) => `<div class="${i + 1 === n ? 'on' : i + 1 < n ? 'done' : ''}"><i>${i + 1 < n ? '✓' : i + 1}</i>${t}</div>`).join('')}</div>`;
const navBtns = (b, n, nl) => `<div class="row mt24"><button class="btn btn-g" onclick="go('${b}')">Quay lại</button><span class="sp"></span><button class="btn btn-o" onclick="toast('Đã lưu bản nháp.','i')">Lưu nháp</button><button class="btn btn-p" onclick="go('${n}')">${nl || 'Tiếp tục'}</button></div>`;
scr({ code: 'R2', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 1. Tập khách', f: ['F6', 'F4'], nav: 'R1', user: MKT,
  notes: { why: 'Chọn gửi cho ai. Tập khách lấy từ bộ lọc ở CRM (C6) đã lưu.',
    flow: ['Chọn một tập khách đã lưu, hoặc bấm "Lọc tập khách mới" để sang CRM.', 'Hệ thống tự loại khách không nhận được và khách vừa nhận campaign khác.'],
    po: ['Tự loại khách đã nhận campaign trong 7 ngày gần nhất để khách không bị gửi dồn.'] },
  render: () => { const sg = SEGS[S.camp.seg]; return crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', 'Kite Coffee') + stepsBar(1) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start"><div class="card">
      <div class="fld"><label>Tên campaign</label><input class="inp" value="Sinh nhật tháng 12"></div>
      <label style="font-weight:600;display:block;margin-bottom:8px">Tập khách</label>
      ${Object.entries(SEGS).map(([k, v]) => `<div class="pick${S.camp.seg === k ? ' on' : ''}" onclick="S.camp.seg='${k}';render()"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">${v[0]}</b><div class="small muted">${v[2]}</div></div><b>${fmt(v[1])}</b></div>`).join('')}
      <button class="lk mt8" onclick="go('C6')">+ Lọc tập khách mới ở CRM</button></div>
      <div class="card"><h3>Sẽ gửi cho</h3>
        <dl class="dl" style="grid-template-columns:1fr auto"><dt>Khách trong tập</dt><dd class="num">${fmt(sg[1])}</dd><dt>Không nhận tin ưu đãi</dt><dd class="num">−${fmt(Math.round(sg[1] * .06))}</dd><dt>Vừa nhận campaign khác (7 ngày)</dt><dd class="num">−${fmt(Math.round(sg[1] * .04))}</dd><dt><b style="color:var(--ink)">Còn lại</b></dt><dd class="num"><b>${fmt(Math.round(sg[1] * .9))}</b></dd></dl>
        <p class="small muted mt16 mb0">Trong đó ${fmt(Math.round(sg[1] * .9 * .14))} khách có app, còn lại nhận qua Zalo.</p></div></div>
    ${navBtns('R1', 'R3')}`; } });

const OFFERS = {
  O1: { t: 'Mua 1 tặng 1 Cà phê muối', u: 'kite', ty: 'Mua món → Tặng món', ex: 'Hết hạn sau 14 ngày · mỗi khách 1 lần' },
  O2: { t: 'Tặng 1 đồ uống size L dịp sinh nhật', u: 'kite', ty: 'Theo dịp → Tặng món', ex: 'Trong tháng sinh nhật · mỗi khách 1 lần' },
  O3: { t: 'Hoá đơn từ 100.000đ giảm 20%, tối đa 50.000đ', u: 'kite', ty: 'Hoá đơn từ → Giảm %', ex: 'Hết hạn sau 7 ngày' },
  O4: { t: 'Mua Cà phê muối tặng Bánh croissant', u: 'kite', ty: 'Mua món → Tặng món khác', ex: 'Hết hạn sau 14 ngày' }
};
scr({ code: 'R3', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 2. Ưu đãi', f: ['F6', 'F8'], nav: 'R1', user: MKT,
  notes: { why: 'Chọn ưu đãi gắn vào campaign. Ưu đãi được dựng sẵn trong thư viện (R8, R9) để dùng lại.',
    flow: ['Chọn một ưu đãi trong thư viện của đơn vị.', 'Chưa có thì bấm "Tạo ưu đãi mới" (R9).'] },
  render: () => crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', 'Sinh nhật tháng 12 · Kite Coffee') + stepsBar(2) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start"><div class="card">
      <div class="row" style="margin-bottom:10px"><label style="font-weight:600">Ưu đãi của Kite Coffee</label><span class="sp"></span><button class="lk" onclick="go('R9')">+ Tạo ưu đãi mới</button></div>
      ${Object.entries(OFFERS).map(([k, o]) => `<div class="pick${S.camp.offer === k ? ' on' : ''}" onclick="S.camp.offer='${k}';render()"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">${o.t}</b><div class="small muted">${o.ex}</div></div><span class="typ">${o.ty}</span></div>`).join('')}</div>
      <div class="card"><h3>Khách sẽ thấy</h3><div class="vt"><div class="stub kite">Kite</div><div class="body"><b>${OFFERS[S.camp.offer].t}</b><span>${OFFERS[S.camp.offer].ex}</span></div></div>
      <p class="small muted mt16 mb0">Ưu đãi gắn với SĐT khách. Tại quầy, thu ngân nhập SĐT là thấy ưu đãi, khách không phải nhớ mã.</p></div></div>
    ${navBtns('R2', 'R4')}` });

scr({ code: 'R4', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 3. Kênh, nội dung, lịch', f: ['F7'], nav: 'R1', user: MKT,
  notes: { why: 'Chốt gửi qua đâu, nội dung gì, lúc nào.',
    flow: ['Khách có app nhận thông báo trong app (không mất phí).', 'Khách chưa có app nhận tin Zalo ZNS, kèm link tải app.', 'Chọn giờ gửi trong khung 8:00–21:00.'],
    boss: ['"Lúc thì gửi email, lúc thì gửi Zalo thì không có chọn đấy. Em phải chọn."'],
    po: ['MVP gửi qua 2 kênh: thông báo trong app và Zalo ZNS. Một khách chỉ nhận một tin cho mỗi campaign: có app thì nhận trong app, chưa có app thì nhận Zalo.', 'Chưa làm email (khách cũ đều có SĐT, ít email) và SMS (đắt hơn Zalo).'],
    wait: ['Khách không dùng Zalo và chưa cài app sẽ không nhận được tin. Theo hướng anh nói 03/12 là chấp nhận mất tỷ lệ này ở giai đoạn đầu.'],
    v2: ['Email, SMS.'] },
  render: () => crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', 'Sinh nhật tháng 12 · Kite Coffee') + stepsBar(3) + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 380px;align-items:start"><div>
      <div class="card"><h3>Kênh gửi</h3>
        <div class="pick on"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">Thông báo trong app</b><div class="small muted">Khách đã cài app · không mất phí</div></div><b>390</b></div>
        <div class="pick on"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">Zalo ZNS</b><div class="small muted">Khách chưa cài app · có phí mỗi tin · kèm link tải app</div></div><b>2.402</b></div>
        <div class="pick" style="opacity:.5;cursor:not-allowed"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">Email</b><div class="small muted">Để V2</div></div></div>
        <div class="pick" style="opacity:.5;cursor:not-allowed"><span class="ck"></span><div style="flex:1"><b style="font-weight:600">SMS</b><div class="small muted">Để V2</div></div></div>
      </div>
      <div class="card"><h3>Lịch gửi</h3><div class="grid g3"><div class="fld mb0"><label>Ngày gửi</label><input class="inp" value="07/12/2026"></div><div class="fld mb0"><label>Giờ gửi</label><input class="inp" value="10:00"></div><div class="fld mb0"><label>Ưu đãi dùng đến</label><input class="inp" value="31/12/2026"></div></div><p class="small muted mt8 mb0">Chỉ gửi trong khung 8:00–21:00.</p></div>
    </div>
    <div class="card"><h3>Nội dung tin Zalo</h3>
      <div style="background:#EEF3FB;border-radius:10px;padding:14px;font-size:13px;line-height:1.55">
        <b style="color:#0068FF">Kite Coffee</b> · tin chăm sóc khách hàng<br><br>Chúc mừng sinh nhật <b>{Tên khách}</b>! Kite tặng bạn <b>1 đồ uống size L</b>, dùng đến <b>31/12/2026</b> tại mọi cửa hàng Kite.<br><br>Khi thanh toán, chỉ cần đọc số điện thoại.<br><br><span style="display:block;text-align:center;background:#0068FF;color:#fff;border-radius:6px;padding:8px">Tải app VNG 360 để xem ưu đãi</span></div>
      <p class="small muted mt8 mb0">Tin Zalo theo mẫu đã đăng ký với Zalo, chỉ thay phần trong ngoặc. Tin trong app dùng cùng nội dung.</p></div></div>
    ${navBtns('R3', 'R5')}` });

const campSummary = () => `<div class="card"><dl class="dl" style="grid-template-columns:200px 1fr">
  <dt>Campaign</dt><dd><b style="font-weight:600">Sinh nhật tháng 12</b></dd><dt>Đơn vị</dt><dd>Kite Coffee</dd>
  <dt>Tập khách</dt><dd>Khách Kite sinh nhật tháng 12 · gửi 2.792 khách (đã loại 310)</dd>
  <dt>Ưu đãi</dt><dd>Tặng 1 đồ uống size L dịp sinh nhật <span class="typ">Theo dịp → Tặng món</span></dd>
  <dt>Kênh</dt><dd>Thông báo trong app 390 · Zalo ZNS 2.402 tin</dd><dt>Gửi lúc</dt><dd>10:00 07/12/2026 · ưu đãi dùng đến 31/12/2026</dd>
  <dt>Chi phí ưu đãi ước tính</dt><dd>12.565.000đ nếu 10% khách dùng (279 × 45.000đ)</dd></dl></div>`;
scr({ code: 'R5', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo campaign · 4. Xem lại và gửi duyệt', f: ['F6'], nav: 'R1', user: MKT,
  notes: { why: 'Xem lại toàn bộ trước khi gửi quản lý đơn vị duyệt.', po: ['Duyệt một cấp: quản lý đơn vị. Không qua HO, không qua tài chính ở MVP.'], v2: ['Duyệt cấp HO, ngân sách và hạn mức quỹ.'] },
  render: () => crumb(['Re-MKT', 'R1'], 'Tạo campaign') + head('Tạo campaign', 'Sinh nhật tháng 12 · Kite Coffee') + stepsBar(4) + campSummary() + `
    <div class="card"><div class="fld mb0"><label>Người duyệt</label><select class="inp" style="max-width:360px"><option>Nguyễn Thu Hà · Quản lý đơn vị Kite</option></select></div></div>
    ${navBtns('R4', 'R6', 'Gửi duyệt').replace(`go('R6')`, `toast('Đã gửi Nguyễn Thu Hà duyệt.');go('R6')`)}` });

scr({ code: 'R6', sys: 'web', grp: 'Re-MKT (web)', name: 'Duyệt campaign', f: ['F6'], nav: 'R1',
  notes: { why: 'Quản lý đơn vị xem và duyệt campaign trước khi gửi.', flow: ['Duyệt: campaign lên lịch, tự gửi đúng giờ.', 'Trả lại: kèm ghi chú, người tạo sửa rồi gửi lại.'] },
  render: () => crumb(['Re-MKT', 'R1'], 'Duyệt campaign') + head('Sinh nhật tháng 12', 'Lê Phương gửi duyệt lúc 09:20 04/12/2026', stTag('wait')) + campSummary() + `
    <div class="card"><div class="fld mb0"><label>Ghi chú cho người tạo (nếu trả lại)</label><textarea class="inp" placeholder="Ví dụ: đổi giờ gửi sang 9:00"></textarea></div></div>
    <div class="row mt16"><button class="btn btn-d" onclick="toast('Đã trả lại cho Lê Phương.','i');go('R1')">Trả lại</button><span class="sp"></span><button class="btn btn-p" onclick="toast('Đã duyệt. Campaign sẽ gửi lúc 10:00 07/12/2026.');go('R1')">Duyệt và lên lịch</button></div>` });

scr({ code: 'R7', sys: 'web', grp: 'Re-MKT (web)', name: 'Kết quả campaign đang chạy', f: ['F7', 'F10'], nav: 'R1',
  notes: { why: 'Biết campaign có hiệu quả không, trong khi đang chạy.',
    flow: ['Phễu: gửi → đến được → đã xem → dùng ưu đãi.', 'Số "dùng ưu đãi" lấy từ trang quầy (Q1) và file hoá đơn (C5).', 'Tạm dừng được nếu thấy không hiệu quả.'],
    boss: ['"Kết quả em ấn thì anh đo được, nhưng nó phải tổng hợp thành một cái báo cáo theo một mẫu nào đấy."'],
    v2: ['So với nhóm đối chứng không nhận ưu đãi.'] },
  render: () => crumb(['Re-MKT', 'R1'], 'Kéo khách Kite quay lại tháng 12') + head('Kéo khách Kite quay lại tháng 12', 'Mua 1 tặng 1 Cà phê muối · 28/11 – 07/12 · đang ở ngày 7/10', `${stTag('run')}<button class="btn btn-o">Tạm dừng</button><button class="btn btn-o" onclick="go('R11')">Xem báo cáo</button>`) + `
    <div class="grid g4">
      <div class="kpi"><div class="k-l">Đã gửi</div><div class="k-v">7.362</div><div class="k-s">app 1.020 · Zalo 6.342</div></div>
      <div class="kpi info"><div class="k-l">Đến được</div><div class="k-v">7.105</div><div class="k-s">96,5% · 257 SĐT không dùng Zalo</div></div>
      <div class="kpi info"><div class="k-l">Đã xem</div><div class="k-v">3.920</div><div class="k-s">55,2% số đến được</div></div>
      <div class="kpi ok"><div class="k-l">Dùng ưu đãi</div><div class="k-v">612</div><div class="k-s">8,6% số đến được</div></div>
    </div>
    <div class="grid g3 mt16">
      <div class="kpi"><div class="k-l">Doanh thu hoá đơn có ưu đãi</div><div class="k-v">41.300.000đ</div><div class="k-s">TB 67.500đ mỗi hoá đơn</div></div>
      <div class="kpi warn"><div class="k-l">Chi phí ưu đãi</div><div class="k-v">23.868.000đ</div><div class="k-s">612 ly tặng × 39.000đ</div></div>
      <div class="kpi vio"><div class="k-l">Khách cài app nhờ campaign</div><div class="k-v">214</div><div class="k-s">bấm link trong tin Zalo</div></div>
    </div>
    <div class="grid g2 mt16">
      <div class="card"><h3>Theo kênh</h3><div class="tbl"><table><thead><tr><th>Kênh</th><th class="num">Gửi</th><th class="num">Đã xem</th><th class="num">Dùng</th><th class="num">Tỷ lệ dùng</th></tr></thead><tbody>
        <tr><td>Thông báo app</td><td class="num">1.020</td><td class="num">702</td><td class="num">161</td><td class="num"><b>15,8%</b></td></tr>
        <tr><td>Zalo ZNS</td><td class="num">6.342</td><td class="num">3.218</td><td class="num">451</td><td class="num"><b>7,1%</b></td></tr></tbody></table></div></div>
      <div class="card"><h3>Theo cửa hàng</h3>
        <div class="hb"><span>Kite · Nguyễn Trãi</span><div class="bar"><i style="width:62%"></i></div><b class="num">288</b></div>
        <div class="hb"><span>Kite · Cửa hàng 02</span><div class="bar"><i style="width:44%"></i></div><b class="num">203</b></div>
        <div class="hb"><span>Kite · Cửa hàng 03</span><div class="bar"><i style="width:26%"></i></div><b class="num">121</b></div></div>
    </div>` });

/* ---------- Thư viện ưu đãi + dựng ưu đãi ---------- */
const LIB = [
  ['Mua 1 tặng 1 Cà phê muối', 'kite', 'Mua món', 'Tặng món', 'Kéo khách Kite quay lại tháng 12', '7.362 / 612', 'run'],
  ['Tặng 1 đồ uống size L dịp sinh nhật', 'kite', 'Theo dịp: sinh nhật', 'Tặng món', 'Sinh nhật tháng 12', '— / —', 'wait'],
  ['Hoá đơn từ 100.000đ giảm 20%, tối đa 50.000đ', 'kite', 'Hoá đơn từ', 'Giảm %', 'Chào tháng 11', '9.840 / 1.027', 'done'],
  ['Mua Cà phê muối tặng Bánh croissant', 'kite', 'Mua món', 'Tặng món khác', '—', '— / —', 'draft'],
  ['Tặng 1 Bạc xỉu lần đầu ghé Kite', 'kite', 'Theo dịp: lần đầu đến đơn vị', 'Tặng món', 'Khách Tiktak ghé thử Kite', '2.960 / 148', 'run'],
  ['Giảm 50.000đ Day Pass', 'tt', 'Mua dịch vụ', 'Giảm tiền', 'Day Pass cuối năm', '— / —', 'draft'],
  ['Day Pass miễn phí lần đầu', 'tt', 'Theo dịp: lần đầu đến đơn vị', 'Tặng dịch vụ', 'Khách Kite thử Tiktak', '4.120 / 86', 'run'],
  ['Gói tháng tặng 200.000 điểm', 'tt', 'Mua dịch vụ', 'Tặng điểm', '—', '— / —', 'draft']
];
const MATRIX = [
  ['Không điều kiện', ['Giảm 10% cho mọi hoá đơn', 'Giảm 20.000đ', '—', 'Tặng 5.000 điểm khi cài app']],
  ['Hoá đơn từ X đồng', ['Từ 100.000đ giảm 20%', 'Từ 150.000đ giảm 30.000đ', 'Từ 200.000đ tặng 1 bánh', 'Từ 300.000đ tặng 10.000 điểm']],
  ['Mua món / dịch vụ', ['Mua Day Pass giảm 15%', 'Mua Day Pass giảm 50.000đ', 'Mua 1 tặng 1; mua cà phê tặng bánh', 'Gói tháng tặng 200.000 điểm']],
  ['Theo dịp (sinh nhật, lần đầu, quay lại)', ['Sinh nhật giảm 30%', 'Quay lại sau 60 ngày giảm 25.000đ', 'Sinh nhật tặng ly size L; lần đầu tặng Bạc xỉu', 'Lần đầu đến Tiktak tặng 20.000 điểm']]
];
scr({ code: 'R8', sys: 'web', grp: 'Re-MKT (web)', name: 'Thư viện ưu đãi', f: ['F8', 'A'],
  notes: { why: 'Ưu đãi được dựng một lần, dùng lại cho nhiều campaign. Mọi ưu đãi dựng theo cùng một khung: Điều kiện × Phần thưởng.',
    flow: ['Xem bảng khung: 4 loại điều kiện × 4 loại phần thưởng.', 'Bấm "Tạo ưu đãi" để dựng (R9).'],
    boss: ['"Ít nhất em phải có 3 đến 4 hình thức… mua cà phê thì tặng bánh, mua bánh thì tặng cà phê… tặng một cái cà phê khác với tặng voucher 40 nghìn."', 'Hai bên báo giá đều liệt kê 4 loại phần thưởng: giảm %, giảm tiền, tặng món, tặng điểm. Khung này dùng đúng 4 loại đó và thêm phần Điều kiện.'],
    po: ['Tặng món là phần thưởng riêng, không quy ra tiền: thu ngân tặng đúng món, không cho đổi sang món khác.'],
    wait: ['Kite và Tiktak gửi khoảng 10 hình thức đang chạy. Xếp từng hình thức vào bảng khung. Hình thức nào không xếp được thì thêm loại điều kiện, rồi chốt danh sách với vendor trước khi chốt giá.'] },
  render: () => crumb('Re-MKT', 'Ưu đãi') + head('Ưu đãi', 'Ưu đãi của từng đơn vị, dùng lại cho nhiều campaign.', `<button class="btn btn-p" onclick="go('R9')">${IC.plus} Tạo ưu đãi</button>`) + `
    <div class="card" style="margin-bottom:16px"><h3>Khung ưu đãi: Điều kiện × Phần thưởng <span class="tag o">Chờ đối chiếu 10 hình thức của Kite, Tiktak</span></h3>
      <div class="tbl"><table><thead><tr><th style="width:230px">Điều kiện \\ Phần thưởng</th><th>Giảm %</th><th>Giảm tiền</th><th>Tặng món / dịch vụ</th><th>Tặng điểm</th></tr></thead><tbody>
      ${MATRIX.map(([c, xs]) => `<tr><td><b style="font-weight:600">${c}</b></td>${xs.map(x => `<td class="small">${x === '—' ? '<span class="muted">—</span>' : x}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div><p class="small muted mt8 mb0">Ô là ví dụ ghép được. Khi có danh sách của Kite và Tiktak, đánh dấu ô nào đang dùng thật.</p></div>
    <div class="row" style="margin-bottom:12px"><div class="srch" style="width:280px">${IC.search}<input class="inp" placeholder="Tìm ưu đãi"></div><span class="chipf on">Tất cả</span><span class="chipf">Kite</span><span class="chipf">Tiktak</span></div>
    <div class="tbl"><table><thead><tr><th>Ưu đãi</th><th>Đơn vị</th><th>Điều kiện</th><th>Phần thưởng</th><th>Đang dùng trong</th><th class="num">Phát / dùng</th><th>Trạng thái</th></tr></thead><tbody>
    ${LIB.map(r => `<tr class="click" onclick="go('R9')"><td><b style="font-weight:500">${r[0]}</b></td><td>${uTag(r[1])}</td><td>${r[2]}</td><td><span class="typ">${r[3]}</span></td><td>${r[4]}</td><td class="num">${r[5]}</td><td>${stTag(r[6])}</td></tr>`).join('')}
    </tbody></table></div>` });

const ITEMS = { kite: [['Cà phê muối', 39000], ['Bạc xỉu', 35000], ['Trà đào cam sả', 45000], ['Bánh croissant', 29000], ['Đồ uống size L bất kỳ', 45000]], tt: [['Day Pass', 180000], ['Half-day Pass', 100000], ['Phòng họp 2 giờ', 400000], ['Combo Work & Coffee', 150000], ['Gói tháng Hot Desk', 2400000]] };
const UNAME = { kite: 'Kite', tt: 'Tiktak' };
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
  const act = { pct: `Giảm ${o.pct}% trên máy bán hàng${o.cap ? `, tối đa ${money(o.cap)}` : ''}.`, amt: `Giảm ${money(o.amt)} trên máy bán hàng.`, item: `Thêm ${o.getQty} ${o.getItem} giá 0đ vào hoá đơn. Không đổi sang món khác.`, pts: `Không giảm tại quầy. ${fmt(o.pts)} điểm được cộng khi file hoá đơn nạp lên.` }[o.rew];
  return `${chk} ${act}`;
}
function setO(k, v) { S.of[k] = typeof S.of[k] === 'number' ? (parseInt(String(v).replace(/\D/g, ''), 10) || 0) : v; if (k === 'unit') { S.of.buyItem = ITEMS[v][0][0]; S.of.getItem = ITEMS[v][0][0]; } render(); }
function tpl(n) {
  const T = { b1g1: { unit: 'kite', cond: 'item', buyItem: 'Cà phê muối', buyQty: 1, rew: 'item', getItem: 'Cà phê muối', getQty: 1 },
    cake: { unit: 'kite', cond: 'item', buyItem: 'Cà phê muối', buyQty: 1, rew: 'item', getItem: 'Bánh croissant', getQty: 1 },
    bday: { unit: 'kite', cond: 'occ', occ: 'birthday', rew: 'item', getItem: 'Đồ uống size L bất kỳ', getQty: 1 },
    bill: { unit: 'kite', cond: 'bill', minBill: 100000, rew: 'pct', pct: 20, cap: 50000 },
    pts: { unit: 'tt', cond: 'item', buyItem: 'Gói tháng Hot Desk', buyQty: 1, rew: 'pts', pts: 200000 },
    first: { unit: 'tt', cond: 'occ', occ: 'first', rew: 'item', getItem: 'Day Pass', getQty: 1 } };
  Object.assign(S.of, T[n]); render();
}
const opt = (k, v, t, d) => `<button class="opt${S.of[k] === v ? ' on' : ''}" onclick="setO('${k}','${v}')"><b>${t}</b><span>${d}</span></button>`;
const itemSel = k => `<select class="inp" onchange="setO('${k}',this.value)">${ITEMS[S.of.unit].map(([n, p]) => `<option ${S.of[k] === n ? 'selected' : ''} value="${n}">${n} · ${money(p)}</option>`).join('')}</select>`;
const numInp = (k, unit) => `<div style="position:relative"><input class="inp" value="${fmt(S.of[k])}" onchange="setO('${k}',this.value)"><span class="muted" style="position:absolute;right:12px;top:11px">${unit || ''}</span></div>`;
scr({ code: 'R9', sys: 'web', grp: 'Re-MKT (web)', name: 'Tạo ưu đãi · Điều kiện + Phần thưởng', f: ['F8', 'A'], nav: 'R8',
  notes: { why: 'Một màn dựng được mọi hình thức: chọn điều kiện, chọn phần thưởng, đặt giới hạn. Tên ưu đãi và hướng dẫn cho thu ngân tự sinh ra.',
    flow: ['Bấm một mẫu nhanh, hoặc tự chọn điều kiện và phần thưởng.', 'Bên phải xem ngay khách thấy gì và thu ngân làm gì.', 'Lưu vào thư viện để gắn vào campaign.'],
    boss: ['"Mục đích marketing là rất khác nhau. Tặng một sản phẩm… mày phải mua cà phê muối, mày mua cái khác tao cũng không tặng."'],
    po: ['Thử bấm các mẫu: Mua 1 tặng 1, Mua cà phê tặng bánh, Quà sinh nhật, Hoá đơn từ X giảm %, Gói tháng tặng điểm, Lần đầu đến Tiktak.', 'Hạn dùng tính từ ngày khách nhận, để campaign gửi rải nhiều ngày vẫn công bằng.'],
    wait: ['Đối chiếu với 10 hình thức Kite và Tiktak gửi. Hình thức cần điều kiện mới (ví dụ "mua 3 lần trong tháng") thì thêm vào phần Điều kiện.'] },
  render: () => { const o = S.of; return crumb(['Re-MKT', 'R1'], ['Ưu đãi', 'R8'], 'Tạo ưu đãi') + head('Tạo ưu đãi', 'Dựng ưu đãi bằng hai phần: điều kiện để được nhận và phần thưởng khách nhận.') + `
    <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:16px"><span class="small muted">Mẫu nhanh</span>
      <span class="chipf" onclick="tpl('b1g1')">Mua 1 tặng 1</span><span class="chipf" onclick="tpl('cake')">Mua cà phê tặng bánh</span><span class="chipf" onclick="tpl('bday')">Quà sinh nhật</span><span class="chipf" onclick="tpl('bill')">Hoá đơn từ X giảm %</span><span class="chipf" onclick="tpl('pts')">Gói tháng tặng điểm</span><span class="chipf" onclick="tpl('first')">Lần đầu đến Tiktak</span></div>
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
      <div class="row"><button class="btn btn-g" onclick="go('R8')">Huỷ</button><span class="sp"></span><button class="btn btn-p" onclick="toast('Đã lưu “${ofTitle().replace(/'/g, '')}” vào thư viện ưu đãi.');go('R8')">Lưu ưu đãi</button></div>
    </div>
    <div class="pv-voucher"><div class="card"><h3>Khách thấy trên app</h3>
      <div class="vt"><div class="stub ${o.unit}">${UNAME[o.unit]}</div><div class="body"><b>${ofTitle()}</b><span>Dùng trong ${o.days} ngày kể từ khi nhận · mỗi khách ${o.perCus} lần</span></div></div>
      <div class="rule"><b>Loại:</b> <span class="typ">${{ none: 'Không điều kiện', bill: 'Hoá đơn từ', item: 'Mua món', occ: 'Theo dịp' }[o.cond]} → ${{ pct: 'Giảm %', amt: 'Giảm tiền', item: 'Tặng món', pts: 'Tặng điểm' }[o.rew]}</span></div>
      <div class="rule"><b>Thu ngân làm gì:</b> nhập SĐT khách ở trang quầy, chọn ưu đãi. ${ofCashier()}</div>
      <div class="rule"><b>Chi phí tối đa:</b> ${(() => { const p = (ITEMS[o.unit].find(i => i[0] === o.getItem) || [0, 0])[1]; const per = { pct: o.cap, amt: o.amt, item: p * o.getQty, pts: o.pts }[o.rew] || 0; return per ? `${fmt(o.limit)} lượt × ${money(per)} = <b>${money(o.limit * per)}</b>` : '—'; })()}</div>
    </div></div></div>`; } });

scr({ code: 'R10', sys: 'web', grp: 'Re-MKT (web)', name: 'Ưu đãi chéo giữa các đơn vị', f: ['F9', 'F10'],
  notes: { why: 'Ưu đãi chéo là phần mang lại giá trị cho tập đoàn: dùng khách của đơn vị này để kéo khách mới cho đơn vị kia.',
    flow: ['Đơn vị tặng chọn tập khách của đơn vị kia (chỉ khách đã đồng ý).', 'Gắn ưu đãi điều kiện "Lần đầu đến …".', 'Đo số khách mới mà ưu đãi chéo mang về.'],
    boss: ['"Họ có thể chọn tệp khách hàng [của đơn vị kia] để bắn voucher." Ưu đãi chéo là phần một bên báo giá đang thiếu.'],
    po: ['Chỉ gửi cho khách đã bật "Nhận ưu đãi từ thương hiệu khác của VNGroup" lúc đăng ký (A4).', 'Mỗi khách nhận tối đa 2 ưu đãi chéo mỗi tháng.', 'Đơn vị tặng chịu chi phí. Quản lý đơn vị kia được báo khi có campaign gửi cho khách của mình, không phải duyệt.'] },
  render: () => crumb('Re-MKT', 'Ưu đãi chéo') + head('Ưu đãi chéo', 'Đơn vị này tặng ưu đãi cho khách của đơn vị kia. Chỉ gửi cho khách đã đồng ý.', `<button class="btn btn-p" onclick="S.camp.seg='S3';go('R2')">${IC.plus} Tạo campaign ưu đãi chéo</button>`) + `
    <div class="grid g3">
      <div class="kpi vio"><div class="k-l">Khách đồng ý nhận ưu đãi chéo</div><div class="k-v">5.130</div><div class="k-s">79% thành viên app</div></div>
      <div class="kpi ok"><div class="k-l">Khách Tiktak lần đầu mua Kite</div><div class="k-v">131</div><div class="k-s">từ 01/12 nhờ ưu đãi chéo</div></div>
      <div class="kpi ok"><div class="k-l">Khách Kite lần đầu dùng Tiktak</div><div class="k-v">79</div><div class="k-s">từ 01/12 nhờ ưu đãi chéo</div></div>
    </div>
    <div class="grid g2 mt16">
      <div class="card"><h3>${uTag('kite')} tặng khách ${uTag('tt')}</h3><div class="vt"><div class="stub kite">Kite</div><div class="body"><b>Tặng 1 Bạc xỉu lần đầu ghé Kite</b><span>Khách Tiktak chưa từng mua Kite</span></div></div>
        <dl class="dl mt16" style="grid-template-columns:1fr auto"><dt>Đã gửi</dt><dd class="num">2.960</dd><dt>Đã dùng</dt><dd class="num">148 (5,0%)</dd><dt>Thành khách mới của Kite</dt><dd class="num"><b>131</b></dd><dt>Mua lại lần 2 trong 30 ngày</dt><dd class="num">38</dd></dl></div>
      <div class="card"><h3>${uTag('tt')} tặng khách ${uTag('kite')}</h3><div class="vt"><div class="stub tt">Tiktak</div><div class="body"><b>Day Pass miễn phí lần đầu</b><span>Khách Kite chưa từng dùng Tiktak</span></div></div>
        <dl class="dl mt16" style="grid-template-columns:1fr auto"><dt>Đã gửi</dt><dd class="num">4.120</dd><dt>Đã dùng</dt><dd class="num">86 (2,1%)</dd><dt>Thành khách mới của Tiktak</dt><dd class="num"><b>79</b></dd><dt>Mua gói tháng sau đó</dt><dd class="num">6</dd></dl></div>
    </div>
    <div class="al i mt16"><b>Quy tắc</b>Chỉ khách đã đồng ý · tối đa 2 ưu đãi chéo mỗi khách mỗi tháng · đơn vị tặng chịu chi phí · quản lý đơn vị kia được báo khi có campaign.</div>` });

scr({ code: 'R11', sys: 'web', grp: 'Re-MKT (web)', name: 'Báo cáo Re-MKT', f: ['F10', 'B'],
  notes: { why: 'Tổng hợp kết quả các campaign theo một mẫu cố định, tách theo đơn vị, xuất được Excel.',
    flow: ['Chọn kỳ và đơn vị.', 'Đọc 6 chỉ số chính, rồi bảng từng campaign.', 'Xuất Excel để gửi.'],
    boss: ['"Thiếu là mọi người sẽ cảm thấy sao không có… Thừa thì không sao." Bộ chỉ số dùng cái đang có, sau đem đi hỏi các bên.'],
    po: ['6 chỉ số tạm: khách nhận ưu đãi, tỷ lệ dùng, doanh thu hoá đơn có ưu đãi, chi phí ưu đãi, tin Zalo đã gửi, khách mới từ ưu đãi chéo.'],
    wait: ['Hỏi Kite và Tiktak đang theo dõi chỉ số nào để bổ sung cho đủ.'] },
  render: () => crumb('Re-MKT', 'Báo cáo') + head('Báo cáo Re-MKT', 'Tháng 12/2026 · số liệu đến hết 03/12', `<select class="inp" style="width:170px"><option>Tháng 12/2026</option><option>Tháng 11/2026</option></select><button class="btn btn-o">Xuất Excel</button>`) + `
    <div class="tabs"><button class="on">Tất cả đơn vị</button><button>Kite Coffee</button><button>Tiktak Co-working</button></div>
    <div class="grid g3">
      <div class="kpi info"><div class="k-l">Khách nhận ưu đãi</div><div class="k-v">14.442</div><div class="k-s">3 campaign trong tháng</div></div>
      <div class="kpi ok"><div class="k-l">Tỷ lệ dùng ưu đãi</div><div class="k-v">5,9%</div><div class="k-s">846 lượt dùng</div></div>
      <div class="kpi ok"><div class="k-l">Doanh thu hoá đơn có ưu đãi</div><div class="k-v">63.800.000đ</div><div class="k-s">TB 75.400đ mỗi hoá đơn</div></div>
      <div class="kpi warn"><div class="k-l">Chi phí ưu đãi</div><div class="k-v">44.528.000đ</div><div class="k-s">doanh thu / chi phí = 1,43</div></div>
      <div class="kpi"><div class="k-l">Tin Zalo đã gửi</div><div class="k-v">11.874</div><div class="k-s">chi phí theo đơn giá hợp đồng Zalo</div></div>
      <div class="kpi vio"><div class="k-l">Khách mới từ ưu đãi chéo</div><div class="k-v">210</div><div class="k-s">Kite 131 · Tiktak 79</div></div>
    </div>
    <div class="card mt16"><h3>Lượt dùng ưu đãi theo ngày</h3><div class="vbars">${[40, 62, 118, 160, 190, 142, 134].map((v, i) => `<div class="${i === 6 ? 'cur' : ''}"><span>${v}</span><i style="height:${v * .6}px"></i><span>${27 + i > 30 ? '0' + (i - 3) + '/12' : 27 + i + '/11'}</span></div>`).join('')}</div></div>
    <h3 class="mt24" style="font-size:16px;font-weight:600">Theo campaign</h3>
    <div class="tbl"><table><thead><tr><th>Campaign</th><th>Đơn vị</th><th class="num">Gửi</th><th class="num">Dùng</th><th class="num">Tỷ lệ</th><th class="num">Doanh thu</th><th class="num">Chi phí ưu đãi</th><th class="num">DT / CP</th></tr></thead><tbody>
      <tr class="click" onclick="go('R7')"><td>Kéo khách Kite quay lại tháng 12</td><td>${uTag('kite')}</td><td class="num">7.362</td><td class="num">612</td><td class="num">8,3%</td><td class="num">41.300.000đ</td><td class="num">23.868.000đ</td><td class="num"><b>1,73</b></td></tr>
      <tr class="click" onclick="go('R10')"><td>Khách Tiktak ghé thử Kite <span class="tag v">Chéo</span></td><td>${uTag('kite')}</td><td class="num">2.960</td><td class="num">148</td><td class="num">5,0%</td><td class="num">7.900.000đ</td><td class="num">5.180.000đ</td><td class="num"><b>1,53</b></td></tr>
      <tr class="click" onclick="go('R10')"><td>Khách Kite thử Tiktak <span class="tag v">Chéo</span></td><td>${uTag('tt')}</td><td class="num">4.120</td><td class="num">86</td><td class="num">2,1%</td><td class="num">14.600.000đ</td><td class="num">15.480.000đ</td><td class="num"><b style="color:var(--error-ink)">0,94</b></td></tr>
    </tbody></table></div>` });

/* ================= MEMBERSHIP QUẢN TRỊ (web) ================= */
scr({ code: 'M1', sys: 'web', grp: 'Thành viên app (web)', name: 'Tổng quan thành viên app', f: ['C', 'F13', 'F14'],
  notes: { why: 'Dashboard nhỏ phía sau app: bao nhiêu người dùng, hôm nay bao nhiêu người mở, bao nhiêu người bỏ app, điểm đang lưu hành.',
    flow: ['Đọc các chỉ số chính.', 'Bấm "Không mở app 60 ngày" hoặc "Có thể đã xoá app" để xem danh sách (M2), từ đó lưu tập khách cho campaign kéo khách quay lại app.'],
    boss: ['"Đằng sau membership vẫn là một cái back end của app… đã có bao nhiêu user, hôm nay active bao nhiêu, có cái dashboard nào nhỏ nhỏ."', 'Trước đây phần này lẫn vào CRM nên mọi người dễ nghĩ CRM chỉ là chỗ lọc khách. Bản MVP để thành nhóm riêng "Thành viên app" trên web quản trị, tách khỏi danh sách khách.'],
    po: ['"Có thể đã xoá app" là ước tính: thông báo gửi tới máy đó bị báo lỗi. Hệ thống không biết chắc khách đã xoá app.'] },
  render: () => crumb('Thành viên app') + head('Tổng quan thành viên app', 'Khách đã cài app VNG 360 và đăng ký bằng SĐT.') + `
    <div class="grid g4">
      <div class="kpi ok click" onclick="go('M2')"><div class="k-l">Thành viên app</div><div class="k-v">6.480</div><div class="k-s">+412 trong tuần này</div></div>
      <div class="kpi info"><div class="k-l">Mở app hôm nay</div><div class="k-v">1.134</div><div class="k-s">17,5% thành viên</div></div>
      <div class="kpi info"><div class="k-l">Hoạt động 30 ngày</div><div class="k-v">3.870</div><div class="k-s">59,7% thành viên</div></div>
      <div class="kpi vio"><div class="k-l">Tỷ lệ khách đã cài app</div><div class="k-v">13,4%</div><div class="k-s">6.480 / 48.215 khách CRM</div></div>
    </div>
    <div class="grid g4 mt16">
      <div class="kpi warn click" onclick="go('M2')"><div class="k-l">Không mở app 60 ngày</div><div class="k-v">1.020</div><div class="k-s">nên kéo lại bằng campaign</div></div>
      <div class="kpi bad click" onclick="go('M2')"><div class="k-l">Có thể đã xoá app</div><div class="k-v">214</div><div class="k-s">thông báo gửi không tới</div></div>
      <div class="kpi"><div class="k-l">Điểm đang lưu hành</div><div class="k-v">182.400.000</div><div class="k-s">tương đương 182,4 triệu đồng</div></div>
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
  ['Phạm Thu Trang', '0912 345 678', '12/11/2026 · QR tại quầy', 'Hôm nay 09:41', '86.400', 'iPhone', 'act'],
  ['Đặng Mai Phương', '0914 089 552', '14/11/2026 · Link Zalo', 'Hôm qua', '162.000', 'Android', 'act'],
  ['Hoàng Gia Huy', '0868 230 441', '20/11/2026 · QR tại quầy', '02/12/2026', '19.600', 'Android', 'act'],
  ['Lê Hoàng Yến', '0935 667 120', '28/09/2026 · Chuyển từ iPOS CRM', '05/10/2026', '41.200', 'iPhone', 'idle'],
  ['Phan Đức Long', '0909 553 287', '02/09/2026 · Tự tìm trên store', '20/09/2026', '128.000', 'iPhone', 'gone'],
  ['Trương Bích Ngọc', '0982 404 113', '15/10/2026 · QR tại quầy', '—', '0', 'Android', 'lock']
];
const memTag = s => ({ act: '<span class="tag g">Đang hoạt động</span>', idle: '<span class="tag o">Không mở 60 ngày</span>', gone: '<span class="tag r">Có thể đã xoá app</span>', lock: '<span class="tag">Đã khoá</span>' })[s];
scr({ code: 'M2', sys: 'web', grp: 'Thành viên app (web)', name: 'Danh sách thành viên app', f: ['C'],
  notes: { why: 'Tìm một thành viên để hỗ trợ, hoặc lọc nhóm không còn dùng app để kéo lại.',
    flow: ['Lọc theo trạng thái.', 'Bấm một thành viên để xem chi tiết và hỗ trợ (M3).', '"Lưu thành tập khách" để chạy campaign kéo khách quay lại app.'] },
  render: () => crumb(['Thành viên app', 'M1'], 'Danh sách thành viên') + head('Danh sách thành viên app', '6.480 thành viên', `<button class="btn btn-o" onclick="toast('Đã lưu tập khách “Không mở app 60 ngày” (1.020 khách).')">Lưu thành tập khách</button>`) + `
    <div class="tabs"><button class="on">Tất cả (6.480)</button><button>Đang hoạt động (3.870)</button><button>Không mở 60 ngày (1.020)</button><button>Có thể đã xoá app (214)</button><button>Đã khoá (3)</button></div>
    <div class="row" style="margin-bottom:12px"><div class="srch" style="width:300px">${IC.search}<input class="inp" placeholder="Tìm theo tên, SĐT"></div></div>
    <div class="tbl"><table><thead><tr><th>Họ tên</th><th>SĐT</th><th>Đăng ký</th><th>Mở app gần nhất</th><th class="num">Điểm</th><th>Máy</th><th>Trạng thái</th></tr></thead><tbody>
    ${MEMS.map(m => `<tr class="click" onclick="go('M3')"><td><b style="font-weight:500">${m[0]}</b></td><td>${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td><td class="num">${m[4]}</td><td>${m[5]}</td><td>${memTag(m[6])}</td></tr>`).join('')}
    </tbody></table></div>` });

scr({ code: 'M3', sys: 'web', grp: 'Thành viên app (web)', name: 'Chi tiết thành viên · hỗ trợ khách', f: ['C'], nav: 'M2',
  notes: { why: 'Các việc hỗ trợ khách thường gặp khi đã dùng app.',
    flow: ['Đổi SĐT khi khách mất số: xác minh bằng OTP gửi tới số mới và đối chiếu thông tin cũ.', 'Đăng xuất mọi thiết bị khi khách mất máy.', 'Điều chỉnh điểm: bắt buộc ghi lý do, lưu lịch sử.', 'Khoá tài khoản khi nghi gian lận.'],
    boss: ['Anh nêu ví dụ: hỏng password, reset password, yêu cầu verify để cộng điểm, cộng điểm bù.'],
    po: ['Đăng nhập bằng OTP nên không có mật khẩu, không cần chức năng đặt lại mật khẩu. Việc tương đương là "Đổi SĐT" khi khách mất số.', 'Cộng điểm bù theo hoá đơn đi qua hàng chờ M4. Ở đây chỉ dùng cho trường hợp đặc biệt.'],
    v2: ['Xử lý yêu cầu xoá dữ liệu cá nhân theo quy trình đầy đủ.'] },
  render: () => crumb(['Thành viên app', 'M1'], ['Danh sách thành viên', 'M2'], 'Phạm Thu Trang') + `
    <div class="pf-head"><span class="pf-av">PT</span><div style="flex:1"><h1>Phạm Thu Trang</h1><div class="pf-tags">${memTag('act')}<span class="tag v">Nhận ưu đãi chéo: bật</span><span class="muted small">0912 345 678 · iPhone · đăng ký 12/11/2026 qua QR tại Kite Nguyễn Trãi</span></div></div><button class="btn btn-o" onclick="go('C7')">Mở hồ sơ CRM</button></div>
    <div class="mini" style="margin-bottom:16px"><div><span>Điểm dùng được</span><b>86.400</b></div><div><span>Điểm chờ (hoá đơn hôm qua)</span><b>1.700</b></div><div><span>Ưu đãi chưa dùng</span><b>2</b></div><div><span>Mở app 30 ngày</span><b>24 lần</b></div></div>
    <div class="pf-cols">
      <div class="card"><h3>Lịch sử điểm</h3><div class="tbl"><table><thead><tr><th>Thời gian</th><th>Nội dung</th><th class="num">Điểm</th></tr></thead><tbody>
        <tr><td>04/12 12:00</td><td>Tích từ hoá đơn KNT-031224-0412 · Kite Nguyễn Trãi</td><td class="num"><b style="color:var(--success-ink)">+1.700</b></td></tr>
        <tr><td>01/12 13:31</td><td>Dùng tại Tiktak Cơ sở 1 (khách bấm Đồng ý trên app)</td><td class="num">−30.000</td></tr>
        <tr><td>30/11 12:00</td><td>Tích từ hoá đơn TT1-291124-118 · Tiktak Cơ sở 1</td><td class="num"><b style="color:var(--success-ink)">+12.000</b></td></tr>
        <tr><td>26/11 15:02</td><td>Bổ sung điểm từ ảnh hoá đơn · duyệt bởi Nguyễn Thu Hà</td><td class="num"><b style="color:var(--success-ink)">+1.280</b></td></tr>
        <tr><td>12/11 09:12</td><td>Chuyển điểm Kite cũ từ iPOS CRM</td><td class="num"><b style="color:var(--success-ink)">+18.200</b></td></tr>
      </tbody></table></div></div>
      <div><div class="card"><h3>Hỗ trợ khách</h3>
        <div class="pick" onclick="S.dlg='phone';render()"><div style="flex:1"><b style="font-weight:600">Đổi SĐT</b><div class="small muted">Khách mất số, đổi số mới. Điểm và ưu đãi giữ nguyên.</div></div>${IC.chev}</div>
        <div class="pick" onclick="toast('Đã đăng xuất mọi thiết bị. Khách đăng nhập lại bằng OTP.','i')"><div style="flex:1"><b style="font-weight:600">Đăng xuất mọi thiết bị</b><div class="small muted">Khi khách mất máy.</div></div>${IC.chev}</div>
        <div class="pick" onclick="S.dlg='pts';render()"><div style="flex:1"><b style="font-weight:600">Điều chỉnh điểm</b><div class="small muted">Cộng hoặc trừ, bắt buộc ghi lý do.</div></div>${IC.chev}</div>
        <div class="pick" onclick="toast('Đã khoá tài khoản. Khách không dùng được điểm cho tới khi mở lại.','i')"><div style="flex:1"><b style="font-weight:600">Khoá tài khoản</b><div class="small muted">Khi nghi gian lận điểm.</div></div>${IC.chev}</div>
      </div>
      <div class="card"><h3>Thiết bị</h3><dl class="dl" style="grid-template-columns:110px 1fr"><dt>Máy</dt><dd>iPhone 14 · iOS 18.7</dd><dt>Đăng nhập</dt><dd>12/11/2026 09:10</dd><dt>Thông báo</dt><dd><span class="tag g">Nhận được</span></dd></dl></div></div>
    </div>
    ${S.dlg === 'phone' ? `<div class="ov"><div class="dlg"><h2>Đổi SĐT cho Phạm Thu Trang</h2>
      <div class="fld"><label>SĐT mới</label><input class="inp" value="0938 222 516"></div>
      <div class="fld"><label>Xác minh chủ tài khoản</label>
        <div class="pick on"><span class="ck"></span><div>Khách đọc đúng ngày sinh và 1 hoá đơn gần nhất</div></div>
        <div class="pick on"><span class="ck"></span><div>Khách nhập OTP gửi qua Zalo tới SĐT mới</div></div></div>
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Huỷ</button><button class="btn btn-p" onclick="S.dlg=null;render();toast('Đã đổi SĐT. SĐT cũ lưu thành SĐT phụ để vẫn khớp hoá đơn cũ.')">Đổi SĐT</button></div></div></div>` : ''}
    ${S.dlg === 'pts' ? `<div class="ov"><div class="dlg"><h2>Điều chỉnh điểm</h2>
      <div class="grid g2"><div class="fld"><label>Loại</label><select class="inp"><option>Cộng điểm</option><option>Trừ điểm</option></select></div><div class="fld"><label>Số điểm</label><input class="inp" value="5.000"></div></div>
      <div class="fld"><label>Lý do (bắt buộc)</label><textarea class="inp">Bù điểm do máy iPOS lỗi ngày 02/12, khách có xác nhận của cửa hàng trưởng.</textarea></div>
      <div class="ft"><button class="btn btn-g" onclick="S.dlg=null;render()">Huỷ</button><button class="btn btn-p" onclick="S.dlg=null;render();toast('Đã cộng 5.000 điểm. Lưu lịch sử kèm lý do.')">Lưu</button></div></div></div>` : ''}` });

const REQS = [
  { n: 'Lê Hoàng Yến', st: 'Kite · Cửa hàng 02', d: '03/12/2026 18:20', no: 'KCH2-031224-0188', amt: 110000, why: 'Cửa hàng chưa nạp file ngày 03/12', k: 'o', hint: 'Sẽ tự khớp khi file được nạp. Có thể chờ, không cần duyệt tay.' },
  { n: 'Hoàng Gia Huy', st: 'Kite · Nguyễn Trãi', d: '02/12/2026 08:05', no: 'Không đọc được', amt: 64000, why: 'Ảnh mờ, không đọc được số hoá đơn', k: 'o', hint: 'Đối chiếu giờ và số tiền với file: có 1 hoá đơn 64.000đ lúc 08:05 không có SĐT. Khả năng cao là của khách.' },
  { n: 'Đặng Mai Phương', st: 'Tiktak · Cơ sở 1', d: '30/11/2026 10:00', no: 'TT1-301124-022', amt: 400000, why: 'Hoá đơn này đã tích cho SĐT khác', k: 'r', hint: 'Hoá đơn đã cộng điểm cho 0903 xxx 451. Nên từ chối.' },
  { n: 'Đỗ Khánh Linh', st: 'Kite · Nguyễn Trãi', d: '29/11/2026 19:40', no: 'KNT-291124-0311', amt: 52000, why: 'Hoá đơn có trong file, không có SĐT', k: 'b', hint: 'Số hoá đơn, giờ, số tiền khớp với file. Duyệt để cộng điểm.' }
];
scr({ code: 'M4', sys: 'web', grp: 'Thành viên app (web)', name: 'Yêu cầu bổ sung điểm', f: ['D', 'F13'],
  notes: { why: 'Khách quên đọc SĐT, hoặc máy bán hàng lỗi lúc thanh toán, vẫn không mất điểm.',
    flow: ['Khách chụp hoá đơn gửi trên app (A8).', 'Hệ thống đọc số hoá đơn và tìm trong file đã nạp. Khớp và hoá đơn chưa có SĐT thì tự cộng, không vào hàng chờ này.', 'Không khớp thì vào hàng chờ: người duyệt xem ảnh, đối chiếu, duyệt hoặc từ chối.'],
    boss: ['"Hệ thống bị lỗi… user giữ lại hoá đơn, hôm sau tự lên app nhập lại… mình sẽ duyệt bằng tay cho user." Nhưng "tích điểm hầu hết phải tự động, hiếm hoi lắm mới phải tự bổ sung."'],
    po: ['Gửi trong 7 ngày kể từ ngày mua. Mỗi hoá đơn chỉ tích một lần. Mỗi khách tối đa 3 yêu cầu mỗi tháng.', 'Tháng 12 có 37 yêu cầu tự khớp và tự cộng; chỉ 4 yêu cầu cần người xét.'],
    wait: ['Hỏi vendor đọc số hoá đơn từ ảnh (OCR) có trong giá không. Nếu không, khách tự nhập số hoá đơn kèm ảnh.'] },
  render: () => { const i = S.reqSel || 0, r = REQS[i], done = S.reqDone; return crumb('Thành viên app', 'Yêu cầu bổ sung điểm') + head('Yêu cầu bổ sung điểm', 'Chỉ những yêu cầu hệ thống không tự khớp được. Tháng này đã tự cộng 37 yêu cầu.') + `
    <div class="grid" style="grid-template-columns:minmax(0,1fr) 420px;align-items:start">
      <div class="tbl"><table><thead><tr><th>Khách, nơi mua</th><th>Ngày mua</th><th class="num">Số tiền</th><th>Vì sao chưa tự khớp</th></tr></thead><tbody>
      ${REQS.map((q, j) => `<tr class="click${j === i ? ' hl' : ''}" onclick="S.reqSel=${j};render()"><td><b style="font-weight:500">${q.n}</b><div class="small muted">${q.st}</div></td><td>${q.d.replace(' ', '<br>')}</td><td class="num">${money(q.amt)}</td><td>${done[j] ? `<span class="tag ${done[j] === 'ok' ? 'g' : ''}">${done[j] === 'ok' ? 'Đã duyệt' : 'Đã từ chối'}</span>` : `<span class="tag ${q.k}" style="white-space:normal">${q.why}</span>`}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="card"><h3>${r.n}</h3>
        <div class="row" style="align-items:flex-start;gap:16px"><div class="receipt">${r.st.toUpperCase()}<br>HĐ: ${r.no}<br>${r.d}<br>--------------------<br>${r.st.startsWith('Kite') ? 'Đồ uống, bánh (' + Math.round(r.amt / 35000) + ' món)' : 'Phòng họp 2 giờ x1'}<br>--------------------<br>TỔNG: ${money(r.amt)}</div>
        <dl class="dl" style="grid-template-columns:1fr;gap:2px"><dt>Số hoá đơn khách gửi</dt><dd>${r.no}</dd><dt class="mt8">Điểm sẽ cộng</dt><dd><b>${fmt(Math.round(r.amt * (r.st.startsWith('Kite') ? .02 : .03)))}</b></dd></dl></div>
        <div class="al ${r.k === 'r' ? 'e' : r.k === 'b' ? 's' : 'w'} mt16"><b>${r.why}</b>${r.hint}</div>
        ${done[i] ? `<p class="muted mb0">Đã xử lý.</p>` : `<div class="row"><button class="btn btn-d" onclick="S.reqDone[${i}]='no';render();toast('Đã từ chối. App báo khách kèm lý do.','i')">Từ chối</button><span class="sp"></span><button class="btn btn-p" onclick="S.reqDone[${i}]='ok';render();toast('Đã cộng điểm. App báo khách.')">Duyệt, cộng điểm</button></div>`}
      </div></div>`; } });

scr({ code: 'M5', sys: 'web', grp: 'Thành viên app (web)', name: 'Thương hiệu trên app', f: ['F15'],
  notes: { why: 'Nội dung trang Thương hiệu trên app (A12). Sửa ở web, app cập nhật theo, không cần phát hành lại app.',
    flow: ['Chọn thương hiệu, sửa mô tả, ảnh, danh sách cửa hàng, link đặt chỗ.', 'Tắt "Hiện trên app" nếu chưa muốn hiện.'],
    po: ['Resort hiện ở dạng giới thiệu và link đặt phòng, chưa tích hay dùng điểm ở MVP.'] },
  render: () => crumb('Thành viên app', 'Thương hiệu trên app') + head('Thương hiệu trên app', 'Các thương hiệu của VNGroup hiện trong app thành viên.') + `
    <div class="tbl"><table><thead><tr><th>Thương hiệu</th><th>Hiện trên app</th><th>Tích, dùng điểm</th><th>Cửa hàng</th><th>Link</th><th>Sửa lần cuối</th></tr></thead><tbody>
      <tr class="click hl"><td><b style="font-weight:500">Kite Coffee</b></td><td><span class="tag g">Đang hiện</span></td><td>Có</td><td>3 cửa hàng</td><td>Chỉ đường</td><td>02/12/2026</td></tr>
      <tr class="click"><td><b style="font-weight:500">Tiktak Co-working</b></td><td><span class="tag g">Đang hiện</span></td><td>Có</td><td>2 cơ sở</td><td>Đặt chỗ, đặt phòng họp</td><td>28/11/2026</td></tr>
      <tr class="click"><td><b style="font-weight:500">Resort</b></td><td><span class="tag g">Đang hiện</span></td><td>Chưa (V2)</td><td>—</td><td>Đặt phòng</td><td>28/11/2026</td></tr>
    </tbody></table></div>
    <div class="card mt16"><h3>Sửa: Kite Coffee</h3><div class="grid g2">
      <div><div class="fld"><label>Mô tả ngắn</label><textarea class="inp">Cà phê pha máy và đồ uống theo mùa. Tích 2% mọi hoá đơn, dùng điểm ở cả Kite và Tiktak.</textarea></div>
      <div class="fld"><label>Ảnh bìa</label><div class="dz" style="min-height:90px"><b>kite-cover.jpg</b><span>Bấm để đổi ảnh</span></div></div></div>
      <div><div class="fld"><label>Cửa hàng</label><div class="pick"><div style="flex:1">Kite · Nguyễn Trãi<div class="small muted">7:00–22:00</div></div></div><div class="pick"><div style="flex:1">Kite · Cửa hàng 02<div class="small muted">7:00–22:00</div></div></div><div class="pick"><div style="flex:1">Kite · Cửa hàng 03<div class="small muted">7:00–21:30</div></div></div></div></div>
    </div><div class="row"><span class="sp"></span><button class="btn btn-p" onclick="toast('Đã lưu. App cập nhật trong vài phút.')">Lưu</button></div></div>` });

/* ================= MÁY QUẦY ================= */
const posCustomer = () => `<div class="card"><div class="pos-cust"><span class="pf-av">PT</span><div style="flex:1"><b style="font-size:18px">Phạm Thu Trang</b><div class="small muted">0912 345 678 · Thành viên VNG 360</div></div><div style="text-align:right"><div class="pos-pts">86.400</div><div class="small muted">điểm dùng được = 86.400đ</div></div></div></div>`;
scr({ code: 'Q1', sys: 'pos', grp: 'Máy quầy', name: 'Tra khách theo SĐT · dùng ưu đãi, điểm', f: ['F14', 'F8', 'F9'],
  notes: { why: 'Thu ngân dùng ưu đãi và điểm cho khách. Khách chỉ cần đọc SĐT, không phải nhớ mã.',
    flow: ['Nhập SĐT khách, bấm Tìm.', 'Chọn một ưu đãi khách đang có, hoặc nhập số điểm muốn dùng.', 'Ưu đãi: áp dụng ngay. Điểm: gửi yêu cầu tới app, khách bấm Đồng ý (Q2).', 'Giảm số tiền tương ứng trên máy iPOS.'],
    boss: ['"Chẳng ai nhớ mã, chỉ có số điện thoại của người ta thì người ta nhớ thôi."'],
    po: ['Không có màn tích điểm ở quầy. Tích điểm tự động từ file hoá đơn (C5).', 'Dùng ưu đãi không cần khách xác nhận (ưu đãi gắn SĐT, dùng một lần). Dùng điểm cần khách bấm Đồng ý trên app.', 'V1 chưa nối iPOS: thu ngân nhập số tiền giảm vào iPOS bằng nút giảm giá "VNG 360". File hoá đơn hôm sau có cột này để đối chiếu.'],
    v2: ['Nối iPOS để giảm giá tự động trên hoá đơn.'] },
  render: () => { const f = S.posStep >= 1; return `<div class="devs">${tablet(`
    <div class="pos-cols"><div>
      <div class="card"><h3 style="margin-bottom:10px">SĐT khách</h3><div class="row"><input class="inp bigin" id="posPh" value="${f ? '0912 345 678' : ''}" placeholder="0912 345 678"><button class="btn btn-p" style="height:56px;padding:0 22px;background:#0F766E" onclick="S.posStep=1;render()">Tìm</button></div>
      <p class="small muted mb0 mt8">Tích điểm không cần làm ở đây: nhập SĐT khách vào máy iPOS khi thanh toán là đủ.</p></div>
      ${f ? posCustomer() : `<div class="card" style="text-align:center;color:var(--ink-muted);padding:40px">Nhập SĐT khách để xem điểm và ưu đãi</div>`}
    </div><div>${f ? `
      <div class="card"><h3>Ưu đãi khách đang có</h3>
        <div class="vrow${S.posPick === 'v1' ? ' on' : ''}" onclick="S.posPick='v1';render()"><span class="tag kite">Kite</span><div style="flex:1"><b>Mua 1 tặng 1 Cà phê muối</b><div class="small muted">Kiểm tra hoá đơn có 1 Cà phê muối. Thêm 1 Cà phê muối giá 0đ.</div></div></div>
        <div class="vrow" style="opacity:.55;cursor:not-allowed"><span class="tag kite">Kite</span><div style="flex:1"><b>Tặng 1 đồ uống size L dịp sinh nhật</b><div class="small muted">Dùng được từ 07/12</div></div></div>
        <div class="vrow" style="opacity:.55;cursor:not-allowed"><span class="tag tt">Tiktak</span><div style="flex:1"><b>Day Pass miễn phí lần đầu</b><div class="small muted">Chỉ dùng tại Tiktak</div></div></div></div>
      <div class="card"><h3>Dùng điểm</h3><div class="vrow${S.posPick === 'pts' ? ' on' : ''}" onclick="S.posPick='pts';render()"><div style="flex:1"><div class="row"><div style="flex:1"><div class="small muted">Hoá đơn đang thanh toán</div><b style="font-size:16px">95.000đ</b></div><div style="flex:1"><div class="small muted">Số điểm dùng</div><input class="inp" style="height:38px" value="20.000"></div></div></div></div></div>
      <button class="btn btn-p" style="width:100%;height:52px;background:#0F766E;font-size:16px" onclick="${S.posPick === 'pts' ? `S.posStep=2;go('Q2')` : `toast('Đã áp dụng. Thêm 1 Cà phê muối giá 0đ trên iPOS.')`}">${S.posPick === 'pts' ? 'Gửi yêu cầu tới app khách' : 'Áp dụng ưu đãi'}</button>`
      : ''}</div></div>`)}</div>`; } });

scr({ code: 'Q2', sys: 'pos', grp: 'Máy quầy', name: 'Khách bấm Đồng ý trên app (hai máy)', f: ['F14'],
  notes: { why: 'Khách tự xác nhận dùng điểm trên điện thoại của mình, để thu ngân không trừ điểm sai hoặc trừ khi khách không biết.',
    flow: ['Máy quầy gửi yêu cầu, chờ tối đa 3 phút.', 'App khách hiện yêu cầu. Khách bấm Đồng ý (bấm trên điện thoại bên phải).', 'Cả hai máy báo thành công. Thu ngân giảm 20.000đ trên iPOS.'],
    po: ['Một chạm Đồng ý, không cần mã PIN (theo bản đã chốt 27/10).', 'Khách không mang điện thoại: chưa dùng được điểm ở MVP; ưu đãi vẫn dùng được.'],
    v2: ['Mã PIN cho lần dùng điểm lớn.'] },
  render: () => { const ok = S.posStep >= 3; return `<div class="devs">${tablet(ok ? `
    <div class="wait-c" style="padding-top:70px"><div class="mico" style="width:72px;height:72px;background:#DCF3E4;color:#15803D">${IC.check}</div><b style="font-size:22px">Đã trừ 20.000 điểm</b><p class="muted" style="max-width:420px;margin:0">Giảm <b>20.000đ</b> trên máy iPOS bằng nút giảm giá "VNG 360". Khách còn 66.400 điểm.</p><button class="btn btn-o mt16" onclick="S.posStep=0;S.posPick='pts';go('Q1')">Khách tiếp theo</button></div>`
    : `<div class="wait-c" style="padding-top:70px"><div class="spin"></div><b style="font-size:20px">Đang chờ khách bấm Đồng ý trên app</b><p class="muted" style="margin:0">Phạm Thu Trang · dùng 20.000 điểm cho hoá đơn 95.000đ</p><p class="small muted">Còn 2:54 · khách không thấy thông báo thì nhắc khách mở app VNG 360</p><button class="btn btn-g" onclick="S.posStep=1;go('Q1')">Huỷ yêu cầu</button></div>`)}
    <div class="devcol"><span class="devlabel">Điện thoại của khách · app VNG 360</span>${phone(appHome(true) + (ok ? `<div class="push" onclick="S.posStep=0"><span class="pi">V</span><div><b>VNG 360</b><p>Đã dùng 20.000 điểm tại Kite Nguyễn Trãi. Còn 66.400 điểm.</p></div></div>` : consentSheet()))}</div></div>`; } });
function consentSheet(ok, no) {
  ok = ok || "S.posStep=3;render()"; no = no || "S.posStep=1;go('Q1')";
  return `<div class="mdim"></div><div class="msheet"><div class="grab"></div>
    <div class="mstack"><div style="text-align:center"><div class="mmut msm">Kite Coffee · Nguyễn Trãi</div><div class="mh2" style="margin-top:4px">Dùng 20.000 điểm?</div><div class="mmut" style="margin-top:6px">Cho hoá đơn 95.000đ. Sau khi dùng bạn còn 66.400 điểm.</div></div>
    <div class="mgrp"><div class="row" style="justify-content:space-between"><span class="mmut">Giảm trên hoá đơn</span><b>20.000đ</b></div></div>
    <button class="mbtn" onclick="${ok}">Đồng ý</button><button class="mbtn ghost" onclick="${no}">Từ chối</button></div></div>`;
}

/* ================= APP KHÁCH HÀNG ================= */
function appWrap(label, inner, opt) { return `<div class="devs appdev"><div class="devcol"><span class="devlabel">${label}</span>${phone(inner, opt)}</div></div>`; }
function appHome(noTab) {
  return `<div class="mscroll tab"><div class="mpad mstack">
    <div class="row" style="justify-content:space-between;margin-top:4px"><div><div class="mmut msm">Chào buổi sáng</div><div class="mh2">Trang</div></div><button class="mib">${IC.bell}</button></div>
    <div class="mcardpts"><div class="lbl">Điểm của bạn</div><div class="pts">86.400<small>điểm</small></div><div class="lbl" style="margin-top:2px">1 điểm = 1đ · dùng ở Kite và Tiktak</div><span class="exp">+1.700 điểm đang chờ · dùng được từ 12:00 hôm nay</span><button class="qbtn" onclick="go('A6')">${IC.qr}Mã</button></div>
    <button class="mband info" style="border:0;text-align:left;width:100%" onclick="go('A8')"><span class="mico p" style="width:34px;height:34px">${IC.receipt}</span><span style="flex:1"><b>Thiếu điểm cho một hoá đơn?</b><br><span class="mmut msm">Chụp hoá đơn gửi trong 7 ngày</span></span>${IC.chev}</button>
    <div class="row" style="justify-content:space-between;margin-top:6px"><span class="mh3">Ưu đãi của bạn</span><button class="lk" style="color:var(--m-brand)" onclick="go('A9')">Xem tất cả</button></div>
    <button class="ticket" onclick="go('A9')"><div class="stub kite">KITE<span style="font-weight:500">Mua 1<br>tặng 1</span></div><div class="tb2"><div class="tt">Mua 1 tặng 1 Cà phê muối</div><div class="td urg">Còn 3 ngày · đến 07/12</div></div></button>
    <button class="ticket" onclick="go('A10')"><div class="stub tk">TIKTAK<span style="font-weight:500">Quà từ<br>Tiktak</span></div><div class="tb2"><div class="tt">Day Pass miễn phí lần đầu</div><div class="td">Đến 17/12</div></div></button>
    <div class="row" style="justify-content:space-between;margin-top:6px"><span class="mh3">Thương hiệu VNGroup</span><button class="lk" style="color:var(--m-brand)" onclick="go('A12')">Xem tất cả</button></div>
    <div class="bgrid"><div class="bcard" onclick="go('A12')"><div class="art kite">Kite</div><div class="bb"><b>Kite Coffee</b><span>Tích 2%</span></div></div><div class="bcard" onclick="go('A12')"><div class="art tt">Tiktak</div><div class="bb"><b>Tiktak Co-working</b><span>Tích đến 3%</span></div></div></div>
  </div></div>${tabbar('home')}`;
}
scr({ code: 'A1', sys: 'app', grp: 'App khách hàng', name: 'Chào mừng (quét QR tại quầy)', f: ['F11'],
  notes: { why: 'Màn đầu khi khách tải app từ QR ở quầy hoặc link trong tin Zalo.', flow: ['Khách quét QR tại quầy, mở App Store hoặc Google Play, cài app.', 'Bấm "Bắt đầu bằng số điện thoại".'],
    boss: ['Một vendor tư vấn: đăng ký dưới 60 giây, chạy nhanh thì khách dễ tiếp cận.'], po: ['Một app cho cả iOS và Android, tên VNG 360.'] },
  render: () => appWrap('App khách hàng · lần đầu mở app', `<div class="mscroll edge"><div style="background:linear-gradient(160deg,#4A1673,#3D1060 55%,#24093A);color:#fff;padding:96px 24px 40px;border-radius:0 0 28px 28px">
      <div style="width:56px;height:56px;border-radius:14px;background:#E8521A;display:grid;place-items:center;font-weight:700;font-size:26px">V</div>
      <div style="font-size:30px;font-weight:700;line-height:1.2;margin-top:22px">Một app cho Kite, Tiktak và các thương hiệu VNGroup</div></div>
    <div class="mpad mstack" style="margin-top:24px">
      ${[['Tích điểm tự động', 'Đọc SĐT khi thanh toán là được cộng điểm'], ['Dùng điểm chéo', 'Tích ở Kite, dùng ở Tiktak và ngược lại'], ['Ưu đãi riêng cho bạn', 'Quà sinh nhật, quà từ các thương hiệu khác']].map(([t, d]) => `<div class="row"><span class="mico">${IC.check}</span><div><b>${t}</b><div class="mmut msm">${d}</div></div></div>`).join('')}
      <button class="mbtn" style="margin-top:18px" onclick="go('A2')">Bắt đầu bằng số điện thoại</button><div class="mmut msm" style="text-align:center">Đăng ký chưa đến 1 phút</div></div></div>`, { light: true }) });

scr({ code: 'A2', sys: 'app', grp: 'App khách hàng', name: 'Nhập SĐT', f: ['F12'],
  notes: { why: 'SĐT là tài khoản. Cũng là số khách đọc ở quầy để tích điểm.', flow: ['Nhập SĐT.', 'Bấm "Nhận mã qua Zalo".'],
    po: ['Chỉ đăng nhập bằng SĐT + OTP qua Zalo. Không có Google, nên theo quy định App Store không bắt buộc thêm Apple ID.'], wait: ['Khách không dùng Zalo chưa đăng ký được ở MVP (chưa có OTP qua SMS). Cần anh xác nhận.'], v2: ['OTP qua SMS. Đăng nhập Google, Apple ID.'] },
  render: () => appWrap('App khách hàng · đăng ký', `<div class="mscroll">${mhd('', 'A1')}<div class="mpad mstack">
    <div class="mh2">Số điện thoại của bạn</div><div class="mmut">Dùng số bạn hay đọc khi thanh toán ở Kite, Tiktak để điểm được cộng tự động.</div>
    <div class="phonebox" style="margin-top:8px"><span class="cc">+84</span><input value="${S.appPhone}"></div>
    <div class="mband info msm">Mã xác nhận gửi qua <b>&nbsp;Zalo&nbsp;</b> của số này.</div>
    <button class="mbtn" style="margin-top:8px" onclick="go('A3')">Nhận mã qua Zalo</button>
    <div class="mmut msm" style="text-align:center">Tiếp tục là bạn đồng ý Điều khoản và Chính sách dữ liệu của VNG 360</div></div></div>`) });

scr({ code: 'A3', sys: 'app', grp: 'App khách hàng', name: 'Nhập mã OTP gửi qua Zalo', f: ['F12'],
  notes: { why: 'Xác minh khách là chủ SĐT.', flow: ['Mở Zalo, xem tin của VNG 360, nhập 6 số.', 'Mã đúng: nếu SĐT đã có trong CRM thì nối luôn với hồ sơ cũ (A4).'], po: ['Mã có hiệu lực 5 phút. Gửi lại sau 60 giây. Sai 5 lần thì khoá 15 phút.'] },
  render: () => appWrap('App khách hàng · đăng ký', `<div class="mscroll">${mhd('', 'A2')}<div class="mpad mstack">
    <div class="mh2">Nhập mã 6 số</div><div class="mmut">Đã gửi qua Zalo tới ${S.appPhone}</div>
    <div class="otpc" style="margin-top:8px">${'482915'.split('').map(d => `<div class="f">${d}</div>`).join('')}</div>
    <div class="mmut msm">Gửi lại mã sau 0:45</div>
    <button class="mbtn" style="margin-top:8px" onclick="go('A4')">Xác nhận</button>
    <div class="mband warn msm" style="margin-top:8px"><span><b>Không dùng Zalo?</b> Hiện mã chỉ gửi qua Zalo. Bạn vẫn được tích điểm khi đọc SĐT ở quầy và có thể cài app sau.</span></div></div></div>`) });

scr({ code: 'A4', sys: 'app', grp: 'App khách hàng', name: 'Hoàn tất hồ sơ · quà chào mừng', f: ['F12', 'F9'],
  notes: { why: 'Hồ sơ ngắn nhất có thể. Lấy sự đồng ý nhận ưu đãi chéo ngay từ đầu.',
    flow: ['Hệ thống nhận ra khách đã có trong CRM, điền sẵn tên.', 'Khách thêm ngày sinh (để nhận quà sinh nhật).', 'Khách tự bật "Nhận ưu đãi từ thương hiệu khác" nếu muốn.', 'Bấm Hoàn tất, nhận quà chào mừng.'],
    po: ['Ô đồng ý nhận ưu đãi chéo để trống sẵn, khách tự bật (đúng yêu cầu đồng ý rõ ràng về dữ liệu cá nhân).', 'Quà chào mừng: giảm 10%, tối đa 50.000đ, dùng ở Kite hoặc Tiktak, trong 30 ngày.'] },
  render: () => appWrap('App khách hàng · đăng ký', `<div class="mscroll">${mhd('Hồ sơ', 'A3')}<div class="mpad mstack">
    <div class="mband ok msm">Bạn đã là khách của Kite và Tiktak. Chúng tôi điền sẵn thông tin, bạn kiểm tra lại nhé.</div>
    <div class="mfield"><label>Họ tên</label><input class="minp" value="Phạm Thu Trang"></div>
    <div class="mfield"><label>Ngày sinh (để nhận quà sinh nhật)</label><input class="minp" value="14/12/1995"></div>
    <button class="mcb ${S.consent.cross ? 'on' : ''}" onclick="S.consent.cross=!S.consent.cross;render()"><span class="box">${IC.check}</span><span><b>Nhận ưu đãi từ các thương hiệu khác của VNGroup</b><br><span class="mmut">Ví dụ: là khách Kite, nhận quà từ Tiktak. Tắt được bất cứ lúc nào.</span></span></button>
    <button class="mcb on"><span class="box">${IC.check}</span><span>Tôi đồng ý Điều khoản và Chính sách dữ liệu</span></button>
    <button class="mbtn" style="margin-top:8px" onclick="S.gift=true;render()">Hoàn tất</button></div></div>
    ${S.gift ? `<div class="mdim"></div><div class="msheet"><div class="grab"></div><div class="mstack" style="text-align:center"><div style="font-size:46px">🎁</div><div class="mh2">Quà chào mừng</div><div class="mmut">Giảm 10%, tối đa 50.000đ cho một hoá đơn ở Kite hoặc Tiktak. Dùng trong 30 ngày.</div>
      <div class="mband ok msm" style="text-align:left">Điểm Kite cũ của bạn đã chuyển sang: <b>&nbsp;18.200 điểm</b></div>
      <button class="mbtn" onclick="S.gift=false;go('A5')">Vào trang chủ</button></div></div>` : ''}`) });

scr({ code: 'A5', sys: 'app', grp: 'App khách hàng', name: 'Trang chủ', f: ['F13', 'F14', 'F15'],
  notes: { why: 'Khách thấy ngay điểm, điểm đang chờ, ưu đãi sắp hết hạn và các thương hiệu.',
    flow: ['Bấm "Mã" để đưa mã thành viên ở quầy (A6).', 'Bấm một ưu đãi để xem chi tiết.', '"Thiếu điểm?" để gửi ảnh hoá đơn (A8).'],
    po: ['Chưa có hạng thành viên: thẻ chỉ hiện điểm.', '"Điểm đang chờ" là điểm từ hoá đơn hôm qua, dùng được từ 12:00 sau khi file hoá đơn được nạp.'] },
  render: () => appWrap('App khách hàng · trang chủ', appHome()) });

scr({ code: 'A6', sys: 'app', grp: 'App khách hàng', name: 'Mã thành viên', f: ['F13', 'F14'],
  notes: { why: 'Khi khách không muốn đọc SĐT to ở quầy, đưa màn này cho thu ngân xem.', po: ['MVP: thu ngân đọc SĐT trên màn này và nhập vào máy. Quét QR bằng máy quầy làm khi nối iPOS (V2).'] },
  render: () => appWrap('App khách hàng · mã thành viên', `<div class="mscroll tab">${mhd('Mã thành viên', 'A5')}<div class="mpad mstack">
    <div class="qrbox">${qrSvg(220, 11)}<div style="font-size:28px;font-weight:700;letter-spacing:.04em">0912 345 678</div><div class="mmut msm">Phạm Thu Trang · 86.400 điểm</div></div>
    <div class="mband ok msm">Đọc số này cho thu ngân khi thanh toán. Điểm tự cộng, ưu đãi của bạn hiện trên máy quầy.</div></div></div>${tabbar('')}`) });

scr({ code: 'A7', sys: 'app', grp: 'App khách hàng', name: 'Lịch sử điểm', f: ['F13', 'F14'],
  notes: { why: 'Khách tự kiểm tra điểm đã được cộng đúng chưa, điểm nào sắp hết hạn.', po: ['Điểm hết hạn sau 12 tháng kể từ ngày tích. Dùng điểm thì trừ điểm cũ nhất trước.'] },
  render: () => appWrap('App khách hàng · lịch sử điểm', `<div class="mscroll tab">${mhd('Lịch sử điểm', 'A5')}
    <div class="mchips"><span class="mchip on">Tất cả</span><span class="mchip">Được cộng</span><span class="mchip">Đã dùng</span></div>
    <div class="mpad mstack" style="margin-top:12px">
    <div class="mgrp"><div class="row" style="justify-content:space-between"><span><b>Đang chờ</b><br><span class="mmut msm">Hoá đơn Kite Nguyễn Trãi 03/12 · dùng được từ 12:00 hôm nay</span></span><span class="amt-p">+1.700</span></div></div>
    <div class="mlist">
      ${[['Tích ở Tiktak Cơ sở 1', '30/11 · hoá đơn 1.200.000đ', '+12.000', 1], ['Dùng ở Tiktak Cơ sở 1', '01/12 · bạn đã bấm Đồng ý', '−30.000', 0], ['Bổ sung từ ảnh hoá đơn', '26/11 · Kite Nguyễn Trãi', '+1.280', 1], ['Chuyển điểm Kite cũ', '12/11 · từ iPOS CRM', '+18.200', 1]].map(([t, d, a, p]) => `<div class="mrow"><span class="mico ${p ? '' : 'o'}">${p ? IC.plus : IC.minus}</span><div class="tx"><div class="t1">${t}</div><div class="t2">${d}</div></div><span class="${p ? 'amt-p' : 'amt-m'}">${a}</span></div>`).join('')}
    </div>
    <div class="mmut msm">Điểm hết hạn sau 12 tháng kể từ ngày tích. Sớm nhất: 18.200 điểm hết hạn 12/11/2027.</div>
    <button class="mbtn sec" onclick="go('A8')">Thiếu điểm cho một hoá đơn?</button></div></div>${tabbar('his')}`) });

scr({ code: 'A8', sys: 'app', grp: 'App khách hàng', name: 'Bổ sung điểm bằng ảnh hoá đơn', f: ['D'],
  notes: { why: 'Khách quên đọc SĐT hoặc máy lỗi vẫn lấy lại được điểm.', flow: ['Chụp hoá đơn.', 'App đọc số hoá đơn, nơi mua, số tiền; khách kiểm tra lại.', 'Gửi. Khớp với file hoá đơn thì tự cộng; không khớp thì cửa hàng xét trong 2 ngày làm việc (M4).'],
    po: ['Gửi trong 7 ngày kể từ ngày mua, tối đa 3 yêu cầu mỗi tháng.'] },
  render: () => appWrap('App khách hàng · bổ sung điểm', `<div class="mscroll">${mhd('Bổ sung điểm', 'A7')}<div class="mpad mstack">
    ${S.a8 ? `<div style="text-align:center;padding:30px 0 10px"><span class="mico" style="width:72px;height:72px;margin:0 auto;background:#DCF3E4;color:#15803D">${IC.check}</span><div class="mh2" style="margin-top:14px">Đã gửi yêu cầu</div><div class="mmut" style="margin-top:6px">Cửa hàng chưa nạp hoá đơn ngày 03/12. Khi có, điểm sẽ được cộng tự động. Chúng tôi báo bạn qua app.</div></div><button class="mbtn" onclick="S.a8=false;go('A7')">Xong</button>`
    : `<div class="photo"><div class="receipt" style="width:170px;transform:rotate(-2deg)">KITE · CỬA HÀNG 02<br>HĐ: KCH2-031224-0188<br>03/12/2026 18:20<br>----------------<br>TỔNG: 110.000đ</div><span class="msm">Chụp lại</span></div>
    <div class="mfield"><label>Nơi mua</label><input class="minp" value="Kite · Cửa hàng 02"></div>
    <div class="row"><div class="mfield" style="flex:1"><label>Số hoá đơn</label><input class="minp" value="KCH2-031224-0188"></div><div class="mfield" style="width:130px"><label>Số tiền</label><input class="minp" value="110.000"></div></div>
    <div class="mmut msm">App đọc từ ảnh, bạn kiểm tra lại. Gửi trong 7 ngày kể từ ngày mua.</div>
    <button class="mbtn" onclick="S.a8=true;render()">Gửi yêu cầu</button>`}</div></div>`) });

scr({ code: 'A9', sys: 'app', grp: 'App khách hàng', name: 'Ưu đãi của tôi', f: ['F8', 'F9'],
  notes: { why: 'Mọi ưu đãi khách đang có, của Kite, Tiktak và quà chéo, xếp theo hạn dùng.', po: ['Không có mã để nhớ: dùng bằng cách đọc SĐT ở quầy.'] },
  render: () => appWrap('App khách hàng · ưu đãi', `<div class="mscroll tab"><div class="mhd"><h1 style="text-align:left">Ưu đãi của tôi</h1></div>
    <div class="mchips"><span class="mchip on">Tất cả (4)</span><span class="mchip">Kite</span><span class="mchip">Tiktak</span><span class="mchip">Đã dùng</span></div>
    <div class="mpad mstack" style="margin-top:12px">
      <button class="ticket"><div class="stub kite">KITE<span style="font-weight:500">Mua 1<br>tặng 1</span></div><div class="tb2"><div class="tt">Mua 1 tặng 1 Cà phê muối</div><div class="ts">Hoá đơn có 1 Cà phê muối</div><div class="td urg">Còn 3 ngày · đến 07/12</div></div></button>
      <button class="ticket" onclick="go('A10')"><div class="stub tk">TIKTAK<span style="font-weight:500">Quà từ<br>Tiktak</span></div><div class="tb2"><div class="tt">Day Pass miễn phí lần đầu</div><div class="ts">Dành cho khách Kite</div><div class="td">Đến 17/12</div></div></button>
      <button class="ticket"><div class="stub vng">VNG 360<span style="font-weight:500">−10%</span></div><div class="tb2"><div class="tt">Quà chào mừng giảm 10%</div><div class="ts">Tối đa 50.000đ · Kite hoặc Tiktak</div><div class="td">Đến 12/12</div></div></button>
      <button class="ticket" style="opacity:.6"><div class="stub kite">KITE<span style="font-weight:500">Sinh nhật</span></div><div class="tb2"><div class="tt">Tặng 1 đồ uống size L</div><div class="ts">Dùng từ 07/12 đến 31/12</div><div class="td">Chưa tới ngày dùng</div></div></button>
    </div></div>${tabbar('vc')}`) });

scr({ code: 'A10', sys: 'app', grp: 'App khách hàng', name: 'Chi tiết ưu đãi chéo', f: ['F9'],
  notes: { why: 'Khách Kite nhận quà từ Tiktak: hiểu vì sao nhận được và dùng ở đâu.', po: ['Ghi rõ vì sao khách nhận được ưu đãi và cách tắt, để khách không thấy bị làm phiền.'] },
  render: () => appWrap('App khách hàng · ưu đãi chéo', `<div class="mscroll edge"><div class="art tt" style="height:220px;flex-direction:column;gap:6px"><span style="font-size:13px;opacity:.9">Quà từ</span><span style="font-size:30px">Tiktak Co-working</span></div>
    <button class="mib" style="position:absolute;left:16px;top:56px;background:#fff" onclick="go('A9')">${IC.back}</button>
    <div class="mpad mstack" style="margin-top:18px">
      <div class="mh2">Day Pass miễn phí lần đầu</div><div class="mmut">Một ngày làm việc tại Tiktak, gồm chỗ ngồi, wifi, nước.</div>
      <div class="mlist">${[['Dùng đến', '17/12/2026'], ['Điều kiện', 'Lần đầu đến Tiktak'], ['Cách dùng', 'Đọc SĐT ở quầy Tiktak'], ['Dùng tại', 'Tiktak Cơ sở 1, Cơ sở 2']].map(([k, v]) => `<div class="mrow"><div class="tx"><div class="t2">${k}</div><div class="t1">${v}</div></div></div>`).join('')}</div>
      <button class="mbtn">Đặt chỗ trước</button>
      <div class="mband info msm"><span><b>Vì sao tôi nhận được?</b> Bạn đã bật "Nhận ưu đãi từ các thương hiệu khác của VNGroup". Tắt trong Tài khoản.</span></div></div></div>`) });

scr({ code: 'A11', sys: 'app', grp: 'App khách hàng', name: 'Đồng ý dùng điểm tại quầy', f: ['F14'],
  notes: { why: 'Khách tự xác nhận mỗi lần dùng điểm. Xem cùng máy quầy ở Q2.', flow: ['Thu ngân gửi yêu cầu từ máy quầy.', 'App hiện yêu cầu, khách bấm Đồng ý hoặc Từ chối.'], po: ['Không cần mã PIN ở MVP.'] },
  render: () => appWrap('App khách hàng · thu ngân gửi yêu cầu dùng điểm', appHome() + (S.a11 ? `<div class="push" onclick="S.a11=0;render()"><span class="pi">V</span><div><b>VNG 360</b><p>Đã dùng 20.000 điểm tại Kite Nguyễn Trãi. Còn 66.400 điểm.</p></div></div>` : consentSheet("S.a11=1;render()", "go('A5')"))) });

scr({ code: 'A12', sys: 'app', grp: 'App khách hàng', name: 'Thương hiệu VNGroup', f: ['F15'],
  notes: { why: 'Giới thiệu các thương hiệu của tập đoàn, để khách biết điểm dùng được ở đâu. Nội dung sửa ở web (M5).' },
  render: () => appWrap('App khách hàng · thương hiệu', `<div class="mscroll tab"><div class="mhd"><h1 style="text-align:left">Thương hiệu VNGroup</h1></div><div class="mpad mstack">
    ${[['kite', 'Kite Coffee', 'Tích 2% · dùng điểm', '3 cửa hàng · 7:00–22:00'], ['tt', 'Tiktak Co-working', 'Tích 3% dịch vụ lẻ, 1% gói tháng · dùng điểm', '2 cơ sở · đặt chỗ, phòng họp'], ['resort', 'Resort', 'Chưa tích điểm', 'Đặt phòng trên web']].map(([c, n, a, b]) => `<div class="bcard" style="cursor:default"><div class="art ${c}" style="height:110px">${n}</div><div class="bb"><b>${n}</b><span>${a}</span><br><span>${b}</span></div></div>`).join('')}
  </div></div>${tabbar('br')}`) });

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
  document.body.classList.add('p-' + P);
  if (P === 'mem' && window.innerWidth < 600) document.body.classList.add('mobile');
  S.notes = P !== 'index' && !document.body.classList.contains('mobile');
  document.body.classList.toggle('notes-on', S.notes);
  const h = decodeURIComponent(location.hash.slice(1));
  S.cur = local().some(s => s.code === h) ? h : DEFAULT[P];
  S.jr = 0;
  if (P === 'mem') syncJourney(S.cur);
  render();
}
window.addEventListener('resize', () => { if (P === 'mem') document.body.classList.toggle('mobile', window.innerWidth < 600); render(); });
window.addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && h !== S.cur && findScr(h) && prodOf(h) === P) go(h); });
start();
