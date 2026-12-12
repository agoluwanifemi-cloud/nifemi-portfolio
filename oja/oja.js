/* Ọjà case study · screens, prototype and page behaviour */
(function () {
  'use strict';

  /* ---------- small produce illustrations ---------- */
  var P = {
    tomato: '<svg viewBox="0 0 48 48"><ellipse cx="24" cy="28" rx="17" ry="15" fill="#e2412b"/><ellipse cx="18" cy="23" rx="5" ry="3" fill="#ff8a70" opacity=".6"/><path d="M24 14l3 5 6-2-4 5 5 3-7 0-3 5-3-5-7 0 5-3-4-5 6 2z" fill="#2c7a51"/></svg>',
    pepper: '<svg viewBox="0 0 48 48"><path d="M14 22c0-7 6-10 10-10s10 3 10 10c0 9-5 16-10 16s-10-7-10-16z" fill="#e2532c"/><path d="M18 20c2-3 5-4 8-3" stroke="#ff9b7d" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M24 12c0-3 2-5 5-5" stroke="#2c7a51" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 14c3-2 9-2 12 0" stroke="#2c7a51" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    onion: '<svg viewBox="0 0 48 48"><path d="M24 8c3 6 13 9 13 21 0 7-6 11-13 11S11 36 11 29C11 17 21 14 24 8z" fill="#b5536b"/><path d="M24 12c-2 6-6 10-6 18" stroke="#d98a9c" stroke-width="2" fill="none"/><path d="M24 12c2 6 6 10 6 18" stroke="#8e3a50" stroke-width="2" fill="none"/></svg>',
    rice: '<svg viewBox="0 0 48 48"><path d="M13 14h22l3 26H10z" fill="#efe1c2"/><path d="M13 14l2-5h18l2 5z" fill="#d9c49a"/><rect x="15" y="21" width="18" height="11" rx="2" fill="#1d5a3a"/><path d="M19 26.5h10" stroke="#f2b13a" stroke-width="2" stroke-linecap="round"/></svg>',
    oil: '<svg viewBox="0 0 48 48"><rect x="19" y="5" width="10" height="6" rx="2" fill="#1d5a3a"/><path d="M17 11h14l3 8v20a3 3 0 01-3 3H17a3 3 0 01-3-3V19z" fill="#f2b13a"/><rect x="16" y="23" width="16" height="10" rx="2" fill="#fff" opacity=".85"/></svg>',
    chicken: '<svg viewBox="0 0 48 48"><path d="M16 30c-4-6 0-17 11-17 8 0 12 7 9 14-2 5-8 7-13 6l-6 7-3-3 4-5z" fill="#e7a35f"/><path d="M22 18c3-2 7-2 9 0" stroke="#f6c98f" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="12" cy="38" r="3.5" fill="#f3ece0"/><circle cx="9" cy="35" r="3.5" fill="#f3ece0"/></svg>',
    eggs: '<svg viewBox="0 0 48 48"><ellipse cx="17" cy="27" rx="8" ry="10" fill="#f3e6cf"/><ellipse cx="31" cy="25" rx="8" ry="10" fill="#e9d2ad"/><ellipse cx="24" cy="32" rx="8" ry="10" fill="#f6eddc"/><ellipse cx="21" cy="28" rx="2.5" ry="3.5" fill="#fff" opacity=".8"/></svg>',
    plantain: '<svg viewBox="0 0 48 48"><path d="M8 30c10 8 26 6 33-6-2 0-4 1-5 2-7 7-17 8-25 3z" fill="#e8b52e"/><path d="M10 24c10 7 24 5 30-6-2 0-4 1-5 2-6 6-15 7-22 3z" fill="#f2c94c"/><path d="M40 18l3-3M41 24l3-2" stroke="#3a2a12" stroke-width="2.5" stroke-linecap="round"/></svg>',
    yam: '<svg viewBox="0 0 48 48"><path d="M10 34c-3-6 4-16 14-20s17-2 17 4c0 7-10 14-19 18-6 2-10 2-12-2z" fill="#8a5a3a"/><path d="M16 28l3-2M24 23l3-1M30 19l2-1" stroke="#5e3b23" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var I = {
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z"/><path d="M19 15l.9 2.4 2.1.6-2.1.8L19 21l-.9-2.2-2.1-.8 2.1-.6z" opacity=".7"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h13v4"/><path d="M3 7v11a2 2 0 002 2h15V9H5a2 2 0 01-2-2z"/><circle cx="16" cy="14.5" r="1.2" fill="currentColor"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-width="1.8"/><path d="M8 12.5l3 3 5-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    pantry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 10h16M10 6.5h4M10 14h4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>'
  };
  var SB = '<div class="sb"><span>9:41</span><span class="ic">' +
    '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>' +
    '<svg viewBox="0 0 16 12"><path d="M8 11.5L.8 4.2a10.2 10.2 0 0114.4 0z" fill="currentColor"/></svg>' +
    '<svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><rect x="24.5" y="4" width="1.8" height="4" rx=".9" fill="currentColor" opacity=".45"/></svg>' +
    '</span></div>';

  var ITEMS = [
    ['tomato', 'Tomatoes', '2 paint buckets', 'Mile 12', 7000, 9500],
    ['pepper', 'Ata rodo', '1 mudu', 'Mile 12', 2500, 3200],
    ['onion', 'Onions', '3 kg', 'Mile 12', 4200, 5600],
    ['rice', 'Rice, local', '10 kg bag', 'Ọ̀yìngbò', 17500, 19800],
    ['chicken', 'Chicken, whole', '2 birds', 'Ọ̀yìngbò', 14000, 16500],
    ['oil', 'Vegetable oil', '3 litres', 'Ọ̀yìngbò', 7450, 8900],
    ['eggs', 'Eggs', '1 crate', 'Lekki', 5800, 6400]
  ];
  function n(v) { return '₦' + v.toLocaleString('en-US'); }

  /* ---------- screens ---------- */
  var S = {};
  S.home = function () {
    return SB + '<div class="app"><div class="app-scroll"><div class="app-pad">' +
      '<div class="a-between"><div><div class="a-hi">Good morning</div><div class="a-name">Tolu</div></div>' +
      '<div class="a-row"><span class="a-icbtn">' + I.bell + '<i class="dot"></i></span><span class="a-me" data-go="settings">T</span></div></div>' +
      '<div class="a-budget"><div class="a-between"><span class="lbl">December food budget</span><span class="a-pill dark" style="background:rgba(255,255,255,.14);color:#fff">₦250,000</span></div>' +
      '<div class="amt">₦187,250 <small>left</small></div><div class="a-meter"><i style="width:25%"></i></div>' +
      '<div class="legend"><span>Spent ₦62,750</span><span>18 days to go</span></div></div>' +
      '<div class="a-sec-t"><b>Next run</b><span>Sat, 7:00 am</span></div>' +
      '<div class="a-run" data-go="ask"><div class="a-run-top"><div><h4>Saturday market run</h4><div class="sub">Jollof for 12 + the usual</div></div><span class="a-pill"><i></i>Plan ready</span></div>' +
      '<div class="a-thumbs">' + ['tomato', 'pepper', 'rice', 'chicken', 'onion'].map(function (k) { return '<span class="pv">' + P[k] + '</span>'; }).join('') + '<span class="pv more">+2</span></div>' +
      '<div class="a-run-foot"><span style="font-size:13px;color:var(--muted)">3 markets · 7 items</span><b>₦62,750</b></div></div>' +
      '<div class="a-tip"><span class="orb"></span><p><b>Tomatoes are 26% cheaper at Mile 12</b> than at Lekki this week. I moved them to Mile 12 and kept everything inside your budget.</p></div>' +
      '<div class="a-sec-t"><b>Shortcuts</b></div>' +
      '<div class="a-quick"><div>' + I.pantry + 'Pantry</div><div>' + I.pin + 'My markets</div><div>' + I.lock + 'Agent rules</div></div>' +
      '</div></div>' +
      '<div class="a-tab"><span class="on">' + I.home + 'Home</span><span>' + I.list + 'Runs</span><span class="ask" data-go="ask">' + I.spark + '</span><span>' + I.wallet + 'Budget</span><span data-go="settings">' + I.user + 'Me</span></div></div>';
  };
  S.ask = function () {
    return SB + '<div class="app"><div class="a-chat-head"><span class="a-back" data-go="home">' + I.back + '</span><span class="orb"></span><div class="t"><b>Ọjà</b><span><i></i>Checking 3 markets</span></div></div>' +
      '<div class="app-scroll"><div class="msgs">' +
      '<div class="bub me">Do the usual Saturday run. Add what I need for jollof for 12 people on Sunday. Keep it under ₦65k.</div>' +
      '<div class="steps-ai"><div>' + I.tick + 'Read your pantry: rice and oil are low</div><div>' + I.tick + 'Compared prices at Mile 12, Ọ̀yìngbò and Lekki</div><div>' + I.tick + 'Booked Bisi, your usual shopper</div></div>' +
      '<div class="bub ai">Here is the plan. Fresh things come from Mile 12, where they are cheapest this week. Rice, chicken and oil come from Ọ̀yìngbò. You are ₦2,250 under your limit.</div>' +
      '<div class="plan"><div class="plan-h"><b>Saturday run</b><span class="a-pill"><i></i>Under budget</span></div>' +
      '<div class="plan-r"><span>Mile 12 · 3 items</span><b>₦13,700</b></div><div class="plan-r"><span>Ọ̀yìngbò · 3 items</span><b>₦38,950</b></div><div class="plan-r"><span>Lekki · 1 item</span><b>₦5,800</b></div>' +
      '<div class="plan-f"><span class="a-btn sec">Edit</span><span class="a-btn pri" data-go="list">Review list</span></div></div>' +
      '</div></div><div class="a-input"><span class="sp">Ask Ọjà anything…</span><span class="mic">' + I.mic + '</span></div></div>';
  };
  S.list = function () {
    return SB + '<div class="app"><div class="app-pad" style="padding-bottom:4px"><div class="a-between"><span class="a-back" data-go="ask">' + I.back + '</span><span class="a-pill"><i></i>Saves ₦11,450</span></div>' +
      '<div class="a-title" style="margin-top:14px">Saturday run</div><div class="a-seg"><span class="on">By item</span><span>By market</span></div></div>' +
      '<div class="app-scroll" style="padding:0 20px 190px">' +
      ITEMS.map(function (it) { return '<div class="item"><span class="pv">' + P[it[0]] + '</span><div class="mid"><b>' + it[1] + '</b><span>' + it[2] + ' <i class="mk">' + it[3] + '</i></span></div><div class="pr"><b>' + n(it[4]) + '</b><s>' + n(it[5]) + '</s></div></div>'; }).join('') +
      '<div class="swap"><span class="orb" style="width:24px;height:24px;flex:none"></span><div><b>Chicken costs ₦1,200 more than last week.</b> Want two turkey wings instead? It saves ₦3,000.<div class="acts"><span>Keep chicken</span><span class="y">Swap</span></div></div></div>' +
      '</div><div class="a-sticky"><div class="a-sum"><span>7 items · 3 markets</span><b>₦58,450</b></div><span class="a-btn pri" style="height:56px" data-go="approve">Continue to approve</span></div></div>';
  };
  S.approve = function () {
    return S.list() + '<div class="dim" data-go="list"></div><div class="sheet"><div class="grab"></div>' +
      '<h3>Approve ₦62,750 for Saturday?</h3><div class="sub">Nothing is spent until you approve. You can cancel until Bisi starts.</div>' +
      '<div class="bk"><div><span>7 items</span><span>₦58,450</span></div><div><span>Shopper, Bisi</span><span>₦2,500</span></div><div><span>Delivery to Yaba</span><span>₦1,800</span></div><div><span>Total</span><span>₦62,750</span></div></div>' +
      '<div class="buffer"><p><b>Allow up to ₦2,000 for price changes</b>Market prices move. Bisi can go up to ₦2,000 over without asking you.</p><span class="tog"></span></div>' +
      '<div class="hold" data-go="live"><i></i><span>' + I.lock.replace('<svg', '<svg style="width:18px;height:18px"') + '</span><span>Hold to approve</span></div>' +
      '<div class="fine">Paid from your Ọjà wallet · ₦187,250 left this month</div></div>';
  };
  S.live = function () {
    return SB + '<div class="app" style="background:var(--ink)"><div class="map">' +
      '<svg viewBox="0 0 360 250" preserveAspectRatio="xMidYMid slice"><g stroke="#3a372f" stroke-width="10" fill="none" stroke-linecap="round"><path d="M-20 60 Q120 90 200 40 T400 70"/><path d="M40 260 Q90 160 180 140 T380 200"/><path d="M120 -10 L170 270"/></g><g stroke="#2d2a24" stroke-width="5" fill="none"><path d="M-10 190 L380 120"/><path d="M260 -10 L300 260"/></g>' +
      '<path d="M70 170 Q150 120 190 120 T300 80" stroke="#f2b13a" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/></svg>' +
      '<span class="pin" style="left:46px;top:150px"><i>1</i>Mile 12 · done</span><span class="pin" style="left:178px;top:96px"><i style="background:#f2b13a;color:#15130f">2</i>Ọ̀yìngbò · now</span></div>' +
      '<div class="live-card"><div class="shopper"><span class="av">B</span><div style="flex:1"><b>Bisi is at Ọ̀yìngbò</b><span>4 of 7 items · 4.9 rating · 212 runs</span></div><span class="a-icbtn">' + I.bell + '</span></div>' +
      '<div class="prog"><i class="d"></i><i class="d"></i><i class="d"></i><i class="d"></i><i class="n"></i><i></i><i></i></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted)"><span>Spent ₦31,200</span><span>Home by about 12:40</span></div>' +
      '<div class="check"><div class="ph"><span class="tm">Photo from Bisi · 10:14</span>' + P.tomato + P.tomato + P.tomato + P.tomato + P.tomato + P.tomato + '</div>' +
      '<p><b>Are these tomatoes okay?</b> Firm and red, ₦3,500 a bucket. Two buckets as planned.</p>' +
      '<div class="acts"><span class="a-btn sec" style="height:42px">Find better ones</span><span class="a-btn pri" style="height:42px" data-go="done">Looks good</span></div></div>' +
      '</div></div>';
  };
  S.done = function () {
    return SB + '<div class="app"><div class="app-scroll" style="padding-bottom:40px"><div class="done-top"><div class="ok">' + I.check + '</div><h3>Delivered</h3><p>Saturday run · 12:36 pm · Bisi</p></div>' +
      '<div class="saved"><div><span>You saved</span><b>₦11,050</b><span>against Lekki prices</span></div><div class="bars"><i style="height:48px"></i><i style="height:40px"></i><i style="height:44px"></i><i class="o" style="height:30px"></i></div></div>' +
      '<div class="rcpt"><div><span>Items, 7 of 7</span><span>₦58,850</span></div><div><span>Price change used</span><span>₦400 of ₦2,000</span></div><div><span>Shopper and delivery</span><span>₦4,300</span></div><div><span>Total paid</span><span>₦63,150</span></div></div>' +
      '<p style="text-align:center;font-size:13.5px;margin-top:16px;color:var(--muted)">How was Bisi?</p><div class="stars">' + I.star + I.star + I.star + I.star + I.star + '</div>' +
      '<div style="padding:18px 20px 0;display:flex;gap:8px"><span class="a-btn sec">Receipt</span><span class="a-btn ink" data-go="home">Done</span></div></div></div>';
  };
  S.settings = function () {
    return SB + '<div class="app"><div class="app-scroll" style="padding-bottom:40px"><div class="app-pad"><div class="a-between"><span class="a-back" data-go="home">' + I.back + '</span><span style="font-size:13px;color:var(--muted)">Agent rules</span><span style="width:36px"></span></div>' +
      '<div class="a-title" style="margin-top:16px">How much can Ọjà do on its own?</div>' +
      '<div class="lvl"><div><span class="rd"></span><div><b>Ask me for everything</b><span>Every item, swap and price needs your OK.</span></div></div>' +
      '<div class="on"><span class="rd"></span><div><b>Ask me above a limit</b><span>Approve each run once. Ọjà asks again if a change costs more than ₦2,000.</span></div></div>' +
      '<div><span class="rd"></span><div><b>Run it for me</b><span>Weekly runs go ahead inside your budget. You get a summary.</span></div></div></div>' +
      '<div class="a-sec-t"><b>Limits</b></div><div class="setl"><div>Monthly food budget<span>₦250,000</span></div><div>Price change buffer<span>₦2,000</span></div><div>Photo check for fresh food<span class="tog"></span></div></div>' +
      '<div class="a-sec-t"><b>Never buy</b></div><div class="chips"><span class="x">Frozen fish</span><span class="x">Imported rice</span><span>+ Add</span></div>' +
      '</div></div></div>';
  };

  function phone(key, opts) {
    opts = opts || {};
    var dark = key === 'live';
    return '<div class="phone"' + (opts.s ? ' style="--s:' + opts.s + '"' : '') + '><div class="phone-in"><div class="scr' + (dark ? ' dark-scr' : '') + '" data-screen="' + key + '">' + S[key]() + '<div class="home-ind"></div></div></div></div>';
  }

  /* static phones */
  document.querySelectorAll('[data-phone]').forEach(function (el) {
    el.outerHTML = phone(el.getAttribute('data-phone'), { s: el.getAttribute('data-s') });
  });

  /* ---------- prototype ---------- */
  var proto = document.getElementById('proto-phone');
  if (proto) {
    var order = ['home', 'ask', 'list', 'approve', 'live', 'done', 'settings'];
    var cur = 'home';
    var stepBtns = document.querySelectorAll('.proto-steps button');
    var show = function (key, anim) {
      cur = key;
      proto.innerHTML = phone(key);
      var scr = proto.querySelector('.scr');
      if (anim !== false) scr.classList.add(key === 'approve' ? 'sheet-anim' : 'scr-anim');
      if (key === 'approve') scr.querySelector('.app').classList.remove('scr-anim');
      stepBtns.forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-step') === key); b.setAttribute('aria-current', b.getAttribute('data-step') === key ? 'step' : 'false'); });
      var live = document.getElementById('proto-live'); if (live) live.textContent = 'Showing: ' + document.querySelector('.proto-steps [data-step="' + key + '"] b').textContent;
    };
    proto.addEventListener('click', function (e) {
      var t = e.target.closest('[data-go]');
      if (t) { show(t.getAttribute('data-go')); return; }
      var s = proto.querySelector('.scr'); s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash');
    });
    stepBtns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-step')); }); });
    var nav = function (d) { var i = order.indexOf(cur) + d; if (i < 0) i = order.length - 1; if (i >= order.length) i = 0; show(order[i]); };
    var nx = document.getElementById('proto-next'), pv = document.getElementById('proto-prev'), rs = document.getElementById('proto-reset');
    if (nx) nx.addEventListener('click', function () { nav(1); });
    if (pv) pv.addEventListener('click', function () { nav(-1); });
    if (rs) rs.addEventListener('click', function () { show('home'); });
    show('home', false);
  }

  /* ---------- gallery arrows ---------- */
  var gal = document.querySelector('.gallery');
  document.querySelectorAll('[data-gal]').forEach(function (b) {
    b.addEventListener('click', function () { gal.scrollBy({ left: (b.getAttribute('data-gal') === 'next' ? 1 : -1) * 420, behavior: 'smooth' }); });
  });

  /* ---------- top bar, progress, contents ---------- */
  var top = document.querySelector('.cs-top'), bar = document.querySelector('.cs-progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.cs-toc a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var onScroll = function () {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    top.classList.toggle('is-stuck', y > 10);
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    var on = -1; secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 140) on = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-on', i === on); });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
})();
