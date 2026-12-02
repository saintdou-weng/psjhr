/* PSJHR 生產獎金試算 v1.0（2026-12-02）
   Paul 12/02：生產、裁剪、倉庫、樣品、成品獎金在 PSJHR 開分頁作模擬試算——照《生產獎金辦法》(2020.06)，
   %、獎金金額、倍數都可調、可新增刪除編輯、存雲端、匯入匯出；PSJERP／生產平台提供各單位效率，PSJHR 依每位員工的達標試算，
   小計總計、可篩選、有歷史；真實發放用 Excel／PDF／JPG 匯入比對；以前的獎金記錄（HRA-PAY 2020–2023 各組發放）當歷史參考；
   車縫以前有沒有達標也列出來參考。要有摘要跟核可（同 HRA-PAY）。
   ・效率來源：生產平台日報（VRTPeople.effHistory：車縫各線、裁剪、品管）；出勤：PSJHR 打卡（沒打卡＝缺勤 8 小時）。
   ・核可：照 HRA-PAY 的流程——實際發放在 HRA-PAY「加班／獎金」匯入後送審、群組審查、Paul 核可；這裡讀 HRA-PAY 的核可狀態並排比對，不另外送審。
   ・資料（規則、每月試算、實發匯入）跟著「網頁編輯」一起上雲端（EDITS，ds=__bonus），程式裡不放任何員工資料。 */
(function () {
  'use strict';
  if (typeof RENDER === 'undefined' || RENDER.bonus) return;
  const K = 'bonus';
  Object.assign(T, {
    bonus: ['生產獎金試算', 'Production bonus', 'ប្រាក់រង្វាន់ផលិតកម្ម'],
    sub_bonus: ['依《生產獎金辦法》逐人試算：車縫各線、裁剪、品管、機修看效率，包裝、整燙跟車縫走，倉庫、樣品、成品先手填達成率；%、金額、倍數、請假扣減都可改；摘要、HRA-PAY 核可狀態、實發比對、歷史。', 'Per-person bonus simulation by the production bonus policy; editable rules; summary, HRA-PAY approval status, actual vs simulated, history.']
  });
  const L = (z, e) => tt(z, e);
  const DEF = () => ({
    v: 2, at: '',
    units: [
      { k: 'garment', zh: '成衣組（車縫）', src: 'sew', lines: '', T: 45, A: 15, S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '2020.06 辦法：45% 起 $15，每多 5% 加 $5' },
      { k: 'apron', zh: '圍裙組', src: 'sew', lines: 'L9,L10', T: 65, A: 15, S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '65% 起 $15，每多 5% 加 $5' },
      { k: 'napkin', zh: '餐巾桌布組', src: 'none', lines: 'L11', T: '', A: '', S: '', D: '', T2: '', A2: '', ded: 'sew', note: '個人計件，不算達標獎金' },
      { k: 'cut', zh: '裁剪', src: 'cut', lines: '', T: 55, A: 15, S: 5, D: 5, T2: 65, A2: 30, ded: 'cut', note: '55% 起 $15；65% 起 $30，之後每 5% 加 $5。2022.09 起：只除「有布可裁」的天數' },
      { k: 'qc', zh: '品管', src: 'lines', lines: '', T: 45, A: 15, S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '依負責組車縫效率（以前有發 QC 獎金）' },
      { k: 'mech', zh: '機修', src: 'lines', lines: '', T: 45, A: 15, S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '辦法：機修領負責區平均' },
      { k: 'pack', zh: '包裝', src: 'lines', lines: '', T: 45, A: 15, S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '效率跟車縫走（負責組，沒有就全廠車縫平均）；以前有發包裝組獎金' },
      { k: 'iron', zh: '整燙', src: 'lines', lines: '', T: 45, A: 15, S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '效率跟車縫走（負責組，沒有就全廠車縫平均）' },
      { k: 'wh', zh: '倉庫', src: 'manual', lines: '', T: '', A: '', S: '', D: '', T2: '', A2: '', ded: 'sew', note: '算法待定（搬櫃數等資料）' },
      { k: 'sample', zh: '樣品', src: 'manual', lines: '', T: '', A: '', S: '', D: '', T2: '', A2: '', ded: 'sew', note: '算法待定（以前有發樣品組獎金）' },
      { k: 'fg', zh: '成品', src: 'manual', lines: '', T: '', A: '', S: '', D: '', T2: '', A2: '', ded: 'sew', note: '算法待定' }
    ],
    roles: { member: 1, asst: 2, lead: 3, sup: 3.5 },
    ded: { sew: '8:90,16:80,24:50,9999:0', cutDays: 3 },
    hrs: 8
  });
  const RL = { member: ['組員', 'Member'], asst: ['助理', 'Assistant'], lead: ['組長', 'Leader'], sup: ['大組長／主管', 'Supervisor'] };
  const SRC = { sew: ['車縫線效率', 'Line efficiency'], cut: ['裁剪日報', 'Cutting report'], lines: ['負責組平均', 'Lines served'], manual: ['手填達成率', 'Manual %'], none: ['不發', 'None'] };
  const BS = window.BONUS_ST = { ym: '', tab: 'sim', run: null, busy: '', f: { u: '', r: '', hit: '', q: '' }, appr: null, apprAt: 0, sewY: null, edit: null };
  /* v2（12/02 晚 Paul：包裝、整燙效率跟車縫走）：舊設定裡還是預設「手填」的包裝、整燙改成跟車縫 */
  function migrate(c) { if (!c || (c.v || 1) >= 2) return false; const d = DEF(); ['pack', 'iron'].forEach(k => { const u = c.units.find(x => x.k === k), du = d.units.find(x => x.k === k); if (u && u.src === 'manual' && (u.T === '' || u.T == null)) Object.assign(u, du); }); c.v = 2; return true; }
  const B = () => { DB.bonus = DB.bonus || {}; if (!DB.bonus.cfg) DB.bonus.cfg = DEF(); if (migrate(DB.bonus.cfg) && DB.bonus.cfg.at) setTimeout(() => touch('cfg'), 0); DB.bonus.runs = DB.bonus.runs || {}; DB.bonus.act = DB.bonus.act || {}; DB.bonus.man = DB.bonus.man || {}; return DB.bonus; };
  const cfg = () => B().cfg;
  const n = v => (v === '' || v == null || !isFinite(+v)) ? null : +v;
  const $m = v => v == null || !isFinite(v) ? '—' : '$' + fmt(v, v % 1 ? 2 : 0);
  const pc = v => v == null || !isFinite(v) ? '—' : (+v).toFixed(1) + '%';
  const prevYm = ym => { const [y, m] = ym.split('-').map(Number); return m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0'); };
  const lastDay = ym => { const [y, m] = ym.split('-').map(Number); return ym + '-' + String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0'); };
  function touch(rk) { const b = B(); const o = rk === 'cfg' ? b.cfg : rk.startsWith('run:') ? b.runs[rk.slice(4)] : rk.startsWith('act:') ? b.act[rk.slice(4)] : rk.startsWith('man:') ? b.man[rk.slice(4)] : null; if (o) o.at = nowStamp(); DB.sys = DB.sys || {}; DB.sys.edits = Object.assign(DB.sys.edits || {}, { dirty: true, at: nowStamp() }); persist(); try { if (cloudReady()) cloudSync(false); } catch (e) {} }
  window.bonusRows = function () { const b = DB.bonus || {}; const out = []; if (b.cfg && b.cfg.at) out.push({ ds: '__bonus', rk: 'cfg', at: b.cfg.at, data: JSON.stringify(b.cfg) }); ['runs', 'act', 'man'].forEach(g => Object.entries(b[g] || {}).forEach(([ym, o]) => { if (o && o.at) out.push({ ds: '__bonus', rk: { runs: 'run:', act: 'act:', man: 'man:' }[g] + ym, at: o.at, data: JSON.stringify(o) }); })); return out; };
  window.bonusPull = function (o) { let e; try { e = JSON.parse(o.data); } catch (x) { return; } if (!e) return; const b = B(); const rk = String(o.rk || ''); const merge = (cur, set) => { if (!cur || String(cur.at || '') < String(e.at || '')) set(e); };
    if (rk === 'cfg') merge(b.cfg && b.cfg.at ? b.cfg : null, v => b.cfg = v); else { const [p, ym] = rk.split(':'); const g = { run: 'runs', act: 'act', man: 'man' }[p]; if (g && ym) merge(b[g][ym], v => b[g][ym] = v); } };

  /* ── 生產平台（效率、員工、出勤）── */
  let PP = null;
  function loadP() { if (window.VRTPeople) return Promise.resolve(window.VRTPeople); if (PP) return PP; const ld = s => new Promise((res, rej) => { const x = document.createElement('script'); x.src = s; x.onload = res; x.onerror = () => rej(new Error(s)); document.head.appendChild(x); });
    PP = (async () => { if (!window.VRT_DEPLOY_CONFIG) { try { await ld('../vrt-prod/vrt-deploy-config.js?v=4.25.0'); } catch (e) {} } await ld('../vrt-prod/vrt-people-v1.js?v=2.1.3'); return window.VRTPeople; })(); return PP; }
  const inLines = (l, s) => String(s || '').toUpperCase().split(/[\s,，、;]+/).filter(Boolean).map(x => { const m = x.match(/(\d{1,2})/); return m ? 'L' + (+m[1]) : x; }).includes(l);
  function unitOf(p, P, map) { const C = cfg().units, d = P.deptOf(p, map), s = [p.grp, p.pos, p.dept].join(' '), has = k => C.some(u => u.k === k);
    if (d === 'sew') { const l = P.lineOf(p); const u = C.find(u => u.src === 'sew' && u.lines && l && inLines(l, u.lines)) || C.find(u => u.k !== 'napkin' && u.src !== 'none' && u.lines && l && inLines(l, u.lines)) || C.find(u => u.k === 'napkin' && l && inLines(l, u.lines)); return u ? u.k : 'garment'; }
    if (d === 'cut') return 'cut'; if (d === 'qc') return 'qc'; if (d === 'mnt') return 'mech';
    if (d === 'fg') return /IRON|PRESS|整燙|燙/i.test(s) && has('iron') ? 'iron' : /PACK|包裝/i.test(s) ? 'pack' : 'fg';
    if (d === 'marker' && /SAMPLE|樣品|樣衣/i.test(s)) return 'sample'; if (d === 'fabric' || d === 'trim') return 'wh'; return ''; }
  function ladder(u, e) { const T0 = n(u.T), A = n(u.A), S = n(u.S) || 5, D = n(u.D) || 0, T2 = n(u.T2), A2 = n(u.A2); if (e == null || T0 == null || A == null || e < T0) return 0; if (T2 != null && A2 != null && e >= T2) return A2 + D * Math.floor((e - T2) / S); return A + D * Math.floor((e - T0) / S); }
  function dedSew(h) { const tb = String(cfg().ded.sew || '').split(',').map(x => x.split(':').map(Number)).filter(x => x.length === 2 && isFinite(x[0])).sort((a, b) => a[0] - b[0]); if (!h) return 1; for (const [lim, f] of tb) if (h <= lim) return f / 100; return 0; }
  const avgM = (M, a, b) => { if (!M) return null; let s = 0, c = 0; M.forEach((x, d) => { if (d >= a && d <= b && x.eff != null) { s += x.eff > 1.5 ? x.eff : x.eff * 100; c++; } }); return c ? s / c : null; };
  async function compute(ym) {
    BS.busy = L('讀生產日報與員工…', 'Loading…'); rerender();
    const P = await loadP(); await P.loadCloud(); const HR = await P.loadHR(), map = P.groupMap(); const a = ym + '-01', b = lastDay(ym);
    const H = await P.effHistory(a, b); const C = cfg(), U = Object.fromEntries(C.units.map(u => [u.k, u]));
    const lineE = l => avgM(H.sew.get(l), a, b), facE = avgM(H.fac, a, b), cutE = avgM(H.cut, a, b);
    const workDays = [...new Set([...H.fac.keys(), ...H.cut.keys()])].filter(d => d >= a && d <= b);
    const man = (B().man[ym] || {}).v || {};
    /* 出勤檔（PSJHR 打卡）有涵蓋到的工作天才算缺勤；沒涵蓋的天不算 */
    const FS = (HR.files || []).filter(f => f.r && f.r[0]); const CD = workDays.filter(d => FS.some(f => f.r[0] <= d && d <= (f.r[1] || f.r[0]))); const covD = () => CD;
    const ppl = (HR.people || []).filter(p => !P.activeOn || P.activeOn(p, b) || P.activeOn(p, a)); const rows = []; let i = 0;
    for (const p of ppl) {
      const uk = unitOf(p, P, map); if (!uk || !U[uk]) continue; const u = U[uk]; const role = P.roleOf(p); const ln = P.lineOf(p);
      let e = null, src = '';
      if (u.src === 'sew') { e = ln ? lineE(ln) : null; if (e == null && role !== 'member') { e = facE; src = L('全廠', 'factory'); } else src = ln; }
      else if (u.src === 'cut') { e = cutE; src = L('裁剪日報', 'cutting'); }
      else if (u.src === 'lines') { const ls = (P.linesFor && P.linesFor(p.id, b)) || (ln ? [ln] : []); const v = ls.map(lineE).filter(x => x != null); e = v.length ? v.reduce((s, x) => s + x, 0) / v.length : facE; src = ls.length ? ls.join(',') : L('全廠', 'factory'); }
      else if (u.src === 'manual') { e = n(man[uk]); src = L('手填', 'manual'); }
            if (++i % 15 === 0) { BS.busy = L('計算中 ', 'Computing ') + i + '/' + ppl.length; const el = document.getElementById('bsBusy'); if (el) el.textContent = BS.busy; await new Promise(r => setTimeout(r, 0)); }
      let pres = null; try { if (CD.length) { const at = await P.attRange(p.id, a, b); pres = new Set(at.filter(([d, o]) => o && (o.tin || o.tout || o.hrs > 0)).map(x => x[0])); } } catch (_) {}
      const base = u.src === 'none' ? 0 : ladder(u, e); const mult = n(C.roles[role]) || 1;
      rows.push({ id: String(p.id), u: uk, g: p.grp || '', r: role, s: src, e: e == null ? null : Math.round(e * 10) / 10, b: base, m: mult, d: null, f: 1, a: 0, _p: pres });
    }
    /* 有日報但多數人沒打卡的日子（星期日加班、假日）不算工作天 */
    const withP = rows.filter(x => x._p); const WD = CD.filter(d => withP.length && withP.filter(x => x._p.has(d)).length >= withP.length * 0.5);
    rows.forEach(x => { if (x._p) { x.d = WD.filter(d => !x._p.has(d)).length; const u = U[x.u]; x.f = u.ded === 'cut' ? (x.d >= (n(C.ded.cutDays) || 3) ? 0 : 1) : dedSew(x.d * (n(C.hrs) || 8)); } x.a = Math.round(x.b * x.m * x.f * 100) / 100; delete x._p; });
    BS.run = { ym, at: nowStamp(), rows, wd: workDays.length, cov: WD.length, fac: facE, cut: cutE, saved: false }; BS.busy = ''; rerender();
  }
  const nameOf = id => { try { const e = typeof emp === 'function' ? emp(id) : null; return e ? (e.name || e.name_en || '') : ''; } catch (_) { return ''; } };
  /* ── HRA-PAY：核可狀態＋各組實發（2020 起） ── */
  async function loadAppr(force) { if (BS.appr && !force && Date.now() - BS.apprAt < 5 * 60e3) return; try { const j = await fetch(HP_URL + '?action=approvalStatus&module=bonus').then(r => r.json()); const d = j.data || j; const m = {}; (d.records || []).forEach(r => { if (!r.module || r.module === 'bonus') m[r.period] = r; }); BS.appr = m; BS.apprAt = Date.now(); if (CUR === K) rerender(); } catch (e) { BS.appr = BS.appr || {}; } }
  const apprOf = ym => { const a = (BS.appr || {})[ym]; if (!a) return ['none', L('HRA-PAY 還沒送審', 'Not submitted in HRA-PAY')]; const s = String(a.status || ''); if (/已核可|approved/.test(s) || a.code === 'approved') return ['ok', '✅ ' + L('已核可', 'Approved')]; if (/退件|rejected/.test(s)) return ['crit', '❌ ' + L('已退件', 'Rejected')]; if (/退回|returned/.test(s)) return ['crit', '↩ ' + L('已退回', 'Returned')]; if (/待核可|verified/.test(s)) return ['warn', '🟡 ' + L('待 Paul 核可', 'Awaiting approval')]; return ['warn', '🟡 ' + L('群組審查中', 'In review')]; };
  /* HRA-PAY 加班／獎金的「生產獎金」各組列（自己讀，只留 type=bonus；本機快取，有變的桶才重抓） */
  let HPB = null, HPL = null;
  function loadHP() { if (HPL) return HPL; HPL = (async () => { const C = B()._hp || (B()._hp = { h: {}, r: {} }); try { const m = await fetch(HP_URL + '?action=smartManifest&tool=hrpay_ot_bonus').then(r => r.json()); const hs = (m.data || m).hashes || {}; let ch = 0;
      Object.keys(C.h).forEach(k => { if (!(k in hs)) { delete C.h[k]; delete C.r[k]; ch++; } });
      const todo = Object.keys(hs).filter(k => /^m:\d{4}-\d{2}/.test(k) && C.h[k] !== hs[k]); let i = 0;
      await Promise.all(Array.from({ length: 8 }, async () => { while (i < todo.length) { const k = todo[i++]; try { const j = await fetch(HP_URL + '?action=smartBucket&tool=hrpay_ot_bonus&bucket=' + encodeURIComponent(k)).then(r => r.json()); const recs = ((j.data || j).records || []).map(x => x.row || x).filter(r => r && r.type === 'bonus' && !r._deleted && r.deleted !== true).map(r => ({ year: r.year, month: r.month, dept: r.dept, ppl: r.ppl, expense: r.expense, src: r.src, _bk: k.slice(2, 9) })); C.r[k] = recs; C.h[k] = hs[k]; ch++; if (ch % 10 === 0 && CUR === K && BS.tab === 'hist') rerender(); } catch (_) {} } }));
      if (ch) persist(); } catch (_) {} HPB = true; if (CUR === K) rerender(); return HPB; })(); return HPL; }
  const hpBonus = () => { loadHP(); const C = (DB.bonus || {})._hp; return C ? Object.values(C.r || {}).flat() : []; };
  const hpYm = o => (o.year && o.month) ? o.year + '-' + String(o.month).padStart(2, '0') : String(o._bk || '');

  /* ── 畫面 ── */
  function render() {
    B(); if (!BS.ym) { const d = new Date(TODAY); d.setMonth(d.getMonth() - 1); BS.ym = ymd(d).slice(0, 7); } loadAppr();
    const tabs = [['sim', '🧮 ' + L('試算＋摘要', 'Simulation & summary')], ['cmp', '⚖️ ' + L('實發比對', 'Actual vs simulated')], ['hist', '🗂️ ' + L('歷史', 'History')], ['rules', '⚙️ ' + L('規則設定', 'Rules')]];
    let h = pageHead(K, `<a class="btn sm" href="https://saintdou-weng.github.io/ac-hra-pay/ot_bonus.html" target="_blank" rel="noopener">💼 ${L('HRA-PAY 送審／核可 ↗', 'HRA-PAY approval ↗')}</a>`);
    h += `<div class="seg" style="margin:6px 0 10px">${tabs.map(([k, l]) => `<button class="${BS.tab === k ? 'on' : ''}" onclick="BONUS_ST.tab='${k}';rerender()">${l}</button>`).join('')}</div>`;
    h += `<div class="panel" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px">📅 <b>${L('月份', 'Month')}</b> <input class="inp" type="month" value="${esc(BS.ym)}" onchange="bonusYm(this.value)"> <span class="st ${apprOf(BS.ym)[0]}">${esc(apprOf(BS.ym)[1])}</span>${BS.busy ? ` <span class="small muted" id="bsBusy">⏳ ${esc(BS.busy)}</span>` : ''}</div>`;
    return h + ({ sim: vSim, cmp: vCmp, hist: vHist, rules: vRules }[BS.tab] || vSim)();
  }
  RENDER[K] = render;
  window.bonusYm = v => { if (!v) return; BS.ym = v; BS.run = null; rerender(); };
  const curRun = () => BS.run && BS.run.ym === BS.ym ? BS.run : (B().runs[BS.ym] ? Object.assign({ saved: true }, B().runs[BS.ym]) : null);
  function unitSum(rows) { const C = cfg(); return C.units.map(u => { const r = rows.filter(x => x.u === u.k); return { u, n: r.length, hit: r.filter(x => x.b > 0).length, amt: r.reduce((s, x) => s + x.a, 0), e: r.length ? (r.find(x => x.e != null) || {}).e : null }; }).filter(x => x.n); }
  function vSim() {
    const R = curRun(); const man = (B().man[BS.ym] || {}).v || {};
    const manU = cfg().units.filter(u => u.src === 'manual');
    let h = `<div class="panel" style="margin-bottom:10px"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn pri" ${BS.busy ? 'disabled' : ''} onclick="bonusCalc()">🧮 ${L('計算這個月', 'Compute month')}</button>${R && !R.saved ? `<button class="btn" onclick="bonusSave()">💾 ${L('存為這個月試算（上雲端）', 'Save run')}</button>` : ''}${R ? `<button class="btn" onclick="bonusX()">⬇ Excel</button>` : ''}</div>
      ${manU.length ? `<div class="small" style="margin-top:8px">✍️ ${L('算法待定的單位，先手填這個月的達成率 %（空白＝不算）：', 'Manual achievement % for units without a formula:')} ${manU.map(u => `<label style="margin-right:8px">${esc(u.zh)} <input class="inp" style="width:70px" type="number" step="0.1" value="${esc(man[u.k] ?? '')}" onchange="bonusMan('${u.k}',this.value)"></label>`).join('')}</div>` : ''}</div>`;
    if (!R) return h + `<div class="note">${L('按「計算這個月」：讀生產平台日報的各線、裁剪效率和 PSJHR 打卡，照規則逐人算。第一次約 1–2 分鐘。', 'Press Compute to read efficiency and attendance and simulate per person.')}</div>`;
    const rows = R.rows, tot = rows.reduce((s, x) => s + x.a, 0), hit = rows.filter(x => x.a > 0).length;
    const pr = B().runs[prevYm(BS.ym)], prT = pr ? pr.rows.reduce((s, x) => s + x.a, 0) : null;
    const hp = hpBonus().filter(o => hpYm(o) === BS.ym), hpT = hp.reduce((s, o) => s + (+o.expense || 0), 0), hpN = hp.reduce((s, o) => s + (+o.ppl || 0), 0);
    const ap = apprOf(BS.ym);
    /* 摘要卡（同 HRA-PAY 摘要：期間、人數、金額、各單位、比上月、核可） */
    h += `<div class="panel" style="border-left:4px solid var(--accent,#c9a227);margin-bottom:10px"><b>📋 ${L('摘要', 'Summary')} · ${esc(BS.ym)} ${L('生產獎金', 'production bonus')}</b> ${R.saved ? `<span class="st ok">💾 ${L('已存', 'saved')} ${esc(R.at || '')}</span>` : `<span class="st warn">${L('未存', 'not saved')}</span>`}
      <div class="small" style="line-height:1.9;margin-top:4px">👥 ${L('列入試算', 'Included')} <b>${fmt(rows.length)}</b> ${L('人', '')}・🎯 ${L('有獎金', 'Earning')} <b>${fmt(hit)}</b> ${L('人', '')}・💵 ${L('試算總額', 'Total')} <b>${$m(tot)}</b>${prT != null ? `・${L('比上月', 'vs last month')} ${tot >= prT ? '▲' : '▼'}${$m(Math.abs(tot - prT))}` : ''}<br>
      🏭 ${L('工作天', 'Working days')} ${R.wd}${R.cov != null && R.cov < R.wd ? `（${L('有打卡資料', 'with attendance')} ${R.cov}）` : ''}・🧵 ${L('全廠車縫均', 'Factory sewing avg')} ${pc(R.fac)}・✂️ ${L('裁剪均', 'Cutting avg')} ${pc(R.cut)}<br>
      💼 HRA-PAY：${hp.length ? `${L('實發', 'actual')} <b>${$m(hpT)}</b>（${fmt(hpN)} ${L('人', 'ppl')}）・${L('差額', 'diff')} ${$m(tot - hpT)}` : L('這個月還沒匯入實發', 'no actual imported yet')}・<span class="st ${ap[0]}">${esc(ap[1])}</span></div></div>`;
    const US = unitSum(rows);
    h += `<div class="kpis">${US.map(x => `<div class="kpi" style="cursor:pointer;${BS.f.u === x.u.k ? 'outline:2px solid var(--accent,#c9a227)' : ''}" onclick="bonusF('u','${BS.f.u === x.u.k ? '' : x.u.k}')"><div class="l">${esc(x.u.zh)}</div><div class="v num">${$m(x.amt)}</div><div class="d">${fmt(x.hit)}/${fmt(x.n)} ${L('人有獎金', 'earning')}</div></div>`).join('')}</div>`;
    const q = BS.f.q.toUpperCase(); const F = rows.filter(x => (!BS.f.u || x.u === BS.f.u) && (!BS.f.r || x.r === BS.f.r) && (!BS.f.hit || (BS.f.hit === 'y' ? x.a > 0 : x.a <= 0)) && (!q || (x.id + ' ' + nameOf(x.id) + ' ' + x.g).toUpperCase().includes(q)));
    h += `<div class="panel" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:10px 0"><input class="inp" placeholder="🔍 ${L('工號／姓名／組別', 'ID / name / group')}" value="${esc(BS.f.q)}" onchange="bonusF('q',this.value)">
      <select class="inp" onchange="bonusF('u',this.value)"><option value="">${L('全部單位', 'All units')}</option>${cfg().units.map(u => `<option value="${u.k}" ${BS.f.u === u.k ? 'selected' : ''}>${esc(u.zh)}</option>`).join('')}</select>
      <select class="inp" onchange="bonusF('r',this.value)"><option value="">${L('全部職務', 'All roles')}</option>${Object.keys(RL).map(r => `<option value="${r}" ${BS.f.r === r ? 'selected' : ''}>${esc(L(...RL[r]))}</option>`).join('')}</select>
      <div class="seg">${[['', L('全部', 'All')], ['y', L('有獎金', 'Earning')], ['n', L('沒有', 'None')]].map(([v, l]) => `<button class="${BS.f.hit === v ? 'on' : ''}" onclick="bonusF('hit','${v}')">${l}</button>`).join('')}</div><span class="small muted">${fmt(F.length)} ${L('人', 'ppl')} · ${$m(F.reduce((s, x) => s + x.a, 0))}</span></div>`;
    const G = new Map(); F.forEach(x => { const k = x.u + '|' + (x.g || '—'); if (!G.has(k)) G.set(k, []); G.get(k).push(x); });
    const UN = Object.fromEntries(cfg().units.map(u => [u.k, u]));
    h += `<div class="tbl-wrap"><table class="t"><thead><tr><th>${L('工號', 'ID')}</th><th>${L('姓名', 'Name')}</th><th>${L('職務', 'Role')}</th><th>${L('效率來源', 'Basis')}</th><th class="r">${L('效率', 'Eff.')}</th><th class="r">${L('基本', 'Base')}</th><th class="r">${L('倍數', '×')}</th><th class="r">${L('缺勤天', 'Absent d')}</th><th class="r">${L('扣減後', 'After leave')}</th><th class="r">${L('試算', 'Amount')}</th></tr></thead><tbody>`;
    [...G.entries()].sort((a, b) => cfg().units.findIndex(u => u.k === a[1][0].u) - cfg().units.findIndex(u => u.k === b[1][0].u) || a[0].localeCompare(b[0], undefined, { numeric: true })).forEach(([k, a]) => {
      const u = UN[a[0].u] || { zh: a[0].u }; a.sort((x, y) => y.a - x.a || String(x.id).localeCompare(String(y.id), undefined, { numeric: true }));
      h += `<tr style="background:var(--surface2,#f5f5f5)"><td colspan="9"><b>${esc(u.zh)} · ${esc(a[0].g || '—')}</b> <span class="small muted">${a.length} ${L('人', 'ppl')}</span></td><td class="r"><b>${$m(a.reduce((s, x) => s + x.a, 0))}</b></td></tr>`;
      a.forEach(x => { h += `<tr style="cursor:pointer" onclick="openEmp('${esc(x.id)}')"><td class="mono">${esc(x.id)}</td><td>${esc(nameOf(x.id))}</td><td class="small">${esc(L(...(RL[x.r] || RL.member)))}</td><td class="small">${esc(x.s || '')}</td><td class="r num">${pc(x.e)}</td><td class="r num">${x.b ? $m(x.b) : '—'}</td><td class="r num">${x.m}</td><td class="r num">${x.d == null ? '<span class="muted" title="' + esc(L('出勤檔沒涵蓋整個月', 'attendance not covering month')) + '">?</span>' : x.d || '—'}</td><td class="r num">${x.f < 1 ? Math.round(x.f * 100) + '%' : '—'}</td><td class="r num"><b>${x.a ? $m(x.a) : '—'}</b></td></tr>`; });
    });
    h += `<tr><td colspan="9"><b>${L('總計', 'Total')}</b></td><td class="r"><b>${$m(F.reduce((s, x) => s + x.a, 0))}</b></td></tr></tbody></table></div>`;
    h += `<p class="small muted" style="margin-top:8px">${L('效率是推算值：車工＝自己那條線的月平均；組長、大組長沒有線就用全廠；品管、機修＝負責組平均；裁剪＝裁剪日報有資料的天數平均（2022.09 起規定）。倍數照辦法（助理 ×2、組長 ×3、大組長 ×3.5，辦法原文是「區平均」×倍數）。缺勤＝工作天沒打卡，每天算 8 小時；車縫扣減 8h→90%、9–16h→80%、17–24h→50%、超過→取消；裁剪缺勤滿 3 天取消。規則都在「規則設定」可改。', 'Estimates. Rules editable under Rules.')}</p>`;
    return h;
  }
  window.bonusF = (k, v) => { BS.f[k] = v; rerender(); };
  window.bonusMan = (u, v) => { const b = B(); const o = b.man[BS.ym] || (b.man[BS.ym] = { v: {} }); if (v === '') delete o.v[u]; else o.v[u] = +v; touch('man:' + BS.ym); };
  window.bonusCalc = () => { compute(BS.ym).catch(e => { BS.busy = ''; toast('❌ ' + (e.message || e)); rerender(); }); };
  window.bonusSave = () => { const R = BS.run; if (!R) return; const b = B(); b.runs[R.ym] = { ym: R.ym, rows: R.rows, wd: R.wd, fac: R.fac, cut: R.cut, cfgAt: cfg().at || '', at: '' }; touch('run:' + R.ym); BS.run.saved = true; toast(L('已存這個月試算 ✅', 'Saved ✅')); rerender(); };
  window.bonusX = () => { const R = curRun(); if (!R) return; const UN = Object.fromEntries(cfg().units.map(u => [u.k, u.zh]));
    const A = [[L('單位', 'Unit'), L('組別', 'Group'), L('工號', 'ID'), L('姓名', 'Name'), L('職務', 'Role'), L('效率來源', 'Basis'), L('效率%', 'Eff%'), L('基本', 'Base'), L('倍數', 'Mult'), L('缺勤天', 'Absent days'), L('扣減後比例', 'Leave factor'), L('試算金額', 'Amount')]];
    R.rows.forEach(x => A.push([UN[x.u] || x.u, x.g, x.id, nameOf(x.id), L(...(RL[x.r] || RL.member)), x.s, x.e, x.b, x.m, x.d, x.f, x.a]));
    const S2 = [[L('單位', 'Unit'), L('人數', 'People'), L('有獎金', 'Earning'), L('金額', 'Amount')]]; unitSum(R.rows).forEach(x => S2.push([x.u.zh, x.n, x.hit, Math.round(x.amt * 100) / 100]));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(S2), L('摘要', 'Summary')); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(A), L('明細', 'Detail')); XLSX.writeFile(wb, 'VRT_生產獎金試算_' + R.ym + '.xlsx'); };

  /* 實發比對：Excel（工號＋金額，或組別＋金額）；PDF／JPG 先在這台看，金額照圖手填各組 */
  function vCmp() {
    const R = curRun(), A = B().act[BS.ym]; const hp = hpBonus().filter(o => hpYm(o) === BS.ym);
    let h = `<div class="panel" style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label class="btn pri" style="cursor:pointer">📥 ${L('匯入實發（Excel／PDF／JPG）', 'Import actual (Excel / PDF / JPG)')}<input type="file" hidden multiple accept=".xlsx,.xls,.csv,.pdf,.jpg,.jpeg,.png" onchange="bonusAct(this.files);this.value=''"></label>${A ? `<button class="btn" onclick="bonusActDel()">✕ ${L('清掉這個月的實發匯入', 'Clear actual import')}</button>` : ''}<span class="small muted">${L('Excel 要有「工號＋金額」或「組別＋金額」欄。PDF／JPG 會在這台裝置顯示，各組金額照圖手填。', 'Excel needs ID+amount or group+amount columns. PDF/JPG preview on this device; type group totals manually.')}</span></div>`;
    if (!R) h += `<div class="note">${L('這個月還沒試算（先到「試算＋摘要」按計算或存）。', 'No simulation for this month yet.')}</div>`;
    const sim = R ? R.rows : [];
    if (A && A.by === 'id') {
      const am = new Map(A.rows.map(r => [String(+r.id || r.id), r.amt])); const ids = new Set([...sim.map(x => String(+x.id || x.id)), ...am.keys()]);
      const L2 = [...ids].map(id => { const s = sim.find(x => String(+x.id || x.id) === id); const a = am.get(id); return { id, s: s ? s.a : null, a: a == null ? null : a, u: s ? s.u : '' }; }).filter(x => (x.s || 0) !== (x.a || 0)).sort((x, y) => Math.abs((y.a || 0) - (y.s || 0)) - Math.abs((x.a || 0) - (x.s || 0)));
      h += `<div class="kpis">${kpi(L('試算總額', 'Simulated'), $m(sim.reduce((s, x) => s + x.a, 0)))}${kpi(L('實發總額', 'Actual'), $m(A.rows.reduce((s, r) => s + r.amt, 0)))}${kpi(L('不一樣的人', 'Differences'), fmt(L2.length))}</div>`;
      h += `<div class="tbl-wrap"><table class="t"><thead><tr><th>${L('工號', 'ID')}</th><th>${L('姓名', 'Name')}</th><th class="r">${L('試算', 'Sim.')}</th><th class="r">${L('實發', 'Actual')}</th><th class="r">${L('差額', 'Diff')}</th></tr></thead><tbody>${L2.slice(0, 400).map(x => `<tr><td class="mono">${esc(x.id)}</td><td>${esc(nameOf(x.id))}</td><td class="r num">${$m(x.s)}</td><td class="r num">${$m(x.a)}</td><td class="r num"><b>${$m((x.a || 0) - (x.s || 0))}</b></td></tr>`).join('')}</tbody></table></div>`;
    }
    /* 各組對照：試算各單位 vs HRA-PAY 實發（各組）vs 手填 */
    const man = (A && A.grp) || {};
    h += `<h3 style="margin:14px 0 6px">🏭 ${L('各組對照', 'By group')}</h3><div class="tbl-wrap"><table class="t"><thead><tr><th>${L('單位', 'Unit')}</th><th class="r">${L('試算', 'Simulated')}</th><th class="r">${L('手填／匯入實發', 'Actual (import / typed)')}</th></tr></thead><tbody>${unitSum(sim).map(x => `<tr><td>${esc(x.u.zh)}</td><td class="r num">${$m(x.amt)}</td><td class="r"><input class="inp" style="width:100px;text-align:right" type="number" step="0.01" value="${esc(man[x.u.k] ?? '')}" onchange="bonusActG('${x.u.k}',this.value)"></td></tr>`).join('')}</tbody></table></div>`;
    if (hp.length) h += `<h3 style="margin:14px 0 6px">💼 HRA-PAY ${L('實發（各組）', 'actual by group')} · <span class="st ${apprOf(BS.ym)[0]}">${esc(apprOf(BS.ym)[1])}</span></h3><div class="tbl-wrap"><table class="t"><thead><tr><th>${L('組別', 'Group')}</th><th class="r">${L('人數', 'People')}</th><th class="r">${L('金額', 'Amount')}</th></tr></thead><tbody>${hp.map(o => `<tr><td>${esc(o.dept || '')}</td><td class="r num">${fmt(+o.ppl || 0)}</td><td class="r num">${$m(+o.expense || 0)}</td></tr>`).join('')}<tr><td><b>${L('合計', 'Total')}</b></td><td class="r"><b>${fmt(hp.reduce((s, o) => s + (+o.ppl || 0), 0))}</b></td><td class="r"><b>${$m(hp.reduce((s, o) => s + (+o.expense || 0), 0))}</b></td></tr></tbody></table></div>`;
    else h += `<p class="small muted">${L('HRA-PAY 這個月沒有生產獎金資料（HRA-PAY「加班／獎金」匯入 Production Bonus 後會自動出現在這裡，並帶核可狀態）。', 'No HRA-PAY production bonus for this month.')}</p>`;
    if (BS.files && BS.files.length) h += `<h3 style="margin:14px 0 6px">🖼️ ${L('匯入的 PDF／圖片（只在這台裝置）', 'Imported PDF / images (this device only)')}</h3>${BS.files.map(f => /pdf/i.test(f.t) ? `<p><a href="${f.u}" target="_blank" rel="noopener">📄 ${esc(f.n)}</a></p>` : `<img src="${f.u}" alt="${esc(f.n)}" style="max-width:100%;border-radius:8px;margin:4px 0">`).join('')}`;
    return h;
  }
  window.bonusActG = (u, v) => { const b = B(); const o = b.act[BS.ym] || (b.act[BS.ym] = { ym: BS.ym, by: 'grp', rows: [], grp: {} }); o.grp = o.grp || {}; if (v === '') delete o.grp[u]; else o.grp[u] = +v; touch('act:' + BS.ym); };
  window.bonusActDel = () => { if (!confirm(L('清掉這個月匯入的實發資料？（只清這個月、只清實發，試算不動）', 'Clear this month\'s actual import?'))) return; const b = B(); b.act[BS.ym] = { ym: BS.ym, by: '', rows: [], grp: {}, at: '' }; touch('act:' + BS.ym); rerender(); };
  window.bonusAct = async function (files) { BS.files = BS.files || []; let nx = 0;
    for (const f of files) {
      if (/\.(pdf|jpe?g|png)$/i.test(f.name)) { BS.files.push({ n: f.name, t: f.type || f.name, u: URL.createObjectURL(f) }); continue; }
      try { const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' }); for (const sn of wb.SheetNames) { const aoa = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: '' }); const hi = aoa.findIndex(r => r.some(c => /工號|emp|id\b|staff\s*no|card/i.test(String(c))) && r.some(c => /金額|amount|bonus|獎金|total/i.test(String(c)))); if (hi < 0) continue;
        const hd = aoa[hi].map(c => String(c)); const ci = hd.findIndex(c => /工號|emp|^id$|staff\s*no|card/i.test(c)); let ai = -1; hd.forEach((c, i) => { if (/bonus|獎金/i.test(c)) ai = i; }); if (ai < 0) ai = hd.findIndex(c => /金額|amount|total/i.test(c));
        const rows = []; for (let i = hi + 1; i < aoa.length; i++) { const id = String(aoa[i][ci] || '').trim(), a = parseFloat(String(aoa[i][ai]).replace(/[^0-9.\-]/g, '')); if (/^\d{1,6}$/.test(id) && isFinite(a)) rows.push({ id, amt: a }); }
        if (rows.length) { const b = B(); const o = b.act[BS.ym] || (b.act[BS.ym] = { ym: BS.ym, grp: {} }); o.by = 'id'; o.rows = rows; o.src = f.name; touch('act:' + BS.ym); nx += rows.length; break; } } } catch (e) { toast('❌ ' + f.name + ' ' + (e.message || e)); }
    }
    toast(nx ? L('已匯入實發 ', 'Imported ') + nx + L(' 人', '') : L('PDF／圖片已放在下面（只在這台裝置）', 'Files shown below')); rerender(); };

  /* 歷史：存過的試算、HRA-PAY 各組實發（2020 起）、車縫各線以前有沒有達標 */
  function vHist() {
    const runs = Object.values(B().runs).filter(r => r && r.rows && r.rows.length).sort((a, b) => b.ym.localeCompare(a.ym));
    let h = `<h3 style="margin:4px 0 6px">🧮 ${L('存過的試算', 'Saved simulations')}</h3>`;
    h += runs.length ? `<div class="tbl-wrap"><table class="t"><thead><tr><th>${L('月份', 'Month')}</th><th class="r">${L('人數', 'People')}</th><th class="r">${L('有獎金', 'Earning')}</th><th class="r">${L('試算總額', 'Simulated')}</th><th class="r">HRA-PAY ${L('實發', 'actual')}</th><th>${L('核可', 'Approval')}</th></tr></thead><tbody>${runs.map(r => { const hp = hpBonus().filter(o => hpYm(o) === r.ym).reduce((s, o) => s + (+o.expense || 0), 0); const ap = apprOf(r.ym); return `<tr style="cursor:pointer" onclick="BONUS_ST.ym='${r.ym}';BONUS_ST.tab='sim';BONUS_ST.run=null;rerender()"><td>${esc(r.ym)}</td><td class="r num">${fmt(r.rows.length)}</td><td class="r num">${fmt(r.rows.filter(x => x.a > 0).length)}</td><td class="r num">${$m(r.rows.reduce((s, x) => s + x.a, 0))}</td><td class="r num">${hp ? $m(hp) : '—'}</td><td><span class="st ${ap[0]}">${esc(ap[1])}</span></td></tr>`; }).join('')}</tbody></table></div>` : `<p class="small muted">${L('還沒存過。', 'None yet.')}</p>`;
    const hp = hpBonus();
    h += `<h3 style="margin:14px 0 6px">💼 ${L('以前發的生產獎金（HRA-PAY 各組，月）', 'Past production bonus (HRA-PAY, by group)')}</h3>`;
    if (!hp.length) h += `<p class="small muted">${HPB ? L('HRA-PAY 沒有生產獎金資料。', 'No data in HRA-PAY.') : '⏳ '+L('正在從 HRA-PAY 讀（第一次約 1 分鐘，好了會自動更新）…', 'Loading from HRA-PAY…')}</p>`;
    else { const Y = new Map(); hp.forEach(o => { const ym = hpYm(o); const y = ym.slice(0, 4); if (!Y.has(y)) Y.set(y, new Map()); const M = Y.get(y); const m = M.get(ym) || { n: 0, amt: 0, g: [] }; m.n += +o.ppl || 0; m.amt += +o.expense || 0; m.g.push(o); M.set(ym, m); });
      [...Y.keys()].sort().reverse().forEach(y => { const M = Y.get(y); const tot = [...M.values()].reduce((s, m) => s + m.amt, 0);
        h += `<details class="panel" style="margin:6px 0"><summary><b>${y}</b> · ${L('全年', 'year')} ${$m(tot)} · ${M.size} ${L('個月', 'months')}</summary><div class="tbl-wrap"><table class="t"><thead><tr><th>${L('月份', 'Month')}</th><th class="r">${L('人次', 'People')}</th><th class="r">${L('金額', 'Amount')}</th><th>${L('各組', 'Groups')}</th></tr></thead><tbody>${[...M.entries()].sort().reverse().map(([ym, m]) => `<tr><td>${esc(ym)}</td><td class="r num">${fmt(m.n)}</td><td class="r num">${$m(m.amt)}</td><td class="small">${m.g.sort((a, b) => (+b.expense || 0) - (+a.expense || 0)).map(o => esc(o.dept) + ' ' + $m(+o.expense || 0) + '（' + fmt(+o.ppl || 0) + '）').join('、')}</td></tr>`).join('')}</tbody></table></div></details>`; }); }
    h += `<h3 style="margin:14px 0 6px">🧵 ${L('車縫各線每月效率／達標（參考）', 'Sewing lines monthly efficiency / target (reference)')}</h3><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px"><select class="inp" id="bsY">${Array.from({ length: TODAY.getFullYear() - 2019 }, (_, i) => TODAY.getFullYear() - i).map(y => `<option ${BS.sewY && BS.sewY.y == y ? 'selected' : ''}>${y}</option>`).join('')}</select><button class="btn sm" onclick="bonusSewY(document.getElementById('bsY').value)">📊 ${L('算這一年', 'Compute year')}</button>${BS.sewY && BS.sewY.busy ? '⏳' : ''}</div>`;
    const SY = BS.sewY; if (SY && SY.M) { const ls = [...SY.M.keys()].sort((a, b) => +a.slice(1) - +b.slice(1)); const ms = Array.from({ length: 12 }, (_, i) => SY.y + '-' + String(i + 1).padStart(2, '0'));
      const tgt = l => { const u = cfg().units.find(u => (u.src === 'sew' || u.src === 'none') && u.lines && inLines(l, u.lines)) || cfg().units.find(u => u.k === 'garment'); return u && u.src !== 'none' ? n(u.T) : null; };
      h += `<div class="tbl-wrap"><table class="t"><thead><tr><th>${L('線', 'Line')}</th><th>${L('門檻', 'Target')}</th>${ms.map(m => `<th class="r">${+m.slice(5)}${L('月', '')}</th>`).join('')}<th class="r">${L('達標月數', 'Months hit')}</th></tr></thead><tbody>${ls.map(l => { const T0 = tgt(l); let c = 0; return `<tr><td><b>${l}</b></td><td>${T0 == null ? L('不算', 'n/a') : T0 + '%'}</td>${ms.map(m => { const v = SY.M.get(l).get(m); const ok = v != null && T0 != null && v >= T0; if (ok) c++; return `<td class="r num" style="${ok ? 'background:#dcfce7;font-weight:700' : ''}">${v == null ? '—' : v.toFixed(0)}${ok ? '✅' : ''}</td>`; }).join('')}<td class="r"><b>${c}</b></td></tr>`; }).join('')}</tbody></table></div><p class="small muted">${L('每月＝該線每天效率的平均（生產平台車縫日報）。綠色＝達到該線門檻。', 'Monthly = average of daily line efficiency. Green = target reached.')}</p>`; }
    return h;
  }
  window.bonusSewY = async function (y) { BS.sewY = { y, busy: 1 }; rerender(); try { const P = await loadP(); const H = await P.effHistory(y + '-01-01', y + '-12-31' > ymd(TODAY) ? ymd(TODAY) : y + '-12-31'); const M = new Map(); H.sew.forEach((dm, l) => { const mm = new Map(); const acc = {}; dm.forEach((x, d) => { if (x.eff == null) return; const k = d.slice(0, 7); (acc[k] = acc[k] || []).push(x.eff > 1.5 ? x.eff : x.eff * 100); }); Object.entries(acc).forEach(([k, a]) => mm.set(k, a.reduce((s, v) => s + v, 0) / a.length)); if (/^L\d+$/.test(l)) M.set(l, mm); }); BS.sewY = { y, M }; } catch (e) { BS.sewY = { y }; toast('❌ ' + (e.message || e)); } rerender(); };

  /* 規則設定：單位（門檻 %、金額、每級 %／$、第二段）、職務倍數、請假扣減；新增／刪除／編輯／存／匯入匯出 */
  function vRules() {
    const C = cfg(); const E = BS.edit || (BS.edit = JSON.parse(JSON.stringify(C)));
    const inp = (i, f, w, tp) => `<input class="inp" style="width:${w || 60}px" ${tp ? 'type="' + tp + '"' : ''} value="${esc(E.units[i][f] ?? '')}" onchange="bonusEd(${i},'${f}',this.value)">`;
    let h = `<div class="panel" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px"><button class="btn pri" onclick="bonusEdSave()">💾 ${L('儲存規則（上雲端）', 'Save rules')}</button><button class="btn" onclick="bonusEdAdd()">＋ ${L('新增單位', 'Add unit')}</button><button class="btn" onclick="bonusEdX()">⬇ ${L('匯出 Excel', 'Export')}</button><label class="btn" style="cursor:pointer">📥 ${L('匯入 Excel', 'Import')}<input type="file" hidden accept=".xlsx,.xls" onchange="bonusEdImp(this.files[0]);this.value=''"></label><button class="btn" onclick="if(confirm('${L('恢復成 2020.06 辦法的預設值？（還沒按儲存前都可以反悔）', 'Restore defaults?')}')){BONUS_ST.edit=null;BONUS_ST.edit=${'bonusDef()'};rerender()}">↺ ${L('恢復預設', 'Defaults')}</button><span class="small muted">${C.at ? L('上次儲存 ', 'Saved ') + esc(C.at) : L('目前是預設值（還沒存過）', 'Defaults (not saved yet)')}</span></div>`;
    h += `<div class="tbl-wrap"><table class="t"><thead><tr><th>${L('單位名稱', 'Unit')}</th><th>${L('效率來源', 'Basis')}</th><th>${L('適用線別', 'Lines')}</th><th>${L('門檻 %', 'Start %')}</th><th>${L('起發 $', 'Start $')}</th><th>${L('每多 %', 'Step %')}</th><th>${L('加 $', 'Step $')}</th><th>${L('第二段 %', 'Tier 2 %')}</th><th>${L('第二段 $', 'Tier 2 $')}</th><th>${L('請假扣減', 'Leave rule')}</th><th>${L('備註', 'Note')}</th><th></th></tr></thead><tbody>${E.units.map((u, i) => `<tr><td>${inp(i, 'zh', 120)}</td><td><select class="inp" onchange="bonusEd(${i},'src',this.value)">${Object.keys(SRC).map(s => `<option value="${s}" ${u.src === s ? 'selected' : ''}>${esc(L(...SRC[s]))}</option>`).join('')}</select></td><td>${inp(i, 'lines', 80)}</td><td>${inp(i, 'T', 52, 'number')}</td><td>${inp(i, 'A', 52, 'number')}</td><td>${inp(i, 'S', 46, 'number')}</td><td>${inp(i, 'D', 46, 'number')}</td><td>${inp(i, 'T2', 52, 'number')}</td><td>${inp(i, 'A2', 52, 'number')}</td><td><select class="inp" onchange="bonusEd(${i},'ded',this.value)"><option value="sew" ${u.ded !== 'cut' ? 'selected' : ''}>${L('車縫表', 'Sewing table')}</option><option value="cut" ${u.ded === 'cut' ? 'selected' : ''}>${L('裁剪（缺勤天數）', 'Cutting days')}</option></select></td><td>${inp(i, 'note', 200)}</td><td><button class="btn sm" onclick="bonusEdDel(${i})">✕</button></td></tr>`).join('')}</tbody></table></div>`;
    h += `<div class="panel" style="margin-top:10px"><b>👑 ${L('職務倍數', 'Role multipliers')}</b> ${Object.keys(RL).map(r => `<label style="margin-right:10px">${esc(L(...RL[r]))} × <input class="inp" style="width:60px" type="number" step="0.1" value="${esc(E.roles[r] ?? '')}" onchange="BONUS_ST.edit.roles['${r}']=+this.value"></label>`).join('')}<br>
      <b>📝 ${L('請假扣減', 'Leave deductions')}</b> ${L('車縫表（缺勤時數上限:發放%，逗號分開）', 'Sewing table (max hours:pay %, comma-separated)')} <input class="inp" style="width:220px" value="${esc(E.ded.sew)}" onchange="BONUS_ST.edit.ded.sew=this.value"> · ${L('裁剪：缺勤滿', 'Cutting: absent ≥')} <input class="inp" style="width:50px" type="number" value="${esc(E.ded.cutDays)}" onchange="BONUS_ST.edit.ded.cutDays=+this.value"> ${L('天取消', 'days → none')} · ${L('一天算', 'Hours per day')} <input class="inp" style="width:50px" type="number" value="${esc(E.hrs)}" onchange="BONUS_ST.edit.hrs=+this.value"> ${L('小時', 'h')}</div>
      <p class="small muted">${L('門檻空白＝這個單位不發（算法待定）。「第二段」例：裁剪 65% 起直接 $30，之後每多 5% 加 $5。效率來源「手填達成率」＝每個月在試算頁自己填 %。改完要按「儲存規則」才生效，存了會上雲端、其他裝置也會更新。', 'Blank start % = no bonus for that unit. Save to apply.')}</p>`;
    return h;
  }
  window.bonusDef = DEF;
  window.bonusEd = (i, f, v) => { const u = BS.edit.units[i]; u[f] = ['T', 'A', 'S', 'D', 'T2', 'A2'].includes(f) ? (v === '' ? '' : +v) : v; };
  window.bonusEdAdd = () => { BS.edit.units.push({ k: 'u' + Date.now().toString(36), zh: L('新單位', 'New unit'), src: 'manual', lines: '', T: '', A: '', S: 5, D: 5, T2: '', A2: '', ded: 'sew', note: '' }); rerender(); };
  window.bonusEdDel = i => { const u = BS.edit.units[i]; if (!confirm(L('刪除單位「', 'Delete unit "') + u.zh + L('」？（還沒按儲存前都可以反悔）', '"?'))) return; BS.edit.units.splice(i, 1); rerender(); };
  window.bonusEdSave = () => { const b = B(); b.cfg = JSON.parse(JSON.stringify(BS.edit)); touch('cfg'); BS.run = null; toast(L('規則已儲存 ✅（重新按「計算」套用）', 'Rules saved ✅')); rerender(); };
  const COLS = ['k', 'zh', 'src', 'lines', 'T', 'A', 'S', 'D', 'T2', 'A2', 'ded', 'note'];
  window.bonusEdX = () => { const E = BS.edit || cfg(); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([COLS].concat(E.units.map(u => COLS.map(c => u[c] ?? '')))), 'units'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['role', 'mult']].concat(Object.entries(E.roles)).concat([[], ['ded_sew', E.ded.sew], ['ded_cutDays', E.ded.cutDays], ['hrs', E.hrs]])), 'roles'); XLSX.writeFile(wb, 'VRT_生產獎金規則.xlsx'); };
  window.bonusEdImp = async f => { if (!f) return; try { const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' }); const a = XLSX.utils.sheet_to_json(wb.Sheets['units'] || wb.Sheets[wb.SheetNames[0]], { defval: '' }); const E = BS.edit || JSON.parse(JSON.stringify(cfg())); if (a.length && 'zh' in a[0]) E.units = a.map(r => { const u = {}; COLS.forEach(c => u[c] = r[c] === '' ? '' : (['T', 'A', 'S', 'D', 'T2', 'A2'].includes(c) ? +r[c] : String(r[c]))); if (!u.k) u.k = 'u' + Math.random().toString(36).slice(2, 7); return u; });
      const rs = wb.Sheets['roles'] ? XLSX.utils.sheet_to_json(wb.Sheets['roles'], { header: 1, defval: '' }) : []; rs.forEach(r => { if (RL[r[0]]) E.roles[r[0]] = +r[1]; if (r[0] === 'ded_sew') E.ded.sew = String(r[1]); if (r[0] === 'ded_cutDays') E.ded.cutDays = +r[1]; if (r[0] === 'hrs') E.hrs = +r[1]; }); BS.edit = E; toast(L('已讀入，確認後按「儲存規則」', 'Loaded — press Save')); rerender(); } catch (e) { toast('❌ ' + (e.message || e)); } };
  try { (DB._bonusQ || []).forEach(o => window.bonusPull(o)); delete DB._bonusQ; } catch (e) {}
  try { if (decodeURIComponent(location.hash).replace(/^#(solo-)?/, '').split('/')[0] === K) setTimeout(() => { try { route(); } catch (e) {} }, 300); } catch (e) {}
})();
