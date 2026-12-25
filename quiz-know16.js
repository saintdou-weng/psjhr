/* 題庫追加包 16（2026-12-25）：新開「IQ 推理測驗」第 1 回 60 題（iq1），並附「📖 教材與重點」課文。
   內容：數列、英文字母數列、類比、找不同、邏輯推理、應用題、日曆與時鐘、圖形推理（14 題 inline SVG 圖）。
   由淺到深排列；這是推理練習，不是正式或臨床的 IQ 分數。
   資料來源：全部為一般常識與數學推理，本次沒有引用外部資料。 */
(function () {
  const ADD = window.QUIZ_ADD; if (!ADD) return;
  const T3 = (zh, en, km) => [zh, en, km];
  const mc = (q, o, a, ex) => ({ t: 'mc', q, o, a, ex });
  const tf = (q, a, ex) => ({ t: 'tf', q, a: a ? 0 : 1, ex });
  const im = (svg, q, o, a, ex) => ({ t: 'img', tag: 'img', svg, q, o, a, ex });

  /* ── 繪圖小工具（inline SVG，手機可讀） ── */
  const S = (body, w, h) => '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" style="max-width:320px;width:100%;background:#fff;border-radius:10px">' + body + '</svg>';
  const K = '#1e293b', RD = '#dc2626', BL = '#2563eb', LG = '#94a3b8', LB = '#bfdbfe', LY = '#fde68a';
  const AB = ['A', 'B', 'C', 'D'];
  const f1 = n => Math.round(n * 10) / 10;
  const rad = d => d * Math.PI / 180;
  const tx = (x, y, t, s, c) => '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (s || 20) + '" font-weight="700" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" fill="' + (c || K) + '">' + t + '</text>';
  const ln = (x1, y1, x2, y2, c, w, dash) => '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + (c || K) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  const rc = (x, y, w, h, f, sc, sw, rx) => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (f || 'none') + '"' + (sc ? ' stroke="' + sc + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  const cir = (cx, cy, r, f, sc, sw) => '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="' + (f || 'none') + '"' + (sc ? ' stroke="' + sc + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  const pg = (p, f, sc) => '<polygon points="' + p.map(q => f1(q[0]) + ',' + f1(q[1])).join(' ') + '" fill="' + (f || 'none') + '" stroke="' + (sc || K) + '" stroke-width="2.5" stroke-linejoin="round"/>';
  const qbox = (x, y, w, h) => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="6" fill="#fff" stroke="' + RD + '" stroke-width="3" stroke-dasharray="6 4"/>' + tx(x + w / 2, y + h / 2 + h * 0.18, '?', h * 0.5, RD);
  const cell = (x, y, s) => rc(x, y, s, s, '#fff', LG, 2, 6);
  /* 一排格子：figs 是 (cx,cy,cs)=>svg 或 '?'；lab=true 時下面標 A B C D */
  const strip = (figs, y, cs, lab) => {
    const n = figs.length, g = (300 - n * cs) / (n + 1);
    return figs.map((f, i) => { const x = g + i * (cs + g); return (f === '?' ? qbox(x, y, cs, cs) : cell(x, y, cs) + f(x + cs / 2, y + cs / 2, cs)) + (lab ? tx(x + cs / 2, y + cs + 22, AB[i], 18) : ''); }).join('');
  };
  const SO = (seq, opt) => S(strip(seq, 10, 62) + ln(10, 84, 290, 84, '#e2e8f0', 2) + strip(opt, 96, 62, true), 300, 188);
  const ROW = figs => S(strip(figs, 10, 62, true), 300, 104);

  /* 時鐘：h 點 m 分；nums = 是否畫 12、3、6、9 */
  const clock = (cx, cy, r, h, m, nums) => {
    let s = cir(cx, cy, r, '#fff', K, 4);
    for (let i = 0; i < 12; i++) { const a = rad(i * 30), big = i % 3 === 0, r1 = r * (big ? 0.8 : 0.87); s += ln(cx + r1 * Math.sin(a), cy - r1 * Math.cos(a), cx + r * 0.95 * Math.sin(a), cy - r * 0.95 * Math.cos(a), K, big ? 4 : 2); }
    if (nums) [[12, 0], [3, 90], [6, 180], [9, 270]].forEach(p => { const a = rad(p[1]); s += tx(cx + r * 0.63 * Math.sin(a), cy - r * 0.63 * Math.cos(a) + 7, p[0], 18); });
    const ha = rad(((h % 12) + m / 60) * 30), ma = rad(m * 6);
    return s + ln(cx, cy, cx + r * 0.46 * Math.sin(ha), cy - r * 0.46 * Math.cos(ha), RD, 7) + ln(cx, cy, cx + r * 0.78 * Math.sin(ma), cy - r * 0.78 * Math.cos(ma), BL, 5) + cir(cx, cy, 5, K);
  };
  /* 骰子 5 點（俯視） */
  const DIE5 = S(rc(95, 10, 110, 110, '#fff', K, 4, 16) + [[150, 65], [122, 37], [178, 37], [122, 93], [178, 93]].map(p => cir(p[0], p[1], 10, K)).join('') + ln(60, 124, 240, 124, LG, 3), 300, 132);
  /* 1×4 長條 */
  const STRIP4 = S(rc(50, 16, 200, 56, LB, K, 3) + ln(100, 16, 100, 72, K, 3) + ln(150, 16, 150, 72, K, 3) + ln(200, 16, 200, 72, K, 3), 300, 88);
  /* 類比：大藍圓 → 小紅圓；大藍方 → ? */
  const ANALOG = S(cell(6, 8, 50) + cir(31, 33, 19, BL, K) + tx(68, 41, '→', 24) + cell(80, 8, 50) + cir(105, 33, 9, RD, K) +
    ln(145, 8, 145, 58, '#e2e8f0', 2) + cell(160, 8, 50) + rc(166, 14, 38, 38, BL, K) + tx(222, 41, '→', 24) + qbox(234, 8, 50, 50) +
    ln(10, 68, 290, 68, '#e2e8f0', 2) +
    strip([(x, y) => rc(x - 9, y - 9, 18, 18, RD, K), (x, y) => rc(x - 9, y - 9, 18, 18, BL, K), (x, y) => rc(x - 19, y - 19, 38, 38, RD, K), (x, y) => cir(x, y, 9, RD, K)], 78, 62, true), 300, 172);
  /* 旋轉的線：d = 角度（負數 = 逆時針） */
  const rl = d => (cx, cy, cs) => '<g transform="rotate(' + d + ' ' + f1(cx) + ' ' + f1(cy) + ')">' + ln(cx, cy - cs * 0.32, cx, cy + cs * 0.32, BL, 6) + '</g>';
  /* 金字塔方塊 1+2+3+4+5 */
  const PYR = (() => { let s = ''; for (let r = 0; r < 5; r++) { const n = r + 1, u = 22, y = 8 + r * u, x0 = 150 - n * u / 2; for (let i = 0; i < n; i++) s += rc(x0 + i * u, y, u, u, LY, K, 2); } return S(s, 300, 126); })();
  /* 天平 */
  const scale = (x0, L, R) => {
    const cx = x0 + 70, by = 66; let s = pg([[cx, by], [cx - 16, by + 40], [cx + 16, by + 40]], LG) + ln(x0 + 6, by, x0 + 134, by, K, 5);
    const it = (k, x) => k === 's' ? rc(x - 11, by - 25, 22, 22, LY, K) : k === 'c' ? cir(x, by - 14, 11, LB, K) : tx(x, by - 8, '?', 30, RD);
    const put = (arr, c) => arr.forEach((k, i) => { s += it(k, c + (i - (arr.length - 1) / 2) * 25); });
    put(L, x0 + 37); put(R, x0 + 103); return s;
  };
  const BAL = S(scale(4, ['s'], ['c', 'c']) + ln(150, 10, 150, 110, '#e2e8f0', 2) + scale(156, ['s', 's', 'c'], ['?']), 300, 116);
  /* 圓圈上 8 個位置，p = 黑點位置（0 = 最上面，順時針） */
  const ring = p => (cx, cy, cs) => { const R = cs * 0.32; let s = cir(cx, cy, R, 'none', LG, 2); for (let i = 0; i < 8; i++) { const a = rad(i * 45); s += cir(cx + R * Math.sin(a), cy - R * Math.cos(a), cs * 0.075, i === p ? K : '#fff', K, 2); } return s; };
  /* 對摺打洞 */
  const holes = list => (cx, cy, cs) => { const h = cs * 0.66, x0 = cx - h / 2, y0 = cy - h / 2; let s = rc(x0, y0, h, h, '#fff', K, 2) + ln(cx, y0, cx, y0 + h, LG, 1.5, true); list.forEach(p => { s += cir(x0 + p[0] * h, y0 + p[1] * h, 4, K); }); return s; };
  const FOLD = S(rc(24, 10, 35, 70, LB) + rc(24, 10, 70, 70, 'none', K, 3) + ln(59, 10, 59, 80, K, 2, true) +
    '<path d="M36 50 Q59 22 82 50" fill="none" stroke="' + RD + '" stroke-width="3"/>' + pg([[86, 56], [76, 50], [86, 44]], RD, RD) +
    tx(128, 54, '→', 30) + rc(160, 10, 35, 70, LB, K, 3) + cir(177.5, 27.5, 6, K) + tx(222, 54, '→', 30) + qbox(240, 18, 54, 54) +
    ln(10, 88, 290, 88, '#e2e8f0', 2) +
    strip([holes([[0.25, 0.25], [0.75, 0.25]]), holes([[0.75, 0.25]]), holes([[0.75, 0.25], [0.75, 0.75]]), holes([[0.25, 0.75], [0.75, 0.25]])], 98, 62, true), 300, 192);
  /* 九宮格數字 */
  const NUMGRID = vals => S(vals.map((v, i) => { const x = 75 + (i % 3) * 50, y = 8 + Math.floor(i / 3) * 50; return v === '?' ? qbox(x + 2, y + 2, 46, 46) : cell(x + 2, y + 2, 46) + tx(x + 25, y + 33, v, 22); }).join(''), 300, 166);
  /* 數字金字塔 */
  const nb = (cx, y, t) => t === '?' ? qbox(cx - 28, y, 56, 36) : rc(cx - 28, y, 56, 36, '#fff', K, 2.5, 6) + (t ? tx(cx, y + 26, t, 22) : '');
  const NUMPYR = S(nb(150, 8, '?') + nb(120, 50, '') + nb(180, 50, '') + nb(90, 92, '2') + nb(150, 92, '3') + nb(210, 92, '5'), 300, 138);
  /* 分數長條：n 格塗 k 格 */
  const fr = (n, k) => (cx, cy, cs) => { const h = cs * 0.66, x0 = cx - h / 2, y0 = cy - h / 2, w = h / n; let s = ''; for (let i = 0; i < n; i++) s += rc(x0 + i * w, y0, w, h, i < k ? BL : '#fff', K, 2); return s; };
  /* 正方形分成 8 個三角形，塗 3 個 */
  const EIGHT = (() => {
    const C = [150, 70], P = [[90, 10], [150, 10], [210, 10], [210, 70], [210, 130], [150, 130], [90, 130], [90, 70]]; let s = '';
    for (let i = 0; i < 8; i++) s += pg([C, P[i], P[(i + 1) % 8]], [0, 3, 5].includes(i) ? BL : '#fff', K);
    return S(s, 300, 140);
  })();

  ADD('iq', [
    /* ── 一、暖身：簡單數列、類比 ── */
    mc(T3("找規律：3、6、9、12、？", "Find the pattern: 3, 6, 9, 12, ?", "រកលំនាំ៖ ៣, ៦, ៩, ១២, ?"),
      ["15", "14", "16", "18"], 0,
      T3("每次加 3：12 + 3 = 15。例如：每個紙箱裝 3 件，1 到 5 箱就是 3、6、9、12、15 件。",
         "Each step adds 3: 12 + 3 = 15. Example: if each carton holds 3 pieces, 1 to 5 cartons hold 3, 6, 9, 12, 15 pieces.",
         "ជំហាននីមួយៗបូក ៣៖ ១២ + ៣ = ១៥។ ឧទាហរណ៍៖ បើកេសនីមួយៗដាក់ ៣ ដុំ នោះ ១ ដល់ ៥ កេស មាន ៣, ៦, ៩, ១២, ១៥ ដុំ។")),
    mc(T3("找規律：20、17、14、11、？", "Find the pattern: 20, 17, 14, 11, ?", "រកលំនាំ៖ ២០, ១៧, ១៤, ១១, ?"),
      ["9", "7", "8", "10"], 2,
      T3("每次減 3：11 − 3 = 8。例如：一捆 20 公尺的布每天用掉 3 公尺，剩下 17、14、11、8 公尺。",
         "Each step subtracts 3: 11 − 3 = 8. Example: if 3 m of a 20 m roll of fabric is used each day, what is left is 17, 14, 11, then 8 m.",
         "ជំហាននីមួយៗដក ៣៖ ១១ − ៣ = ៨។ ឧទាហរណ៍៖ ក្រណាត់មួយដុំ ២០ ម៉ែត្រ ប្រើអស់ ៣ ម៉ែត្រក្នុងមួយថ្ងៃ នៅសល់ ១៧, ១៤, ១១ រួច ៨ ម៉ែត្រ។")),
    im(DIE5,
      T3("普通骰子相對的兩面，點數加起來一定是 7。圖中骰子朝上的一面是 5 點，壓在桌面的底面是幾點？", "On a normal die, opposite faces always add up to 7. The top face in the picture shows 5. How many dots are on the bottom face touching the table?", "លើគ្រាប់ឡុកឡាក់ធម្មតា មុខទល់គ្នាពីរបូកគ្នាតែងតែស្មើ ៧។ មុខខាងលើក្នុងរូបមាន ៥ គ្រាប់។ តើមុខខាងក្រោមដែលប៉ះតុមានប៉ុន្មានគ្រាប់?"),
      ["1", "2", "3", "6"], 1,
      T3("朝上和朝下的兩面是相對的，所以 7 − 5 = 2。例如：朝上是 6 點，底面就是 1 點。",
         "The top and bottom faces are opposite, so 7 − 5 = 2. Example: if the top shows 6, the bottom shows 1.",
         "មុខលើ និងមុខក្រោមទល់គ្នា ដូច្នេះ ៧ − ៥ = ២។ ឧទាហរណ៍៖ បើមុខលើមាន ៦ មុខក្រោមមាន ១។")),
    mc(T3("手套是戴在手上的，那鞋子是穿在哪裡的？（找出一樣的關係）", "A glove is worn on the hand. Where is a shoe worn? (Find the same link.)", "ស្រោមដៃពាក់នៅដៃ។ តើស្បែកជើងពាក់នៅឯណា? (រកទំនាក់ទំនងដូចគ្នា)"),
      [T3("頭", "Head", "ក្បាល"), T3("襪子", "Sock", "ស្រោមជើង"), T3("鞋帶", "Shoelace", "ខ្សែស្បែកជើង"), T3("腳", "Foot", "ជើង")], 3,
      T3("關係是「戴在哪個身體部位」：手套在手、鞋子在腳。襪子也穿在腳上，但它是另一樣衣物，不是身體部位。例如：帽子之於頭，也是同樣的關係。",
         "The link is 'which body part it is worn on': a glove on the hand, a shoe on the foot. A sock is also worn on the foot, but it is another item, not a body part. Example: a hat is to the head in the same way.",
         "ទំនាក់ទំនងគឺ 'ពាក់លើផ្នែកណានៃរាងកាយ'៖ ស្រោមដៃនៅដៃ ស្បែកជើងនៅជើង។ ស្រោមជើងក៏ពាក់នៅជើងដែរ ប៉ុន្តែវាជារបស់ពាក់មួយទៀត មិនមែនផ្នែករាងកាយទេ។ ឧទាហរណ៍៖ មួកសម្រាប់ក្បាល ក៏ជាទំនាក់ទំនងដូចគ្នា។")),
    mc(T3("找規律（英文字母）：A、C、E、G、？", "Find the pattern (English letters): A, C, E, G, ?", "រកលំនាំ (អក្សរអង់គ្លេស)៖ A, C, E, G, ?"),
      ["H", "I", "J", "K"], 1,
      T3("每次跳過一個字母：A (B) C (D) E (F) G (H) I，所以是 I。例如：換成數字 A=1、C=3、E=5、G=7，下一個是第 9 個字母 I。",
         "Each step skips one letter: A (B) C (D) E (F) G (H) I, so I. Example: as numbers A=1, C=3, E=5, G=7, so next is the 9th letter, I.",
         "ជំហាននីមួយៗរំលងអក្សរមួយ៖ A (B) C (D) E (F) G (H) I ដូច្នេះគឺ I។ ឧទាហរណ៍៖ បើគិតជាលេខ A=១, C=៣, E=៥, G=៧ បន្ទាប់គឺអក្សរទី ៩ គឺ I។")),
    tf(T3("一天一共有 1,440 分鐘。", "A day has 1,440 minutes in total.", "មួយថ្ងៃមានសរុប ១.៤៤០ នាទី។"), true,
      T3("對。24 小時 × 60 分鐘 = 1,440 分鐘。例如：半天 12 小時就是 720 分鐘。",
         "True. 24 hours × 60 minutes = 1,440 minutes. Example: half a day, 12 hours, is 720 minutes.",
         "ត្រូវ។ ២៤ ម៉ោង × ៦០ នាទី = ១.៤៤០ នាទី។ ឧទាហរណ៍៖ កន្លះថ្ងៃ ១២ ម៉ោង គឺ ៧២០ នាទី។")),
    mc(T3("下面哪一個和其他三個不是同一類？", "Which one is not in the same group as the other three?", "តើមួយណាមិនមែនក្រុមដូចបីផ្សេងទៀត?"),
      [T3("香蕉", "Banana", "ចេក"), T3("芒果", "Mango", "ស្វាយ"), T3("鳳梨", "Pineapple", "ម្នាស់"), T3("馬鈴薯", "Potato", "ដំឡូងបារាំង")], 3,
      T3("香蕉、芒果、鳳梨都是水果，馬鈴薯是長在土裡的蔬菜。例如：水果盤會放芒果和鳳梨，但不會放馬鈴薯。",
         "Banana, mango and pineapple are fruits; a potato is a vegetable that grows in the ground. Example: a fruit plate has mango and pineapple, but no potato.",
         "ចេក ស្វាយ និងម្នាស់ជាផ្លែឈើ ឯដំឡូងបារាំងជាបន្លែដែលដុះក្នុងដី។ ឧទាហរណ៍៖ ចានផ្លែឈើដាក់ស្វាយ និងម្នាស់ ប៉ុន្តែមិនដាក់ដំឡូងបារាំងទេ។")),
    im(STRIP4,
      T3("圖中一共有幾個長方形？（一格的、兩格相連的……到整條的都要算）", "How many rectangles are in the picture? (Count single cells, two joined cells … up to the whole strip.)", "តើក្នុងរូបមានចតុកោណកែងប៉ុន្មាន? (រាប់ទាំងប្រអប់មួយ ប្រអប់ពីរជាប់គ្នា … រហូតដល់បន្ទះទាំងមូល)"),
      ["10", "8", "7", "4"], 0,
      T3("1 格的有 4 個、2 格的 3 個、3 格的 2 個、4 格的 1 個：4 + 3 + 2 + 1 = 10。例如：一排 4 個置物格，選 1 格、2 格相連……一共有 10 種選法。",
         "4 single cells, 3 of two cells, 2 of three cells, 1 of four: 4 + 3 + 2 + 1 = 10. Example: a row of 4 storage boxes can be chosen as 1 box, 2 joined boxes and so on – 10 ways in all.",
         "ប្រអប់មួយមាន ៤ ប្រអប់ពីរជាប់គ្នា ៣ ប្រអប់បី ២ ប្រអប់បួន ១៖ ៤ + ៣ + ២ + ១ = ១០។ ឧទាហរណ៍៖ ធ្នើ ៤ ប្រអប់មួយជួរ អាចជ្រើស ១ ប្រអប់ ២ ប្រអប់ជាប់គ្នា ... សរុប ១០ របៀប។")),
    mc(T3("醫生在醫院工作，那老師在哪裡工作？（找出一樣的關係）", "A doctor works in a hospital. Where does a teacher work? (Find the same link.)", "គ្រូពេទ្យធ្វើការនៅមន្ទីរពេទ្យ។ តើគ្រូបង្រៀនធ្វើការនៅឯណា? (រកទំនាក់ទំនងដូចគ្នា)"),
      [T3("書本", "Book", "សៀវភៅ"), T3("學生", "Student", "សិស្ស"), T3("學校", "School", "សាលារៀន"), T3("黑板", "Blackboard", "ក្តារខៀន")], 2,
      T3("關係是「人 → 工作地點」。書本、學生、黑板都跟老師有關，但不是工作的地方。例如：廚師之於餐廳，也是同樣的關係。",
         "The link is 'person → workplace'. Books, students and the blackboard are linked to teachers but are not a place of work. Example: a cook is to a restaurant in the same way.",
         "ទំនាក់ទំនងគឺ 'មនុស្ស → កន្លែងធ្វើការ'។ សៀវភៅ សិស្ស និងក្តារខៀន ទាក់ទងនឹងគ្រូ ប៉ុន្តែមិនមែនជាកន្លែងធ្វើការទេ។ ឧទាហរណ៍៖ ចុងភៅសម្រាប់ភោជនីយដ្ឋាន ក៏ជាទំនាក់ទំនងដូចគ្នា។")),
    mc(T3("找規律：1、2、4、7、11、？", "Find the pattern: 1, 2, 4, 7, 11, ?", "រកលំនាំ៖ ១, ២, ៤, ៧, ១១, ?"),
      ["14", "15", "16", "17"], 2,
      T3("相差是 1、2、3、4，下一次加 5：11 + 5 = 16。例如：第一天多學會 1 個動作、第二天多 2 個……每天增加的越來越多。",
         "The gaps are 1, 2, 3, 4, so next add 5: 11 + 5 = 16. Example: learning 1 more step on day one, 2 more on day two … the daily gain keeps growing.",
         "គម្លាតគឺ ១, ២, ៣, ៤ ដូច្នេះបន្ទាប់បូក ៥៖ ១១ + ៥ = ១៦។ ឧទាហរណ៍៖ ថ្ងៃទី ១ រៀនចេះបន្ថែម ១ ចលនា ថ្ងៃទី ២ បន្ថែម ២ ចលនា ... ការកើនរៀងរាល់ថ្ងៃកាន់តែច្រើន។")),
    im(ANALOG,
      T3("上面左邊的圖怎麼變成右邊的圖？照同樣的變法，問號應該是哪一個？", "How does the first picture on top change into the second? Using the same change, which option replaces the question mark?", "តើរូបទីមួយខាងលើផ្លាស់ប្តូរទៅជារូបទីពីរដោយរបៀបណា? ប្រើការផ្លាស់ប្តូរដូចគ្នា តើជម្រើសណាជំនួសសញ្ញាសួរ?"),
      ["A", "B", "C", "D"], 0,
      T3("變法有兩個：變小，而且從藍色變紅色。所以大藍方塊變成小紅方塊（A）；B 沒變色，C 沒變小，D 形狀錯了。例如：「大號藍衣 → 小號紅衣」的規則用在褲子上，就是小號紅褲。",
         "There are two changes: it gets smaller and turns from blue to red. So the big blue square becomes a small red square (A); B did not change colour, C did not shrink, D has the wrong shape. Example: the rule 'large blue shirt → small red shirt' applied to trousers gives small red trousers.",
         "មានការផ្លាស់ប្តូរពីរ៖ តូចជាងមុន និងប្តូរពីពណ៌ខៀវទៅក្រហម។ ដូច្នេះការ៉េខៀវធំ ក្លាយជាការ៉េក្រហមតូច (A)។ B មិនប្តូរពណ៌ C មិនតូចទេ D ខុសរាង។ ឧទាហរណ៍៖ ច្បាប់ 'អាវខៀវទំហំធំ → អាវក្រហមទំហំតូច' បើប្រើលើខោ គឺខោក្រហមទំហំតូច។")),
    mc(T3("白天和夜晚是相反的一對。照這個關係，跟夏天成對的是哪一個？", "Day and night are an opposite pair. By the same link, which one pairs with summer?", "ថ្ងៃ និងយប់ជាគូផ្ទុយគ្នា។ តាមទំនាក់ទំនងដូចគ្នា តើមួយណាជាគូនឹងរដូវក្តៅ?"),
      [T3("春天", "Spring", "រដូវផ្ការីក"), T3("秋天", "Autumn", "រដូវស្លឹកឈើជ្រុះ"), T3("雨季", "Rainy season", "រដូវវស្សា"), T3("冬天", "Winter", "រដូវរងា")], 3,
      T3("白天亮、夜晚暗，是相反的；夏天最熱、冬天最冷，也是相反的。春天和秋天是介於中間的季節。例如：熱水和冷水也是相反的一對。",
         "Day is light and night is dark – opposites; summer is the hottest season and winter the coldest – also opposites. Spring and autumn are in between. Example: hot water and cold water are also an opposite pair.",
         "ថ្ងៃភ្លឺ យប់ងងឹត ជាការផ្ទុយគ្នា រដូវក្តៅក្តៅបំផុត រដូវរងាត្រជាក់បំផុត ក៏ផ្ទុយគ្នាដែរ។ រដូវផ្ការីក និងរដូវស្លឹកឈើជ្រុះនៅចន្លោះកណ្តាល។ ឧទាហរណ៍៖ ទឹកក្តៅ និងទឹកត្រជាក់ ក៏ជាគូផ្ទុយគ្នា។")),
    tf(T3("「如果今天是假日，工廠就不開工。」今天工廠有開工，所以今天不是假日。", "'If today is a holiday, the factory does not open.' Today the factory is open, so today is not a holiday.", "'បើថ្ងៃនេះជាថ្ងៃឈប់សម្រាក រោងចក្រមិនបើកធ្វើការទេ។' ថ្ងៃនេះរោងចក្របើកធ្វើការ ដូច្នេះថ្ងៃនេះមិនមែនជាថ្ងៃឈប់សម្រាកទេ។"), true,
      T3("對。如果是假日，工廠一定不開工；現在工廠開工了，今天就不可能是假日。這是從結果反推回去。例如：「所有鳥都有羽毛」，一隻動物沒有羽毛，就一定不是鳥。",
         "True. If it were a holiday the factory would be closed; it is open, so it cannot be a holiday. This reasons backwards from the result. Example: 'every bird has feathers' – an animal with no feathers cannot be a bird.",
         "ត្រូវ។ បើជាថ្ងៃឈប់សម្រាក រោងចក្រប្រាកដជាបិទ ឥឡូវរោងចក្របើក ដូច្នេះថ្ងៃនេះមិនអាចជាថ្ងៃឈប់សម្រាកទេ។ នេះជាការគិតបញ្ច្រាសពីលទ្ធផល។ ឧទាហរណ៍៖ 'សត្វស្លាបគ្រប់ប្រភេទមានរោមស្លាប' សត្វដែលគ្មានរោមស្លាប មិនអាចជាសត្វស្លាបទេ។")),
    mc(T3("今天是星期五，再過 30 天是星期幾？", "Today is Friday. What day of the week will it be 30 days from now?", "ថ្ងៃនេះជាថ្ងៃសុក្រ។ តើ ៣០ ថ្ងៃទៀតជាថ្ងៃអ្វី?"),
      [T3("星期六", "Saturday", "ថ្ងៃសៅរ៍"), T3("星期日", "Sunday", "ថ្ងៃអាទិត្យ"), T3("星期一", "Monday", "ថ្ងៃច័ន្ទ"), T3("星期四", "Thursday", "ថ្ងៃព្រហស្បតិ៍")], 1,
      T3("每 7 天又是星期五：30 = 4 × 7 + 2，28 天後還是星期五，再 2 天是星期日。例如：星期五之後 7 天、14 天也都是星期五。",
         "Every 7 days it is Friday again: 30 = 4 × 7 + 2. After 28 days it is still Friday; 2 more days makes Sunday. Example: 7 and 14 days after a Friday are also Fridays.",
         "រៀងរាល់ ៧ ថ្ងៃ គឺថ្ងៃសុក្រម្តងទៀត៖ ៣០ = ៤ × ៧ + ២។ ក្រោយ ២៨ ថ្ងៃនៅតែថ្ងៃសុក្រ បន្ថែម ២ ថ្ងៃទៀតគឺថ្ងៃអាទិត្យ។ ឧទាហរណ៍៖ ៧ ថ្ងៃ និង ១៤ ថ្ងៃក្រោយថ្ងៃសុក្រ ក៏ជាថ្ងៃសុក្រដែរ។")),
    im(SO([rl(0), rl(-45), rl(-90), '?'], [rl(0), rl(-45), rl(-90), rl(-135)]),
      T3("方框裡的線每次照同樣的方向轉，問號應該是哪一個？", "The line in the box turns the same way each time. Which one replaces the question mark?", "បន្ទាត់ក្នុងប្រអប់បង្វិលទៅទិសដដែលរាល់ដង។ តើរូបណាជំនួសសញ្ញាសួរ?"),
      ["A", "B", "C", "D"], 3,
      T3("線每次逆時針轉 45 度：| → \\ → — → /，所以是 D。例如：電風扇的葉片也是每次往同一個方向轉一樣的角度。",
         "The line turns 45° anticlockwise each time: | → \\ → — → /, so D. Example: a fan blade also keeps turning by the same angle in the same direction.",
         "បន្ទាត់បង្វិល ៤៥ ដឺក្រេ ច្រាសទិសទ្រនិចនាឡិការាល់ដង៖ | → \\ → — → / ដូច្នេះគឺ D។ ឧទាហរណ៍៖ ស្លាបកង្ហារក៏បង្វិលមុំដដែលក្នុងទិសដដែលជានិច្ច។")),
    mc(T3("把一根木頭鋸成 5 段，每鋸一次要 2 分鐘，一共要幾分鐘？", "A log is sawn into 5 pieces. Each cut takes 2 minutes. How many minutes in total?", "អារឈើមួយដើមជា ៥ កំណាត់ ការអារម្តងៗចំណាយ ២ នាទី។ តើត្រូវការសរុបប៉ុន្មាននាទី?"),
      [T3("10 分鐘", "10 minutes", "១០ នាទី"), T3("8 分鐘", "8 minutes", "៨ នាទី"), T3("6 分鐘", "6 minutes", "៦ នាទី"), T3("12 分鐘", "12 minutes", "១២ នាទី")], 1,
      T3("鋸成 5 段只要鋸 4 次：4 × 2 = 8 分鐘。10 分鐘是把「段數」當成「鋸的次數」。例如：一條布剪成 3 段，只要剪 2 刀。",
         "5 pieces need only 4 cuts: 4 × 2 = 8 minutes. 10 minutes mixes up pieces and cuts. Example: cutting a strip of fabric into 3 pieces takes only 2 cuts.",
         "៥ កំណាត់ត្រូវអារតែ ៤ ដង៖ ៤ × ២ = ៨ នាទី។ ១០ នាទី គឺច្រឡំចំនួនកំណាត់ជាចំនួនដងអារ។ ឧទាហរណ៍៖ កាត់ក្រណាត់មួយបន្ទះជា ៣ កំណាត់ ត្រូវកាត់តែ ២ ដង។")),
    mc(T3("下面哪一個數字和其他三個不是同一類？", "Which number does not belong with the other three?", "តើលេខណាមិនមែនក្រុមដូចលេខបីផ្សេងទៀត?"),
      ["9", "15", "20", "27"], 2,
      T3("9、15、27 都是單數，也都是 3 的倍數；20 是雙數，也不能被 3 整除。例如：一盒裝 3 件，9、15、27 件都剛好裝滿，20 件會多出 2 件。",
         "9, 15 and 27 are odd and are all multiples of 3; 20 is even and cannot be divided by 3. Example: with 3 pieces per box, 9, 15 or 27 pieces fill boxes exactly, but 20 leaves 2 over.",
         "៩, ១៥ និង ២៧ ជាលេខសេស ហើយជាពហុគុណនៃ ៣ ឯ ២០ ជាលេខគូ ហើយចែកនឹង ៣ មិនដាច់។ ឧទាហរណ៍៖ ប្រអប់មួយដាក់ ៣ ដុំ ៩, ១៥ ឬ ២៧ ដុំ ដាក់ពេញល្មម ប៉ុន្តែ ២០ ដុំនៅសល់ ២ ដុំ។")),
    mc(T3("找規律（英文字母）：Z、X、V、T、？", "Find the pattern (English letters): Z, X, V, T, ?", "រកលំនាំ (អក្សរអង់គ្លេស)៖ Z, X, V, T, ?"),
      ["R", "S", "Q", "P"], 0,
      T3("從 Z 往回走，每次跳過一個字母：Z (Y) X (W) V (U) T (S) R。例如：換成數字就是 26、24、22、20、18，第 18 個字母是 R。",
         "Going backwards from Z, skipping one letter each time: Z (Y) X (W) V (U) T (S) R. Example: as numbers this is 26, 24, 22, 20, 18 – the 18th letter is R.",
         "ថយក្រោយពី Z រំលងអក្សរមួយរាល់ដង៖ Z (Y) X (W) V (U) T (S) R។ ឧទាហរណ៍៖ បើគិតជាលេខ គឺ ២៦, ២៤, ២២, ២០, ១៨ ហើយអក្សរទី ១៨ គឺ R។")),
    im(PYR,
      T3("這堆方塊一共有幾塊？（每一層都比上面一層多 1 塊）", "How many blocks are in this stack? (Each row has 1 more block than the row above.)", "តើគំនរដុំការ៉េនេះមានប៉ុន្មានដុំ? (ជួរនីមួយៗមានច្រើនជាងជួរខាងលើ ១ ដុំ)"),
      ["15", "12", "16", "10"], 0,
      T3("由上往下是 1、2、3、4、5 塊：1 + 2 + 3 + 4 + 5 = 15。例如：倉庫把紙箱疊成金字塔形，一層一層數再加起來就不會數錯。",
         "From top to bottom the rows have 1, 2, 3, 4, 5 blocks: 1 + 2 + 3 + 4 + 5 = 15. Example: when warehouse cartons are stacked like a pyramid, count each row and add them up to avoid mistakes.",
         "ពីលើចុះក្រោម ជួរនីមួយៗមាន ១, ២, ៣, ៤, ៥ ដុំ៖ ១ + ២ + ៣ + ៤ + ៥ = ១៥។ ឧទាហរណ៍៖ ពេលកេសក្នុងឃ្លាំងគររាងពីរ៉ាមីត រាប់ជួរនីមួយៗរួចបូកបញ្ចូលគ្នា ទើបមិនរាប់ខុស។")),
    tf(T3("「所有玫瑰都是花，有些花很快就謝了。」所以，一定有些玫瑰很快就謝了。", "'All roses are flowers. Some flowers fade quickly.' So some roses must fade quickly.", "'ផ្កាកុលាបទាំងអស់ជាផ្កា។ ផ្កាខ្លះឆាប់ស្រពោន។' ដូច្នេះ ប្រាកដជាមានផ្កាកុលាបខ្លះឆាប់ស្រពោន។"), false,
      T3("錯。很快謝的那些花可能全是別種花，不一定有玫瑰，所以推不出來。例如：「所有車縫工都是員工，有些員工會開車」，不能推出「有些車縫工會開車」。",
         "False. The flowers that fade quickly might all be other kinds, not roses, so this does not follow. Example: 'all sewers are staff; some staff can drive' does not prove that some sewers can drive.",
         "ខុស។ ផ្កាដែលឆាប់ស្រពោននោះ អាចជាផ្កាប្រភេទផ្សេងទាំងអស់ មិនប្រាកដថាមានផ្កាកុលាបទេ ដូច្នេះសន្និដ្ឋានបែបនេះមិនបាន។ ឧទាហរណ៍៖ 'ជាងដេរទាំងអស់ជាបុគ្គលិក បុគ្គលិកខ្លះចេះបើកឡាន' មិនអាចបញ្ជាក់ថាជាងដេរខ្លះចេះបើកឡានទេ។")),
    /* ── 二、中等：應用題、時鐘、圖形 ── */
    mc(T3("剪刀是用來「剪」的，那針是用來做什麼的？（找出一樣的關係）", "Scissors are used to cut. What is a needle used to do? (Find the same link.)", "កន្ត្រៃប្រើសម្រាប់កាត់។ តើម្ជុលប្រើសម្រាប់ធ្វើអ្វី? (រកទំនាក់ទំនងដូចគ្នា)"),
      [T3("線", "Thread", "អំបោះ"), T3("布", "Fabric", "ក្រណាត់"), T3("縫", "Sew", "ដេរ"), T3("頂針", "Thimble", "ស្រោមម្រាមដៃដេរ")], 2,
      T3("關係是「工具 → 它做的動作」：剪刀剪、針縫。線和布是材料，頂針是保護手指的用具，都不是動作。例如：掃把是用來掃地的，也是同樣的關係。",
         "The link is 'tool → the action it does': scissors cut, a needle sews. Thread and fabric are materials and a thimble protects the finger – none is an action. Example: a broom is used to sweep, the same kind of link.",
         "ទំនាក់ទំនងគឺ 'ឧបករណ៍ → សកម្មភាពដែលវាធ្វើ'៖ កន្ត្រៃកាត់ ម្ជុលដេរ។ អំបោះ និងក្រណាត់ជាវត្ថុធាតុ ស្រោមម្រាមដៃដេរការពារម្រាមដៃ មិនមែនជាសកម្មភាពទេ។ ឧទាហរណ៍៖ អំបោសប្រើសម្រាប់បោស ក៏ជាទំនាក់ទំនងដូចគ្នា។")),
    mc(T3("1 公尺等於 100 公分。照同樣「大單位 → 小單位」的關係，1 公斤等於多少？", "1 metre equals 100 centimetres. By the same 'big unit → small unit' link, 1 kilogram equals …?", "១ ម៉ែត្រស្មើ ១០០ សង់ទីម៉ែត្រ។ តាមទំនាក់ទំនង 'ឯកតាធំ → ឯកតាតូច' ដូចគ្នា តើ ១ គីឡូក្រាមស្មើប៉ុន្មាន?"),
      [T3("100 公克", "100 grams", "១០០ ក្រាម"), T3("1,000 公克", "1,000 grams", "១.០០០ ក្រាម"), T3("10 公克", "10 grams", "១០ ក្រាម"), T3("10,000 公克", "10,000 grams", "១០.០០០ ក្រាម")], 1,
      T3("1 公斤 = 1,000 公克，不是 100。每種單位的換算要分別記，不能照搬上一組的數字。例如：一袋 2 公斤的鈕扣就是 2,000 公克。",
         "1 kilogram = 1,000 grams, not 100. Learn each conversion on its own; don't just copy the number from the first pair. Example: a 2 kg bag of buttons weighs 2,000 grams.",
         "១ គីឡូក្រាម = ១.០០០ ក្រាម មិនមែន ១០០ ទេ។ ត្រូវចាំការប្តូរឯកតានីមួយៗដោយឡែក កុំចម្លងលេខពីគូទីមួយ។ ឧទាហរណ៍៖ ឡេវមួយថង់ ២ គីឡូក្រាម ធ្ងន់ ២.០០០ ក្រាម។")),
    im(S(clock(150, 70, 60, 10, 10, true), 300, 140),
      T3("紅色短針是時針、藍色長針是分針，現在是上午。再過 2 小時 55 分鐘是幾點？（24 小時制）", "The red short hand is the hour hand and the blue long hand is the minute hand; it is morning. What time will it be 2 hours 55 minutes later? (24-hour clock)", "ទ្រនិចខ្លីពណ៌ក្រហមជាទ្រនិចម៉ោង ទ្រនិចវែងពណ៌ខៀវជាទ្រនិចនាទី ឥឡូវជាពេលព្រឹក។ តើ ២ ម៉ោង ៥៥ នាទីទៀតជាម៉ោងប៉ុន្មាន? (ម៉ោង ២៤)"),
      ["12:55", "13:15", "14:05", "13:05"], 3,
      T3("時鐘是 10:10。加 2 小時是 12:10，再加 55 分鐘是 13:05（下午 1:05）。例如：10:10 開始一件要做 175 分鐘的工作，13:05 會做完。",
         "The clock shows 10:10. Adding 2 hours gives 12:10; adding 55 minutes gives 13:05 (1:05 pm). Example: a 175-minute job started at 10:10 finishes at 13:05.",
         "នាឡិកាបង្ហាញម៉ោង ១០:១០។ បូក ២ ម៉ោងបាន ១២:១០ បូក ៥៥ នាទីទៀតបាន ១៣:០៥ (ម៉ោង ១:០៥ រសៀល)។ ឧទាហរណ៍៖ ការងារ ១៧៥ នាទី ចាប់ផ្តើមម៉ោង ១០:១០ នឹងចប់ម៉ោង ១៣:០៥។")),
    tf(T3("數列 1、2、6、24、120 的下一個數是 720。", "In the series 1, 2, 6, 24, 120 the next number is 720.", "ក្នុងលំដាប់ ១, ២, ៦, ២៤, ១២០ លេខបន្ទាប់គឺ ៧២០។"), true,
      T3("對。每次乘的數多 1：×2、×3、×4、×5，下一次 ×6：120 × 6 = 720。例如：3 件衣服排成一排，有 1 × 2 × 3 = 6 種排法，就是這種乘法。",
         "True. The multiplier grows by 1 each time: ×2, ×3, ×4, ×5, so next ×6: 120 × 6 = 720. Example: 3 shirts can be lined up in 1 × 2 × 3 = 6 different orders – the same kind of multiplying.",
         "ត្រូវ។ លេខគុណកើនម្តង ១៖ ×២, ×៣, ×៤, ×៥ បន្ទាប់ ×៦៖ ១២០ × ៦ = ៧២០។ ឧទាហរណ៍៖ អាវ ៣ អាចតម្រៀបជាជួរបាន ១ × ២ × ៣ = ៦ របៀប គឺជាការគុណបែបនេះ។")),
    tf(T3("一個星期一共有 168 小時。", "A week has 168 hours in total.", "មួយសប្តាហ៍មានសរុប ១៦៨ ម៉ោង។"), true,
      T3("對。7 天 × 24 小時 = 168 小時。例如：每週工作 48 小時，還不到一週總時數的三分之一。",
         "True. 7 days × 24 hours = 168 hours. Example: a 48-hour working week is less than a third of all the hours in a week.",
         "ត្រូវ។ ៧ ថ្ងៃ × ២៤ ម៉ោង = ១៦៨ ម៉ោង។ ឧទាហរណ៍៖ ការងារ ៤៨ ម៉ោងក្នុងមួយសប្តាហ៍ តិចជាងមួយភាគបីនៃម៉ោងទាំងអស់ក្នុងមួយសប្តាហ៍។")),
    mc(T3("3 位工人 3 小時一共做好 3 件大衣。照同樣速度，6 位工人 6 小時可以做幾件？", "3 workers make 3 coats in 3 hours. At the same speed, how many coats can 6 workers make in 6 hours?", "កម្មករ ៣ នាក់ ធ្វើអាវធំបាន ៣ ក្នុងរយៈពេល ៣ ម៉ោង។ ក្នុងល្បឿនដូចគ្នា តើកម្មករ ៦ នាក់ ធ្វើបានប៉ុន្មានក្នុង ៦ ម៉ោង?"),
      ["9", "12", "6", "36"], 1,
      T3("每人 3 小時做 1 件。人數變 2 倍、時間也變 2 倍，件數就是 3 × 2 × 2 = 12。例如：6 人各做 6 小時，每人做 2 件，6 × 2 = 12。",
         "Each worker makes 1 coat in 3 hours. Twice the workers and twice the time gives 3 × 2 × 2 = 12. Example: 6 workers working 6 hours make 2 coats each, 6 × 2 = 12.",
         "កម្មករម្នាក់ធ្វើបាន ១ ក្នុង ៣ ម៉ោង។ មនុស្សកើនពីរដង ពេលវេលាក៏កើនពីរដង ចំនួនគឺ ៣ × ២ × ២ = ១២។ ឧទាហរណ៍៖ ៦ នាក់ ធ្វើម្នាក់ ៦ ម៉ោង បានម្នាក់ ២ ដូច្នេះ ៦ × ២ = ១២។")),
    mc(T3("找規律：1、3、6、10、15、？", "Find the pattern: 1, 3, 6, 10, 15, ?", "រកលំនាំ៖ ១, ៣, ៦, ១០, ១៥, ?"),
      ["20", "22", "25", "21"], 3,
      T3("相差是 2、3、4、5，下一次加 6：15 + 6 = 21。例如：紙杯疊成三角形，1 層 1 個、2 層共 3 個、3 層共 6 個，就是這個數列。",
         "The gaps are 2, 3, 4, 5, so next add 6: 15 + 6 = 21. Example: paper cups stacked in a triangle – 1 cup for one row, 3 for two rows, 6 for three rows – follow this series.",
         "គម្លាតគឺ ២, ៣, ៤, ៥ ដូច្នេះបន្ទាប់បូក ៦៖ ១៥ + ៦ = ២១។ ឧទាហរណ៍៖ កែវក្រដាសគររាងត្រីកោណ មួយជួរ ១ កែវ ពីរជួរសរុប ៣ បីជួរសរុប ៦ គឺតាមលំដាប់នេះ។")),
    im(BAL,
      T3("左邊天平是平的：1 個方塊和 2 個圓一樣重。右邊天平一邊放 2 個方塊和 1 個圓，另一邊要放幾個圓才會平衡？", "The left scale is level: 1 square weighs the same as 2 circles. The right scale has 2 squares and 1 circle on one side. How many circles must go on the other side to balance it?", "ជញ្ជីងខាងឆ្វេងស្មើ៖ ការ៉េ ១ ធ្ងន់ស្មើរង្វង់ ២។ ជញ្ជីងខាងស្តាំ ម្ខាងមានការ៉េ ២ និងរង្វង់ ១។ តើម្ខាងទៀតត្រូវដាក់រង្វង់ប៉ុន្មានទើបស្មើ?"),
      ["5", "4", "6", "3"], 0,
      T3("1 個方塊 = 2 個圓，所以 2 個方塊 = 4 個圓，再加 1 個圓 = 5 個圓。例如：1 包布和 2 包線一樣重，那 2 包布加 1 包線就和 5 包線一樣重。",
         "1 square = 2 circles, so 2 squares = 4 circles, plus 1 circle = 5 circles. Example: if 1 bag of fabric weighs as much as 2 bags of thread, then 2 bags of fabric plus 1 bag of thread weigh as much as 5 bags of thread.",
         "ការ៉េ ១ = រង្វង់ ២ ដូច្នេះការ៉េ ២ = រង្វង់ ៤ បូករង្វង់ ១ ទៀត = រង្វង់ ៥។ ឧទាហរណ៍៖ បើក្រណាត់ ១ ថង់ធ្ងន់ស្មើអំបោះ ២ ថង់ នោះក្រណាត់ ២ ថង់ និងអំបោះ ១ ថង់ ធ្ងន់ស្មើអំបោះ ៥ ថង់។")),
    tf(T3("一條 20 公尺長的路，在一邊每隔 5 公尺種一棵樹，頭尾兩端都要種，一共種 4 棵。", "Along one side of a 20 m road, a tree is planted every 5 m, including at both ends. That makes 4 trees in all.", "ផ្លូវមួយវែង ២០ ម៉ែត្រ ដាំដើមឈើម្ខាងរៀងរាល់ ៥ ម៉ែត្រ ហើយដាំទាំងចុងទាំងពីរ សរុបបាន ៤ ដើម។"), false,
      T3("錯，是 5 棵。20 ÷ 5 = 4 段，兩端都種時樹比段數多 1：4 + 1 = 5（在 0、5、10、15、20 公尺）。例如：4 格的柵欄要 5 根柱子。",
         "False – it is 5 trees. 20 ÷ 5 = 4 gaps; with trees at both ends there is one more tree than gaps: 4 + 1 = 5 (at 0, 5, 10, 15, 20 m). Example: a fence with 4 sections needs 5 posts.",
         "ខុស គឺ ៥ ដើម។ ២០ ÷ ៥ = ៤ ចន្លោះ ពេលដាំទាំងចុងសងខាង ដើមឈើច្រើនជាងចំនួនចន្លោះ ១៖ ៤ + ១ = ៥ (នៅ ០, ៥, ១០, ១៥, ២០ ម៉ែត្រ)។ ឧទាហរណ៍៖ របង ៤ ចន្លោះ ត្រូវការបង្គោល ៥។")),
    tf(T3("時鐘指著 3:00 時，時針和分針剛好成直角（90 度）。", "At 3:00 the hour hand and the minute hand make a right angle (90°).", "ពេលនាឡិកាចង្អុលម៉ោង ៣:០០ ទ្រនិចម៉ោង និងទ្រនិចនាទីបង្កើតជាមុំកែង (៩០ ដឺក្រេ)។"), true,
      T3("對。鐘面一圈 360 度分成 12 格，每格 30 度；3:00 時針指 3、分針指 12，相差 3 格 = 90 度。例如：9:00 也是直角。",
         "True. The clock face's 360° is split into 12 parts of 30°; at 3:00 the hour hand is on 3 and the minute hand on 12, 3 parts apart = 90°. Example: 9:00 is also a right angle.",
         "ត្រូវ។ មុខនាឡិកា ៣៦០ ដឺក្រេ ចែកជា ១២ ចំណែក ចំណែកនីមួយៗ ៣០ ដឺក្រេ។ ម៉ោង ៣:០០ ទ្រនិចម៉ោងនៅលេខ ៣ ទ្រនិចនាទីនៅលេខ ១២ ឃ្លាតគ្នា ៣ ចំណែក = ៩០ ដឺក្រេ។ ឧទាហរណ៍៖ ម៉ោង ៩:០០ ក៏ជាមុំកែងដែរ។")),
    im(SO([ring(0), ring(3), ring(6), '?'], [ring(0), ring(7), ring(1), ring(5)]),
      T3("黑點沿著圓圈上的 8 個位置移動，每次走一樣多格。問號應該是哪一個？", "The black dot moves round the 8 spots on the circle, the same number of spots each time. Which one replaces the question mark?", "ចំណុចខ្មៅផ្លាស់ទីលើទីតាំង ៨ នៅលើរង្វង់ ចំនួនទីតាំងដូចគ្នារាល់ដង។ តើរូបណាជំនួសសញ្ញាសួរ?"),
      ["A", "B", "C", "D"], 2,
      T3("黑點每次順時針走 3 格：第 0 → 3 → 6 → 9 格；一圈只有 8 格，9 − 8 = 1，就是最上面右邊那一格（C）。例如：8 人輪值，每次往後跳 3 人，超過最後一人就從頭接著數。",
         "The dot moves 3 spots clockwise each time: spot 0 → 3 → 6 → 9; a full circle has only 8 spots, so 9 − 8 = 1, the spot just right of the top (C). Example: on a rota of 8 people, jumping 3 people each time, you carry on from the start after the last person.",
         "ចំណុចផ្លាស់ទី ៣ ទីតាំងតាមទិសទ្រនិចនាឡិការាល់ដង៖ ទីតាំង ០ → ៣ → ៦ → ៩ មួយជុំមានតែ ៨ ទីតាំង ដូច្នេះ ៩ − ៨ = ១ គឺទីតាំងនៅខាងស្តាំទីតាំងលើបង្អស់ (C)។ ឧទាហរណ៍៖ វេនការងារ ៨ នាក់ លោតម្តង ៣ នាក់ ហួសអ្នកចុងក្រោយ ត្រូវរាប់បន្តពីដើមវិញ។")),
    mc(T3("找規律：2、6、12、20、30、？", "Find the pattern: 2, 6, 12, 20, 30, ?", "រកលំនាំ៖ ២, ៦, ១២, ២០, ៣០, ?"),
      ["36", "40", "42", "44"], 2,
      T3("相差是 4、6、8、10，下一次加 12：30 + 12 = 42。也可以看成 1×2、2×3、3×4、4×5、5×6，下一個 6×7 = 42。例如：看不出規律時，先把相鄰兩個數的相差寫出來。",
         "The gaps are 4, 6, 8, 10, so next add 12: 30 + 12 = 42. It is also 1×2, 2×3, 3×4, 4×5, 5×6, so next 6×7 = 42. Example: when you can't see the rule, first write down the gaps between neighbouring numbers.",
         "គម្លាតគឺ ៤, ៦, ៨, ១០ ដូច្នេះបន្ទាប់បូក ១២៖ ៣០ + ១២ = ៤២។ អាចមើលជា ១×២, ២×៣, ៣×៤, ៤×៥, ៥×៦ ផងដែរ បន្ទាប់គឺ ៦×៧ = ៤២។ ឧទាហរណ៍៖ ពេលមើលលំនាំមិនឃើញ ត្រូវសរសេរគម្លាតរវាងលេខជាប់គ្នាជាមុនសិន។")),
    mc(T3("找規律：4、9、7、12、10、？", "Find the pattern: 4, 9, 7, 12, 10, ?", "រកលំនាំ៖ ៤, ៩, ៧, ១២, ១០, ?"),
      ["15", "13", "8", "14"], 0,
      T3("規律是「加 5、減 2」輪流：4 + 5 = 9、9 − 2 = 7、7 + 5 = 12、12 − 2 = 10、10 + 5 = 15。例如：倉庫每天先進 5 箱、再出 2 箱，庫存就這樣一上一下慢慢變多。",
         "The rule alternates 'add 5, subtract 2': 4 + 5 = 9, 9 − 2 = 7, 7 + 5 = 12, 12 − 2 = 10, 10 + 5 = 15. Example: if a store room takes in 5 boxes and then sends out 2, stock goes up and down but slowly grows.",
         "លំនាំគឺ 'បូក ៥ ដក ២' ឆ្លាស់គ្នា៖ ៤ + ៥ = ៩, ៩ − ២ = ៧, ៧ + ៥ = ១២, ១២ − ២ = ១០, ១០ + ៥ = ១៥។ ឧទាហរណ៍៖ បើឃ្លាំងទទួល ៥ កេស រួចបញ្ចេញ ២ កេស ស្តុកឡើងចុះ ប៉ុន្តែកើនបន្តិចម្តងៗ។")),
    mc(T3("4 位同事排成一排。Mony 在最左邊；Rith 在 Mony 右邊，兩人中間隔一個人；Chenda 不在最右邊。Bopha 站在哪裡？", "4 co-workers stand in a row. Mony is on the far left; Rith is to Mony's right with one person between them; Chenda is not on the far right. Where is Bopha?", "មិត្តរួមការងារ ៤ នាក់ ឈរជាជួរ។ មុនី នៅខាងឆ្វេងបង្អស់ រិទ្ធ នៅខាងស្តាំ មុនី ដោយមានមនុស្សម្នាក់នៅចន្លោះ ចិន្តា មិននៅខាងស្តាំបង្អស់ទេ។ តើ បុប្ផា ឈរនៅឯណា?"),
      [T3("最左邊", "Far left", "ខាងឆ្វេងបង្អស់"), T3("左邊數來第 2 位", "2nd from the left", "ទីពីររាប់ពីឆ្វេង"), T3("左邊數來第 3 位", "3rd from the left", "ទីបីរាប់ពីឆ្វេង"), T3("最右邊", "Far right", "ខាងស្តាំបង្អស់")], 3,
      T3("Mony 第 1 位，Rith 隔一人是第 3 位，剩下第 2、第 4 位。Chenda 不在最右邊，所以 Chenda 第 2 位、Bopha 第 4 位（最右邊）。例如：排班時先填已經確定的人，再用剩下的條件排其他人。",
         "Mony is 1st and Rith, one person away, is 3rd, leaving places 2 and 4. Chenda is not on the far right, so Chenda is 2nd and Bopha is 4th (far right). Example: when making a rota, fill in the fixed people first, then use the other conditions.",
         "មុនី នៅទី ១ រិទ្ធ ឃ្លាតមួយនាក់ គឺទី ៣ នៅសល់ទី ២ និងទី ៤។ ចិន្តា មិននៅខាងស្តាំបង្អស់ ដូច្នេះ ចិន្តា ទី ២ ហើយ បុប្ផា ទី ៤ (ខាងស្តាំបង្អស់)។ ឧទាហរណ៍៖ ពេលរៀបវេន ដាក់អ្នកដែលច្បាស់រួចជាមុន ទើបប្រើលក្ខខណ្ឌផ្សេងទៀតរៀបអ្នកនៅសល់។")),
    im(S(clock(150, 70, 60, 10, 0, false), 300, 140),
      T3("這是從鏡子裡看到的時鐘（鐘面沒有數字，最上面是 12）。真正的時間是幾點？", "This is a clock seen in a mirror (no numbers on the face; 12 is at the top). What is the real time?", "នេះជានាឡិកាដែលមើលឃើញក្នុងកញ្ចក់ (មុខនាឡិកាគ្មានលេខ លេខ ១២ នៅខាងលើ)។ តើម៉ោងពិតប៉ុន្មាន?"),
      ["10:00", "2:00", "8:00", "4:00"], 1,
      T3("鏡子會左右對調：鏡子裡時針看起來指 10，其實是指 2；分針在 12 不變，所以是 2:00。快速算法：12:00 − 10:00 = 2:00。例如：鏡子裡看到 9:00，真正是 3:00。",
         "A mirror swaps left and right: the hour hand seems to point to 10 but really points to 2; the minute hand on 12 stays the same, so 2:00. Quick rule: 12:00 − 10:00 = 2:00. Example: 9:00 in a mirror is really 3:00.",
         "កញ្ចក់ប្តូរឆ្វេងស្តាំ៖ ក្នុងកញ្ចក់ ទ្រនិចម៉ោងមើលទៅចង្អុលលេខ ១០ ប៉ុន្តែតាមពិតចង្អុលលេខ ២ ទ្រនិចនាទីនៅលេខ ១២ ដដែល ដូច្នេះគឺ ២:០០។ វិធីងាយ៖ ១២:០០ − ១០:០០ = ២:០០។ ឧទាហរណ៍៖ ឃើញ ៩:០០ ក្នុងកញ្ចក់ ម៉ោងពិតគឺ ៣:០០។")),
    mc(T3("籠子裡有雞和兔子，一共 10 個頭、28 隻腳。兔子有幾隻？", "A cage holds chickens and rabbits: 10 heads and 28 legs in all. How many rabbits are there?", "ក្នុងទ្រុងមានមាន់ និងទន្សាយ សរុប ១០ ក្បាល និង ២៨ ជើង។ តើមានទន្សាយប៉ុន្មានក្បាល?"),
      ["3", "6", "7", "4"], 3,
      T3("先假設 10 隻都是雞：20 隻腳，還少 8 隻。每把 1 隻雞換成兔子就多 2 隻腳，8 ÷ 2 = 4 隻兔子（4 兔 16 腳 + 6 雞 12 腳 = 28）。例如：10 個頭、24 隻腳，就是 (24 − 20) ÷ 2 = 2 隻兔子。",
         "First suppose all 10 are chickens: 20 legs, 8 short. Each chicken swapped for a rabbit adds 2 legs, so 8 ÷ 2 = 4 rabbits (4 rabbits 16 legs + 6 chickens 12 legs = 28). Example: with 10 heads and 24 legs there are (24 − 20) ÷ 2 = 2 rabbits.",
         "ដំបូងសន្មតថាទាំង ១០ ជាមាន់៖ ២០ ជើង ខ្វះ ៨ ជើង។ ប្តូរមាន់ ១ ជាទន្សាយ បន្ថែម ២ ជើង ដូច្នេះ ៨ ÷ ២ = ទន្សាយ ៤ (ទន្សាយ ៤ មាន ១៦ ជើង + មាន់ ៦ មាន ១២ ជើង = ២៨)។ ឧទាហរណ៍៖ ១០ ក្បាល ២៤ ជើង គឺទន្សាយ (២៤ − ២០) ÷ ២ = ២។")),
    tf(T3("8 個人開會，每兩個人都互相握一次手，一共握 16 次。", "8 people meet and every two of them shake hands once. That makes 16 handshakes in all.", "មនុស្ស ៨ នាក់ប្រជុំ ហើយគ្រប់ពីរនាក់ចាប់ដៃគ្នាម្តង។ សរុបចាប់ដៃ ១៦ ដង។"), false,
      T3("錯，是 28 次。每人跟另外 7 人握手：8 × 7 = 56，但每次握手算到兩個人，要除以 2：56 ÷ 2 = 28。例如：4 個人就是 4 × 3 ÷ 2 = 6 次。",
         "False – it is 28. Each person shakes hands with the other 7: 8 × 7 = 56, but each handshake is counted twice, so 56 ÷ 2 = 28. Example: 4 people make 4 × 3 ÷ 2 = 6 handshakes.",
         "ខុស គឺ ២៨ ដង។ ម្នាក់ៗចាប់ដៃជាមួយ ៧ នាក់ទៀត៖ ៨ × ៧ = ៥៦ ប៉ុន្តែការចាប់ដៃម្តងៗត្រូវបានរាប់ពីរដង ដូច្នេះ ៥៦ ÷ ២ = ២៨។ ឧទាហរណ៍៖ មនុស្ស ៤ នាក់ ចាប់ដៃ ៤ × ៣ ÷ ២ = ៦ ដង។")),
    mc(T3("找規律：1、8、27、64、？", "Find the pattern: 1, 8, 27, 64, ?", "រកលំនាំ៖ ១, ៨, ២៧, ៦៤, ?"),
      ["100", "125", "128", "216"], 1,
      T3("這些是 1×1×1、2×2×2、3×3×3、4×4×4，下一個是 5×5×5 = 125。例如：每邊 5 個小方塊的大正方體，一共要 125 個小方塊。",
         "These are 1×1×1, 2×2×2, 3×3×3, 4×4×4, so next is 5×5×5 = 125. Example: a big cube with 5 small cubes along each edge needs 125 small cubes.",
         "ទាំងនេះគឺ ១×១×១, ២×២×២, ៣×៣×៣, ៤×៤×៤ បន្ទាប់គឺ ៥×៥×៥ = ១២៥។ ឧទាហរណ៍៖ គូបធំដែលមានគូបតូច ៥ តាមជ្រុងនីមួយៗ ត្រូវការគូបតូច ១២៥។")),
    mc(T3("一支球拍和一顆球共 1.10 美元，球拍比球貴 1.00 美元。球是多少錢？", "A racket and a ball cost US$1.10 together. The racket costs US$1.00 more than the ball. How much is the ball?", "រ៉ាកែតមួយ និងបាល់មួយ តម្លៃសរុប ១,១០ ដុល្លារ។ រ៉ាកែតថ្លៃជាងបាល់ ១,០០ ដុល្លារ។ តើបាល់ថ្លៃប៉ុន្មាន?"),
      ["$0.10", "$1.00", "$0.05", "$0.15"], 2,
      T3("球 0.05、球拍 1.05，加起來 1.10，相差 1.00。如果球 0.10，球拍就是 1.10，總共 1.20，不對。例如：遇到「貴多少」的題目，算完要把答案放回題目檢查一次。",
         "Ball 0.05 and racket 1.05 add up to 1.10, with a difference of 1.00. If the ball were 0.10, the racket would be 1.10 and the total 1.20 – wrong. Example: with 'costs more than' questions, put your answer back into the question to check.",
         "បាល់ ០,០៥ និងរ៉ាកែត ១,០៥ បូកគ្នា ១,១០ ហើយខុសគ្នា ១,០០។ បើបាល់ ០,១០ រ៉ាកែតគឺ ១,១០ សរុប ១,២០ ដែលខុស។ ឧទាហរណ៍៖ សំណួរ 'ថ្លៃជាងប៉ុន្មាន' ត្រូវយកចម្លើយដាក់ចូលសំណួរវិញ ដើម្បីពិនិត្យ។")),
    im(FOLD,
      T3("一張正方形的紙，左半邊往右對摺，在摺好的紙上打一個洞（黑點）。把紙打開後是哪一個？", "A square sheet of paper is folded in half, left side over to the right, and one hole (black dot) is punched through the folded paper. What does it look like when unfolded?", "ក្រដាសការ៉េមួយសន្លឹក បត់ពាក់កណ្តាលពីឆ្វេងទៅស្តាំ រួចចោះរន្ធមួយ (ចំណុចខ្មៅ) លើក្រដាសដែលបត់។ ពេលលាវិញ តើមើលទៅដូចរូបណា?"),
      ["A", "B", "C", "D"], 0,
      T3("打洞時同時穿過兩層紙，所以打開有 2 個洞，以摺線為鏡子左右對稱、高度一樣（A）。例如：剪紙花時對摺一次，剪一刀就會得到左右對稱的兩個圖案。",
         "The punch goes through both layers, so there are 2 holes when unfolded, mirror images across the fold line at the same height (A). Example: when cutting paper decorations, one cut on paper folded once gives two matching shapes on left and right.",
         "ការចោះឆ្លងកាត់ក្រដាសទាំងពីរស្រទាប់ ដូច្នេះពេលលាមានរន្ធ ២ ឆ្លុះគ្នាឆ្វេងស្តាំតាមបន្ទាត់បត់ ហើយកម្ពស់ដូចគ្នា (A)។ ឧទាហរណ៍៖ ពេលកាត់ក្រដាសលម្អ បត់ម្តង កាត់ម្តង បានរូបពីរឆ្លុះគ្នាឆ្វេងស្តាំ។")),
    /* ── 三、進階：多步推理 ── */
    tf(T3("2、3、5、7、11 這串數字的規律是「每次加 2」。", "The rule of the series 2, 3, 5, 7, 11 is 'add 2 each time'.", "លំនាំនៃលំដាប់ ២, ៣, ៥, ៧, ១១ គឺ 'បូក ២ រាល់ដង'។"), false,
      T3("錯。2 到 3 只加 1，7 到 11 加了 4。這些是質數（只能被 1 和自己整除的數），下一個是 13。例如：9 不是質數，因為 9 = 3 × 3。",
         "False. 2 to 3 adds only 1, and 7 to 11 adds 4. These are prime numbers (divisible only by 1 and themselves); the next is 13. Example: 9 is not prime because 9 = 3 × 3.",
         "ខុស។ ពី ២ ទៅ ៣ បូកតែ ១ ពី ៧ ទៅ ១១ បូក ៤។ ទាំងនេះជាចំនួនបឋម (ចែកដាច់តែនឹង ១ និងខ្លួនឯង) លេខបន្ទាប់គឺ ១៣។ ឧទាហរណ៍៖ ៩ មិនមែនចំនួនបឋមទេ ព្រោះ ៩ = ៣ × ៣។")),
    mc(T3("爸爸今年 36 歲，兒子 8 歲。幾年後爸爸的年齡剛好是兒子的 3 倍？", "A father is 36 and his son is 8. In how many years will the father be exactly 3 times as old as the son?", "ឪពុកអាយុ ៣៦ ឆ្នាំ កូនប្រុសអាយុ ៨ ឆ្នាំ។ តើប៉ុន្មានឆ្នាំទៀត អាយុឪពុកស្មើ ៣ ដងនៃអាយុកូន?"),
      [T3("6 年後", "In 6 years", "៦ ឆ្នាំទៀត"), T3("4 年後", "In 4 years", "៤ ឆ្នាំទៀត"), T3("8 年後", "In 8 years", "៨ ឆ្នាំទៀត"), T3("10 年後", "In 10 years", "១០ ឆ្នាំទៀត")], 0,
      T3("兩人永遠差 28 歲。爸爸是兒子 3 倍時，差距等於兒子年齡的 2 倍，所以兒子 14 歲：14 − 8 = 6 年後（42 = 3 × 14）。例如：4 年後是 40 和 12，40 ÷ 12 還不到 3 倍。",
         "The age gap is always 28. When the father is 3 times the son's age, the gap is twice the son's age, so the son is 14: 14 − 8 = 6 years (42 = 3 × 14). Example: in 4 years they are 40 and 12, and 40 ÷ 12 is not yet 3.",
         "គម្លាតអាយុតែងតែ ២៨ ឆ្នាំ។ ពេលឪពុកមានអាយុ ៣ ដងនៃកូន គម្លាតស្មើ ២ ដងនៃអាយុកូន ដូច្នេះកូនអាយុ ១៤៖ ១៤ − ៨ = ៦ ឆ្នាំទៀត (៤២ = ៣ × ១៤)។ ឧទាហរណ៍៖ ៤ ឆ្នាំទៀត គឺ ៤០ និង ១២ ហើយ ៤០ ÷ ១២ មិនទាន់ដល់ ៣ ដងទេ។")),
    tf(T3("A 比 B 重，B 比 C 重。那麼 C 有可能比 A 重。", "A is heavier than B, and B is heavier than C. Then C could be heavier than A.", "A ធ្ងន់ជាង B ហើយ B ធ្ងន់ជាង C។ ដូច្នេះ C អាចធ្ងន់ជាង A។"), false,
      T3("錯。A 比 B 重、B 又比 C 重，A 一定比 C 重，C 不可能比 A 重。例如：20 公斤 > 15 公斤 > 10 公斤，10 公斤那箱一定比 20 公斤那箱輕。",
         "False. If A is heavier than B and B heavier than C, A must be heavier than C; C cannot be heavier than A. Example: 20 kg > 15 kg > 10 kg, so the 10 kg box is surely lighter than the 20 kg box.",
         "ខុស។ បើ A ធ្ងន់ជាង B ហើយ B ធ្ងន់ជាង C នោះ A ប្រាកដជាធ្ងន់ជាង C ហើយ C មិនអាចធ្ងន់ជាង A ទេ។ ឧទាហរណ៍៖ ២០ គីឡូ > ១៥ គីឡូ > ១០ គីឡូ ដូច្នេះកេស ១០ គីឡូ ប្រាកដជាស្រាលជាងកេស ២០ គីឡូ។")),
    mc(T3("時鐘指著 3:30 時，時針和分針之間的較小夾角是幾度？", "At 3:30, what is the smaller angle between the hour hand and the minute hand?", "ពេលម៉ោង ៣:៣០ តើមុំតូចរវាងទ្រនិចម៉ោង និងទ្រនិចនាទីប៉ុន្មានដឺក្រេ?"),
      ["90°", "60°", "75°", "105°"], 2,
      T3("分針指 6，在 180 度。時針過了 3 又走半格：3.5 × 30 = 105 度。180 − 105 = 75 度。90 度是忘了時針也會走。例如：6:30 時時針不在 6，而是在 6 和 7 的正中間。",
         "The minute hand is on 6, at 180°. The hour hand has passed 3 by half a step: 3.5 × 30 = 105°. 180 − 105 = 75°. 90° forgets that the hour hand moves too. Example: at 6:30 the hour hand is not on 6 but halfway between 6 and 7.",
         "ទ្រនិចនាទីនៅលេខ ៦ គឺ ១៨០ ដឺក្រេ។ ទ្រនិចម៉ោងហួសលេខ ៣ កន្លះចំណែក៖ ៣,៥ × ៣០ = ១០៥ ដឺក្រេ។ ១៨០ − ១០៥ = ៧៥ ដឺក្រេ។ ៩០ ដឺក្រេ គឺភ្លេចថាទ្រនិចម៉ោងក៏ដើរដែរ។ ឧទាហរណ៍៖ ម៉ោង ៦:៣០ ទ្រនិចម៉ោងមិននៅលេខ ៦ ទេ គឺនៅពាក់កណ្តាលលេខ ៦ និង ៧។")),
    im(NUMGRID(['2', '4', '8', '3', '6', '12', '5', '10', '?']),
      T3("九宮格裡的數字有規律，問號應該是多少？", "The numbers in the 3 × 3 grid follow a rule. What number replaces the question mark?", "លេខក្នុងក្រឡា ៣ × ៣ មានលំនាំ។ តើលេខណាជំនួសសញ្ញាសួរ?"),
      ["15", "20", "25", "30"], 1,
      T3("每一橫列都是「乘 2、再乘 2」：2 → 4 → 8、3 → 6 → 12、5 → 10 → 20。15 是誤以為加 5。例如：產量每週加倍，5 打、10 打、20 打。",
         "Each row goes 'times 2, then times 2': 2 → 4 → 8, 3 → 6 → 12, 5 → 10 → 20. 15 is the mistake of adding 5. Example: output doubling each week – 5, 10, 20 dozen.",
         "ជួរដេកនីមួយៗគឺ 'គុណ ២ រួចគុណ ២ ទៀត'៖ ២ → ៤ → ៨, ៣ → ៦ → ១២, ៥ → ១០ → ២០។ ១៥ គឺកំហុសដែលគិតថាបូក ៥។ ឧទាហរណ៍៖ ផលិតកម្មកើនទ្វេដងរៀងរាល់សប្តាហ៍ ៥, ១០, ២០ ឡូ។")),
    mc(T3("找規律（英文字母）：A、B、D、G、K、？", "Find the pattern (English letters): A, B, D, G, K, ?", "រកលំនាំ (អក្សរអង់គ្លេស)៖ A, B, D, G, K, ?"),
      ["N", "O", "Q", "P"], 3,
      T3("字母位置是 1、2、4、7、11，相差 1、2、3、4，下一次加 5：11 + 5 = 16，第 16 個字母是 P。例如：把字母換成數字（A=1、B=2……）比較容易看出規律。",
         "The letter positions are 1, 2, 4, 7, 11 with gaps 1, 2, 3, 4, so next add 5: 11 + 5 = 16, and the 16th letter is P. Example: turning letters into numbers (A=1, B=2 …) makes the rule easier to see.",
         "ទីតាំងអក្សរគឺ ១, ២, ៤, ៧, ១១ គម្លាត ១, ២, ៣, ៤ ដូច្នេះបន្ទាប់បូក ៥៖ ១១ + ៥ = ១៦ ហើយអក្សរទី ១៦ គឺ P។ ឧទាហរណ៍៖ ប្តូរអក្សរជាលេខ (A=១, B=២ ...) ធ្វើឱ្យងាយមើលលំនាំ។")),
    mc(T3("30 位員工裡，18 人會說英文，15 人會說中文，5 人兩種都不會。兩種都會說的有幾人？", "Of 30 workers, 18 speak English, 15 speak Chinese and 5 speak neither. How many speak both?", "ក្នុងចំណោមបុគ្គលិក ៣០ នាក់ ១៨ នាក់ចេះនិយាយអង់គ្លេស ១៥ នាក់ចេះនិយាយចិន ហើយ ៥ នាក់មិនចេះទាំងពីរ។ តើមានប៉ុន្មាននាក់ចេះទាំងពីរ?"),
      ["3", "8", "10", "13"], 1,
      T3("至少會一種的是 30 − 5 = 25 人。18 + 15 = 33，多出來的 33 − 25 = 8 人就是兩種都會、被算了兩次的人。例如：畫兩個交疊的圓圈，中間重疊的部分就是這 8 人。",
         "Those who speak at least one are 30 − 5 = 25. 18 + 15 = 33, and the extra 33 − 25 = 8 are the people who speak both and were counted twice. Example: draw two overlapping circles – the shared middle part is these 8 people.",
         "អ្នកចេះយ៉ាងហោចណាស់មួយគឺ ៣០ − ៥ = ២៥ នាក់។ ១៨ + ១៥ = ៣៣ ហើយលើស ៣៣ − ២៥ = ៨ នាក់ គឺអ្នកចេះទាំងពីរ ដែលត្រូវបានរាប់ពីរដង។ ឧទាហរណ៍៖ គូររង្វង់ពីរត្រួតគ្នា ផ្នែកកណ្តាលដែលត្រួតគ្នាគឺ ៨ នាក់នេះ។")),
    tf(T3("某一年不是閏年，2 月 1 日是星期三，那麼同一年的 3 月 1 日也是星期三。", "In a year that is not a leap year, 1 February is a Wednesday. Then 1 March of that year is also a Wednesday.", "ក្នុងឆ្នាំដែលមិនមែនឆ្នាំអធិកសុរទិន ថ្ងៃទី ១ ខែកុម្ភៈ ជាថ្ងៃពុធ។ ដូច្នេះថ្ងៃទី ១ ខែមីនា ឆ្នាំដដែល ក៏ជាថ្ងៃពុធដែរ។"), true,
      T3("對。不是閏年的 2 月有 28 天，剛好 4 個星期，所以 3 月 1 日跟 2 月 1 日是星期幾一樣。例如：閏年 2 月有 29 天，3 月 1 日就會變成星期四。",
         "True. In a non-leap year February has 28 days, exactly 4 weeks, so 1 March falls on the same weekday as 1 February. Example: in a leap year February has 29 days, so 1 March would be a Thursday.",
         "ត្រូវ។ ឆ្នាំមិនមែនអធិកសុរទិន ខែកុម្ភៈមាន ២៨ ថ្ងៃ ស្មើ ៤ សប្តាហ៍ល្មម ដូច្នេះថ្ងៃទី ១ មីនា ជាថ្ងៃដូចថ្ងៃទី ១ កុម្ភៈ។ ឧទាហរណ៍៖ ឆ្នាំអធិកសុរទិន ខែកុម្ភៈមាន ២៩ ថ្ងៃ ថ្ងៃទី ១ មីនា នឹងក្លាយជាថ្ងៃព្រហស្បតិ៍។")),
    im(NUMPYR,
      T3("數字金字塔：每一格等於它正下方兩格相加。最上面的問號是多少？", "Number pyramid: each box equals the sum of the two boxes just below it. What is the top number?", "ពីរ៉ាមីតលេខ៖ ប្រអប់នីមួយៗស្មើផលបូកនៃប្រអប់ពីរនៅខាងក្រោមវា។ តើលេខនៅកំពូលជាប៉ុន្មាន?"),
      ["10", "15", "18", "13"], 3,
      T3("先算中間一層：2 + 3 = 5、3 + 5 = 8，再算最上面：5 + 8 = 13。10 是把最下面三個直接相加。例如：最下面是 1、2、3 時，中間是 3、5，最上面是 8。",
         "First the middle row: 2 + 3 = 5 and 3 + 5 = 8; then the top: 5 + 8 = 13. 10 just adds the three bottom numbers. Example: with 1, 2, 3 at the bottom, the middle is 3 and 5 and the top is 8.",
         "គណនាជួរកណ្តាលមុន៖ ២ + ៣ = ៥ និង ៣ + ៥ = ៨ បន្ទាប់មកកំពូល៖ ៥ + ៨ = ១៣។ ១០ គឺគ្រាន់តែបូកលេខបីខាងក្រោម។ ឧទាហរណ៍៖ បើខាងក្រោមជា ១, ២, ៣ ជួរកណ្តាលគឺ ៣ និង ៥ ហើយកំពូលគឺ ៨។")),
    mc(T3("Dara 一個人做完一批貨要 6 小時，Sok 一個人只要 3 小時。兩人一起做（速度不變），要幾小時做完？", "Dara alone needs 6 hours to finish a batch; Sok alone needs only 3 hours. Working together at the same speeds, how long will they take?", "ដារ៉ា ម្នាក់ឯងត្រូវការ ៦ ម៉ោង ដើម្បីធ្វើទំនិញមួយឡូតិ៍ចប់ សុខ ម្នាក់ឯងត្រូវការតែ ៣ ម៉ោង។ បើធ្វើជាមួយគ្នា (ល្បឿនដដែល) តើត្រូវការប៉ុន្មានម៉ោង?"),
      [T3("2 小時", "2 hours", "២ ម៉ោង"), T3("4.5 小時", "4.5 hours", "៤,៥ ម៉ោង"), T3("1.5 小時", "1.5 hours", "១,៥ ម៉ោង"), T3("9 小時", "9 hours", "៩ ម៉ោង")], 0,
      T3("Dara 每小時做 1/6，Sok 每小時做 1/3 = 2/6，一起每小時做 3/6 = 一半，所以 2 小時做完。4.5 是把兩個時間平均，不對。例如：兩人各要 4 小時，一起做就是 2 小時。",
         "Dara does 1/6 per hour and Sok 1/3 = 2/6, so together 3/6 = half per hour, finishing in 2 hours. 4.5 averages the two times, which is wrong. Example: two people who each need 4 hours finish together in 2 hours.",
         "ដារ៉ា ធ្វើបាន ១/៦ ក្នុងមួយម៉ោង សុខ ១/៣ = ២/៦ រួមគ្នា ៣/៦ = ពាក់កណ្តាលក្នុងមួយម៉ោង ដូច្នេះចប់ក្នុង ២ ម៉ោង។ ៤,៥ គឺយកពេលទាំងពីរមកធ្វើមធ្យម ដែលខុស។ ឧទាហរណ៍៖ មនុស្សពីរនាក់ ម្នាក់ៗត្រូវការ ៤ ម៉ោង ធ្វើជាមួយគ្នាចប់ក្នុង ២ ម៉ោង។")),
    mc(T3("一個時鐘每小時慢 2 分鐘。中午 12:00 把它調準，到真正的下午 6:00 時，這個時鐘顯示幾點？", "A clock loses 2 minutes every hour. It is set right at 12:00 noon. When the real time is 6:00 pm, what does this clock show?", "នាឡិកាមួយយឺត ២ នាទីរៀងរាល់ម៉ោង។ គេកែវាឱ្យត្រូវនៅម៉ោង ១២:០០ ថ្ងៃត្រង់។ ពេលម៉ោងពិតជា ៦:០០ ល្ងាច តើនាឡិកានេះបង្ហាញម៉ោងប៉ុន្មាន?"),
      ["5:52", "6:12", "5:48", "5:58"], 2,
      T3("過了 6 小時，每小時慢 2 分鐘，共慢 12 分鐘：6:00 − 12 分鐘 = 5:48。6:12 是當成快了。例如：打卡鐘每天慢 5 分鐘，一週沒調就慢 35 分鐘，所以要定期對時。",
         "6 hours pass at 2 minutes slow per hour, 12 minutes slow in all: 6:00 − 12 minutes = 5:48. 6:12 treats it as fast. Example: a time clock that loses 5 minutes a day is 35 minutes slow after a week, so it must be checked regularly.",
         "កន្លងទៅ ៦ ម៉ោង យឺត ២ នាទីក្នុងមួយម៉ោង សរុបយឺត ១២ នាទី៖ ៦:០០ − ១២ នាទី = ៥:៤៨។ ៦:១២ គឺគិតថាវាលឿន។ ឧទាហរណ៍៖ ម៉ាស៊ីនស្កេនម៉ោងយឺត ៥ នាទីក្នុងមួយថ្ងៃ មួយសប្តាហ៍មិនកែ នឹងយឺត ៣៥ នាទី ដូច្នេះត្រូវផ្ទៀងម៉ោងជាប្រចាំ។")),
    tf(T3("從 1 到 100（包含 100）的整數裡，雙數一共有 50 個。", "Among the whole numbers from 1 to 100 (including 100), there are 50 even numbers.", "ក្នុងចំនួនគត់ពី ១ ដល់ ១០០ (រួមទាំង ១០០) មានលេខគូសរុប ៥០។"), true,
      T3("對。2、4、6……100，就是 2 × 1 到 2 × 50，一共 50 個；單數也是 50 個。例如：1 到 10 裡的雙數是 2、4、6、8、10，共 5 個。",
         "True. 2, 4, 6 … 100 are 2 × 1 up to 2 × 50, so 50 of them; there are also 50 odd numbers. Example: from 1 to 10 the even numbers are 2, 4, 6, 8, 10 – five in all.",
         "ត្រូវ។ ២, ៤, ៦ ... ១០០ គឺ ២ × ១ ដល់ ២ × ៥០ សរុប ៥០ ហើយលេខសេសក៏ ៥០ ដែរ។ ឧទាហរណ៍៖ ពី ១ ដល់ ១០ លេខគូគឺ ២, ៤, ៦, ៨, ១០ សរុប ៥។")),
    im(ROW([fr(4, 2), fr(6, 3), fr(3, 2), fr(2, 1)]),
      T3("每個方框裡塗藍色的部分佔多少？哪一個和其他三個不一樣？", "How much of each box is shaded blue? Which one is different from the other three?", "ក្នុងប្រអប់នីមួយៗ ផ្នែកពណ៌ខៀវមានប៉ុន្មាន? តើមួយណាខុសពីបីផ្សេងទៀត?"),
      ["A", "B", "C", "D"], 2,
      T3("A 是 2/4、B 是 3/6、D 是 1/2，其實都是一半；C 是 3 格塗 2 格 = 2/3，比一半多。例如：一條布剪 4 段用掉 2 段，跟剪 2 段用掉 1 段一樣，都是用了一半。",
         "A is 2/4, B is 3/6 and D is 1/2 – all really one half; C has 2 of 3 parts shaded = 2/3, more than half. Example: cutting fabric into 4 pieces and using 2 is the same as cutting it into 2 and using 1 – half either way.",
         "A គឺ ២/៤ B គឺ ៣/៦ និង D គឺ ១/២ តាមពិតសុទ្ធតែពាក់កណ្តាល ឯ C លាបពណ៌ ២ ក្នុង ៣ ចំណែក = ២/៣ ច្រើនជាងពាក់កណ្តាល។ ឧទាហរណ៍៖ កាត់ក្រណាត់ជា ៤ កំណាត់ ប្រើ ២ ដូចនឹងកាត់ជា ២ ប្រើ ១ គឺប្រើពាក់កណ្តាលដូចគ្នា។")),
    mc(T3("找規律：3、5、9、17、33、？", "Find the pattern: 3, 5, 9, 17, 33, ?", "រកលំនាំ៖ ៣, ៥, ៩, ១៧, ៣៣, ?"),
      ["65", "64", "66", "49"], 0,
      T3("每次「乘 2 再減 1」：3 × 2 − 1 = 5、5 × 2 − 1 = 9……33 × 2 − 1 = 65。也可以看相差 2、4、8、16，下一次加 32。例如：相差每次變 2 倍時，數字會長得很快。",
         "Each step is 'times 2, minus 1': 3 × 2 − 1 = 5, 5 × 2 − 1 = 9 … 33 × 2 − 1 = 65. Or see the gaps 2, 4, 8, 16, so next add 32. Example: when the gap doubles each time, the numbers grow very fast.",
         "ជំហាននីមួយៗគឺ 'គុណ ២ ដក ១'៖ ៣ × ២ − ១ = ៥, ៥ × ២ − ១ = ៩ ... ៣៣ × ២ − ១ = ៦៥។ ឬមើលគម្លាត ២, ៤, ៨, ១៦ បន្ទាប់បូក ៣២។ ឧទាហរណ៍៖ ពេលគម្លាតកើនទ្វេដងរាល់ដង លេខកើនលឿនណាស់។")),
    mc(T3("有三個箱子，分別貼著「蘋果」「橘子」「混合」，但三張標籤全都貼錯了。你只能從一個箱子拿出一顆水果來看，從哪一箱拿，才能知道每一箱裝的是什麼？", "Three boxes are labelled 'Apples', 'Oranges' and 'Mixed', but all three labels are wrong. You may take out and look at one fruit from one box only. Which box should you choose to know what every box holds?", "មានប្រអប់បី បិទស្លាក 'ប៉ោម' 'ក្រូច' និង 'លាយគ្នា' ប៉ុន្តែស្លាកទាំងបីបិទខុសទាំងអស់។ អ្នកអាចយកផ្លែឈើមួយពីប្រអប់តែមួយមកមើល។ តើត្រូវយកពីប្រអប់ណា ទើបដឹងថាប្រអប់នីមួយៗមានអ្វី?"),
      [T3("貼「蘋果」的箱子", "The box labelled 'Apples'", "ប្រអប់ស្លាក 'ប៉ោម'"), T3("貼「橘子」的箱子", "The box labelled 'Oranges'", "ប្រអប់ស្លាក 'ក្រូច'"), T3("哪一箱都一樣", "Any box works the same", "ប្រអប់ណាក៏ដូចគ្នា"), T3("貼「混合」的箱子", "The box labelled 'Mixed'", "ប្រអប់ស្លាក 'លាយគ្នា'")], 3,
      T3("貼「混合」的箱子一定不是混合，所以只裝一種。拿出蘋果，它就是蘋果箱；貼「橘子」的不能是橘子，只剩混合；貼「蘋果」的就是橘子。例如：拿出橘子時，也能用同樣方法推出三箱。",
         "The 'Mixed' box cannot be mixed, so it holds only one kind. If you pull out an apple, it is the apple box; the 'Oranges' box cannot be oranges, so it is mixed; the 'Apples' box is oranges. Example: if you pull out an orange, the same steps work out all three boxes.",
         "ប្រអប់ស្លាក 'លាយគ្នា' មិនអាចលាយគ្នាទេ ដូច្នេះមានតែមួយប្រភេទ។ បើយកបានប៉ោម វាជាប្រអប់ប៉ោម ប្រអប់ស្លាក 'ក្រូច' មិនអាចជាក្រូច ដូច្នេះជាប្រអប់លាយគ្នា ហើយប្រអប់ស្លាក 'ប៉ោម' គឺក្រូច។ ឧទាហរណ៍៖ បើយកបានក្រូច ក៏ប្រើវិធីដដែលរកឃើញប្រអប់ទាំងបី។")),
    im(EIGHT,
      T3("大正方形被分成 8 個一樣大的三角形，藍色部分佔整個正方形的多少？", "The big square is cut into 8 equal triangles. What fraction of the whole square is blue?", "ការ៉េធំត្រូវបានចែកជាត្រីកោណស្មើគ្នា ៨។ តើផ្នែកពណ៌ខៀវស្មើប៉ុន្មានភាគនៃការ៉េទាំងមូល?"),
      ["1/4", "3/8", "1/2", "3/4"], 1,
      T3("8 塊裡有 3 塊是藍色，就是 3/8。1/4 是 2 塊，1/2 是 4 塊。例如：一盒 8 個麵包吃掉 3 個，就是吃了 3/8。",
         "3 of the 8 pieces are blue, so 3/8. 1/4 would be 2 pieces and 1/2 would be 4. Example: eating 3 rolls from a box of 8 means eating 3/8 of the box.",
         "ក្នុងចំណោម ៨ ចំណែក មាន ៣ ពណ៌ខៀវ ដូច្នេះគឺ ៣/៨។ ១/៤ គឺ ២ ចំណែក ១/២ គឺ ៤ ចំណែក។ ឧទាហរណ៍៖ នំប៉័ងមួយប្រអប់ ៨ ដុំ ញ៉ាំអស់ ៣ គឺញ៉ាំ ៣/៨។")),
    mc(T3("找規律：1、4、13、40、？", "Find the pattern: 1, 4, 13, 40, ?", "រកលំនាំ៖ ១, ៤, ១៣, ៤០, ?"),
      ["80", "120", "121", "160"], 2,
      T3("每次「乘 3 再加 1」：1 × 3 + 1 = 4、4 × 3 + 1 = 13、13 × 3 + 1 = 40、40 × 3 + 1 = 121。120 是忘了加 1。例如：看相差 3、9、27 每次是 3 倍，下一次加 81：40 + 81 = 121。",
         "Each step is 'times 3, plus 1': 1 × 3 + 1 = 4, 4 × 3 + 1 = 13, 13 × 3 + 1 = 40, 40 × 3 + 1 = 121. 120 forgets the +1. Example: the gaps 3, 9, 27 triple each time, so next add 81: 40 + 81 = 121.",
         "ជំហាននីមួយៗគឺ 'គុណ ៣ បូក ១'៖ ១ × ៣ + ១ = ៤, ៤ × ៣ + ១ = ១៣, ១៣ × ៣ + ១ = ៤០, ៤០ × ៣ + ១ = ១២១។ ១២០ គឺភ្លេចបូក ១។ ឧទាហរណ៍៖ គម្លាត ៣, ៩, ២៧ កើន ៣ ដងរាល់ដង បន្ទាប់បូក ៨១៖ ៤០ + ៨១ = ១២១។")),
    mc(T3("某個島上的人只有兩種：永遠說真話的人，和永遠說謊的人。甲說：「我們兩個（甲和乙）都是說謊的人。」甲和乙各是哪一種？", "On an island everyone either always tells the truth or always lies. A says: 'We two (A and B) are both liars.' What are A and B?", "នៅលើកោះមួយ មនុស្សមានតែពីរប្រភេទ៖ អ្នកនិយាយការពិតជានិច្ច និងអ្នកកុហកជានិច្ច។ A និយាយថា៖ 'យើងទាំងពីរ (A និង B) សុទ្ធតែជាអ្នកកុហក។' តើ A និង B ជាប្រភេទណា?"),
      [T3("甲說謊，乙說真話", "A lies, B tells the truth", "A កុហក B និយាយការពិត"), T3("甲說真話，乙說謊", "A tells the truth, B lies", "A និយាយការពិត B កុហក"), T3("兩人都說謊", "Both lie", "ទាំងពីរកុហក"), T3("兩人都說真話", "Both tell the truth", "ទាំងពីរនិយាយការពិត")], 0,
      T3("如果甲說真話，他就承認自己說謊，互相矛盾；所以甲說謊。甲的話是假的，表示「兩個都說謊」不成立，乙就是說真話的人。例如：這類題目先假設一種情況，看會不會矛盾，矛盾就換另一種。",
         "If A told the truth, he would be admitting he is a liar – a contradiction, so A lies. A's statement is false, so 'both are liars' is not true, which means B tells the truth. Example: in such puzzles, assume one case, check for a contradiction, and if there is one, switch to the other case.",
         "បើ A និយាយការពិត គាត់ទទួលស្គាល់ថាខ្លួនកុហក ដែលផ្ទុយគ្នា ដូច្នេះ A កុហក។ សម្តីរបស់ A មិនពិត មានន័យថា 'ទាំងពីរកុហក' មិនត្រូវ ដូច្នេះ B ជាអ្នកនិយាយការពិត។ ឧទាហរណ៍៖ សំណួរបែបនេះ សន្មតករណីមួយជាមុន មើលថាផ្ទុយគ្នាឬអត់ បើផ្ទុយ ប្តូរទៅករណីមួយទៀត។")),
    mc(T3("8 顆外觀一樣的鈕扣裡有 1 顆比較重。用一台天平（沒有砝碼），最少要秤幾次，才一定能找出那顆重的？", "Among 8 identical-looking buttons, 1 is heavier. Using a balance scale (no weights), what is the fewest number of weighings that is always enough to find the heavy one?", "ក្នុងចំណោមឡេវ ៨ គ្រាប់ដែលមើលទៅដូចគ្នា មាន ១ គ្រាប់ធ្ងន់ជាង។ ប្រើជញ្ជីងពីរចាន (គ្មានកូនថ្លឹង) តើត្រូវថ្លឹងយ៉ាងតិចប៉ុន្មានដង ទើបប្រាកដថារកឃើញគ្រាប់ធ្ងន់?"),
      ["1", "4", "3", "2"], 3,
      T3("分成 3、3、2 三組。先秤 3 對 3：一邊重，重的就在那 3 顆裡，再拿其中 2 顆秤 1 次就知道；平衡的話，重的在剩下 2 顆裡，秤 1 次就知道。所以是 2 次。例如：9 顆也只要 2 次（分成 3、3、3）。",
         "Split them 3, 3, 2. Weigh 3 against 3: if one side is heavier, the heavy button is among those 3 – weigh 2 of them once more to find it; if they balance, it is in the last 2 – one weighing finds it. So 2 weighings. Example: 9 buttons also need only 2 (split 3, 3, 3).",
         "បែងចែកជា ៣, ៣, ២។ ថ្លឹង ៣ ទល់ ៣៖ បើម្ខាងធ្ងន់ គ្រាប់ធ្ងន់នៅក្នុង ៣ គ្រាប់នោះ ថ្លឹង ២ គ្រាប់ក្នុងចំណោមនោះម្តងទៀតក៏ដឹង បើស្មើគ្នា គ្រាប់ធ្ងន់នៅក្នុង ២ គ្រាប់ចុងក្រោយ ថ្លឹងម្តងក៏ដឹង។ ដូច្នេះ ២ ដង។ ឧទាហរណ៍៖ ៩ គ្រាប់ក៏ត្រូវការតែ ២ ដង (ចែក ៣, ៣, ៣)។")),
    tf(T3("12 點以後，時針和分針第一次再重疊，是在 1 點整。", "After 12 o'clock, the hour and minute hands next overlap at exactly 1 o'clock.", "ក្រោយម៉ោង ១២ ទ្រនិចម៉ោង និងទ្រនិចនាទីត្រួតគ្នាម្តងទៀតជាលើកដំបូង នៅម៉ោង ១ គត់។"), false,
      T3("錯。1:00 時分針在 12、時針在 1，還沒重疊；分針要再追 5 分多鐘，大約 1:05 才重疊。例如：一天 24 小時裡，兩針只重疊 22 次，不是 24 次。",
         "False. At 1:00 the minute hand is on 12 and the hour hand on 1, so they don't overlap; the minute hand needs just over 5 more minutes to catch up, at about 1:05. Example: in a 24-hour day the hands overlap only 22 times, not 24.",
         "ខុស។ ម៉ោង ១:០០ ទ្រនិចនាទីនៅលេខ ១២ ទ្រនិចម៉ោងនៅលេខ ១ មិនទាន់ត្រួតគ្នាទេ ទ្រនិចនាទីត្រូវដេញតាមជាង ៥ នាទីទៀត ប្រហែលម៉ោង ១:០៥ ទើបត្រួតគ្នា។ ឧទាហរណ៍៖ ក្នុងមួយថ្ងៃ ២៤ ម៉ោង ទ្រនិចទាំងពីរត្រួតគ្នាតែ ២២ ដង មិនមែន ២៤ ដងទេ។"))
  ]);

  /* 說明與教材：IQ 推理第 1 回 */
  const t = (window.QUIZ_V2 || []).find(x => x.id === 'iq1');
  if (t) {
    t.intro = T3("IQ 推理練習：數列、字母、類比、找不同、邏輯、應用題、日曆時鐘和圖形，共 60 題、約 60 分鐘，60 分及格，每題都有解說。這只是推理練習，不是正式或臨床的 IQ 分數。",
      "IQ reasoning practice: number and letter series, analogies, odd one out, logic, word problems, calendars and clocks, and pictures – 60 items, about 60 minutes, pass mark 60, with an explanation for every item. It is practice only, not an official or clinical IQ score.",
      "លំហាត់ហ្វឹកហាត់ការគិត IQ៖ លំដាប់លេខ អក្សរ ការប្រៀបធៀប រកមួយខុសគេ តក្កវិជ្ជា លំហាត់គណនា ប្រតិទិន នាឡិកា និងរូបភាព សរុប ៦០ សំណួរ ប្រហែល ៦០ នាទី ពិន្ទុជាប់ ៦០ ហើយសំណួរនីមួយៗមានការពន្យល់។ នេះគ្រាន់តែជាលំហាត់ មិនមែនពិន្ទុ IQ ផ្លូវការ ឬពិន្ទុវេជ្ជសាស្ត្រទេ។");
    if (!t.lesson) t.lesson = [
      { h: T3("一、數列：先看相差", "1. Number series: look at the gaps first", "១. លំដាប់លេខ៖ មើលគម្លាតជាមុន"),
        p: T3("1. 把相鄰兩數的相差寫出來：一樣（3、6、9）是加固定數；相差越來越大（1、2、4、7）就再看相差的規律。\n2. 相差不規則時，試試乘除：×2（5、10、20）、×3＋1（1、4、13、40）。\n3. 也可能是兩種規則輪流（+5、−2），或是平方、立方（1、8、27、64）。\n例子：2、6、12、20 → 相差 4、6、8 → 下一次加 10。",
              "1. Write down the gap between neighbouring numbers: equal gaps (3, 6, 9) mean adding a fixed number; growing gaps (1, 2, 4, 7) need another look at the gaps.\n2. If the gaps are irregular, try multiplying: ×2 (5, 10, 20), ×3 + 1 (1, 4, 13, 40).\n3. Two rules may take turns (+5, −2), or the numbers may be squares or cubes (1, 8, 27, 64).\nExample: 2, 6, 12, 20 → gaps 4, 6, 8 → next add 10.",
              "១. សរសេរគម្លាតរវាងលេខជាប់គ្នា៖ គម្លាតស្មើ (៣, ៦, ៩) គឺបូកលេខថេរ គម្លាតកើនឡើង (១, ២, ៤, ៧) ត្រូវមើលលំនាំនៃគម្លាតម្តងទៀត។\n២. បើគម្លាតមិនទៀង សាកល្បងគុណ៖ ×២ (៥, ១០, ២០), ×៣ + ១ (១, ៤, ១៣, ៤០)។\n៣. អាចមានច្បាប់ពីរឆ្លាស់គ្នា (+៥, −២) ឬជាការេ គូប (១, ៨, ២៧, ៦៤)។\nឧទាហរណ៍៖ ២, ៦, ១២, ២០ → គម្លាត ៤, ៦, ៨ → បន្ទាប់បូក ១០។") },
      { h: T3("二、字母數列：換成數字", "2. Letter series: turn letters into numbers", "២. លំដាប់អក្សរ៖ ប្តូរអក្សរជាលេខ"),
        p: T3("A=1、B=2、C=3……Z=26。換成數字後就跟數列一樣做。\n例子：A、C、E、G → 1、3、5、7 → 下一個 9 = I；Z、X、V → 26、24、22 → 往回數。",
              "A=1, B=2, C=3 … Z=26. Once letters are numbers, solve it like a number series.\nExample: A, C, E, G → 1, 3, 5, 7 → next 9 = I; Z, X, V → 26, 24, 22 → counting backwards.",
              "A=១, B=២, C=៣ ... Z=២៦។ ពេលប្តូរជាលេខហើយ ដោះស្រាយដូចលំដាប់លេខ។\nឧទាហរណ៍៖ A, C, E, G → ១, ៣, ៥, ៧ → បន្ទាប់ ៩ = I ហើយ Z, X, V → ២៦, ២៤, ២២ → រាប់ថយក្រោយ។") },
      { h: T3("三、類比與找不同", "3. Analogies and odd one out", "៣. ការប្រៀបធៀប និងរកមួយខុសគេ"),
        p: T3("類比：先用一句話說出第一組的關係（手套「戴在」手上），再把同一句話套到第二組（鞋子戴在腳上）。常見關係：工具→動作、人→工作地點、相反、大單位→小單位。\n找不同：找出三個共同的特點（都是水果、都是 3 的倍數），不符合的就是答案。",
              "Analogies: say the first pair's link in one sentence (a glove is 'worn on' the hand), then apply the same sentence to the second pair (a shoe is worn on the foot). Common links: tool → action, person → workplace, opposites, big unit → small unit.\nOdd one out: find what three of them share (all fruits, all multiples of 3); the one that doesn't fit is the answer.",
              "ការប្រៀបធៀប៖ និយាយទំនាក់ទំនងនៃគូទីមួយជាប្រយោគមួយ (ស្រោមដៃ 'ពាក់នៅ' ដៃ) រួចប្រើប្រយោគដដែលលើគូទីពីរ (ស្បែកជើងពាក់នៅជើង)។ ទំនាក់ទំនងញឹកញាប់៖ ឧបករណ៍ → សកម្មភាព មនុស្ស → កន្លែងធ្វើការ ការផ្ទុយគ្នា ឯកតាធំ → ឯកតាតូច។\nរកមួយខុសគេ៖ រកលក្ខណៈរួមនៃបី (សុទ្ធតែផ្លែឈើ សុទ្ធតែពហុគុណនៃ ៣) មួយដែលមិនត្រូវគឺជាចម្លើយ។") },
      { h: T3("四、邏輯推理", "4. Logic", "៤. តក្កវិជ្ជា"),
        p: T3("1.「如果 P 就 Q」：知道「沒有 Q」可以推出「沒有 P」；但知道「有 Q」推不出「有 P」。\n2.「所有 A 是 B、有些 B 是 C」推不出「有些 A 是 C」。\n3. 排順序題：先填確定的位置，再用剩下的條件。說真話／說謊題：先假設，看會不會矛盾。\n4. A 比 B 重、B 比 C 重，A 一定比 C 重。",
              "1. 'If P then Q': knowing 'not Q' proves 'not P'; but knowing 'Q' does not prove 'P'.\n2. 'All A are B, some B are C' does not prove 'some A are C'.\n3. Ordering puzzles: fill in the fixed places first, then use the other conditions. Truth-teller/liar puzzles: assume a case and check for a contradiction.\n4. If A is heavier than B and B heavier than C, A is surely heavier than C.",
              "១. 'បើ P នោះ Q'៖ ដឹងថា 'គ្មាន Q' អាចសន្និដ្ឋាន 'គ្មាន P' ប៉ុន្តែដឹងថា 'មាន Q' មិនអាចសន្និដ្ឋានថា 'មាន P' ទេ។\n២. 'A ទាំងអស់ជា B ហើយ B ខ្លះជា C' មិនអាចសន្និដ្ឋានថា 'A ខ្លះជា C' ទេ។\n៣. លំហាត់តម្រៀប៖ ដាក់ទីតាំងដែលច្បាស់ជាមុន រួចប្រើលក្ខខណ្ឌនៅសល់។ លំហាត់អ្នកនិយាយការពិត/អ្នកកុហក៖ សន្មតករណីមួយ ហើយមើលថាផ្ទុយគ្នាឬអត់។\n៤. បើ A ធ្ងន់ជាង B ហើយ B ធ្ងន់ជាង C នោះ A ប្រាកដជាធ្ងន់ជាង C។") },
      { h: T3("五、應用題的陷阱", "5. Traps in word problems", "៥. អន្ទាក់ក្នុងលំហាត់គណនា"),
        p: T3("1. 段數和刀數：鋸成 5 段只要 4 刀；兩端都種樹，樹比間隔多 1。\n2. 「貴多少」：球拍和球共 1.10、差 1.00，球是 0.05，算完放回去檢查。\n3. 合作：把每人每小時做的份數相加（1/6 + 1/3 = 1/2 → 2 小時），不能把時間平均。\n4. 雞兔同籠：先假設全是雞，再看差幾隻腳。握手：n × (n − 1) ÷ 2。",
              "1. Pieces vs cuts: 5 pieces need only 4 cuts; with trees at both ends there is one more tree than gaps.\n2. 'Costs more than': racket and ball cost 1.10 with a 1.00 difference, so the ball is 0.05 – always put the answer back to check.\n3. Working together: add what each person does per hour (1/6 + 1/3 = 1/2 → 2 hours); never average the times.\n4. Chickens and rabbits: first suppose all are chickens, then see how many legs are missing. Handshakes: n × (n − 1) ÷ 2.",
              "១. កំណាត់ និងចំនួនដងកាត់៖ ៥ កំណាត់ត្រូវកាត់តែ ៤ ដង ដាំដើមឈើទាំងចុងសងខាង ដើមឈើច្រើនជាងចន្លោះ ១។\n២. 'ថ្លៃជាងប៉ុន្មាន'៖ រ៉ាកែត និងបាល់សរុប ១,១០ ខុសគ្នា ១,០០ ដូច្នេះបាល់ ០,០៥ ត្រូវដាក់ចម្លើយចូលវិញដើម្បីពិនិត្យ។\n៣. ធ្វើការរួមគ្នា៖ បូកចំណែកដែលម្នាក់ៗធ្វើបានក្នុងមួយម៉ោង (១/៦ + ១/៣ = ១/២ → ២ ម៉ោង) មិនត្រូវយកពេលមកធ្វើមធ្យមទេ។\n៤. មាន់ និងទន្សាយ៖ សន្មតថាសុទ្ធតែមាន់ជាមុន រួចមើលថាខ្វះជើងប៉ុន្មាន។ ការចាប់ដៃ៖ n × (n − ១) ÷ ២។") },
      { h: T3("六、日曆與時鐘", "6. Calendars and clocks", "៦. ប្រតិទិន និងនាឡិកា"),
        p: T3("1. 星期每 7 天重複：30 天 = 4 週又 2 天。非閏年 2 月 28 天剛好 4 週。\n2. 鐘面每格（每小時）30 度；時針每分鐘也會走 0.5 度，所以 3:30 是 75 度。\n3. 鏡子裡的時鐘：12:00 減去看到的時間（看到 10:00 → 真正 2:00）。\n4. 兩針一天只重疊 22 次；12 點後第一次約在 1:05。",
              "1. Weekdays repeat every 7 days: 30 days = 4 weeks and 2 days. February in a non-leap year has 28 days, exactly 4 weeks.\n2. Each hour mark is 30°; the hour hand also moves 0.5° per minute, so 3:30 is 75°.\n3. A clock in a mirror: subtract what you see from 12:00 (seeing 10:00 → really 2:00).\n4. The hands overlap only 22 times a day; the first time after 12 is about 1:05.",
              "១. ថ្ងៃក្នុងសប្តាហ៍វិលវិញរៀងរាល់ ៧ ថ្ងៃ៖ ៣០ ថ្ងៃ = ៤ សប្តាហ៍ និង ២ ថ្ងៃ។ ខែកុម្ភៈឆ្នាំមិនមែនអធិកសុរទិនមាន ២៨ ថ្ងៃ ស្មើ ៤ សប្តាហ៍ល្មម។\n២. ចំណែកនីមួយៗ (មួយម៉ោង) ៣០ ដឺក្រេ ទ្រនិចម៉ោងក៏ដើរ ០,៥ ដឺក្រេក្នុងមួយនាទី ដូច្នេះម៉ោង ៣:៣០ គឺ ៧៥ ដឺក្រេ។\n៣. នាឡិកាក្នុងកញ្ចក់៖ យក ១២:០០ ដកម៉ោងដែលឃើញ (ឃើញ ១០:០០ → ម៉ោងពិត ២:០០)។\n៤. ទ្រនិចទាំងពីរត្រួតគ្នាតែ ២២ ដងក្នុងមួយថ្ងៃ លើកដំបូងក្រោយម៉ោង ១២ គឺប្រហែល ១:០៥។") },
      { h: T3("七、圖形推理", "7. Picture reasoning", "៧. ការគិតតាមរូបភាព"),
        p: T3("1. 看一個東西一次只看一件事：位置、方向、大小、顏色、數量。\n2. 數圖形要分大小一層一層數（1 × 4 長條有 4 + 3 + 2 + 1 = 10 個長方形）。\n3. 對摺打洞：每摺一次洞數加倍，以摺線為鏡子對稱。\n4. 天平：用「1 個方塊 = 2 個圓」換算；分數要先化簡（2/4 = 3/6 = 1/2）再比較。\n提醒：這些是練習題，答錯沒有關係，看懂解說最重要。",
              "1. Look at one thing at a time: position, direction, size, colour, number.\n2. When counting shapes, count by size, one size at a time (a 1 × 4 strip has 4 + 3 + 2 + 1 = 10 rectangles).\n3. Fold and punch: each fold doubles the holes, mirrored across the fold line.\n4. Balances: convert using '1 square = 2 circles'; simplify fractions first (2/4 = 3/6 = 1/2) before comparing.\nNote: these are practice items – a wrong answer is fine; understanding the explanation matters most.",
              "១. មើលរឿងតែមួយក្នុងពេលមួយ៖ ទីតាំង ទិស ទំហំ ពណ៌ ចំនួន។\n២. ពេលរាប់រូប ត្រូវរាប់តាមទំហំម្តងមួយៗ (បន្ទះ ១ × ៤ មានចតុកោណកែង ៤ + ៣ + ២ + ១ = ១០)។\n៣. បត់ហើយចោះ៖ បត់ម្តង រន្ធកើនទ្វេដង ហើយឆ្លុះគ្នាតាមបន្ទាត់បត់។\n៤. ជញ្ជីង៖ ប្តូរដោយប្រើ 'ការ៉េ ១ = រង្វង់ ២' ប្រភាគត្រូវសម្រួលជាមុន (២/៤ = ៣/៦ = ១/២) ទើបប្រៀបធៀប។\nចំណាំ៖ ទាំងនេះជាលំហាត់ ឆ្លើយខុសមិនអីទេ យល់ការពន្យល់សំខាន់ជាងគេ។") }
    ];
  }
})();
