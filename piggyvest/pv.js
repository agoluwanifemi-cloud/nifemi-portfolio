/* PiggyVest redesign (unofficial concept) · screens, prototype, page behaviour */
(function () {
  'use strict';
  var sv = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var I = {
    bell: sv('<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/>'),
    back: sv('<path d="M15 5l-7 7 7 7"/>'),
    home: sv('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/>'),
    target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'),
    plus: sv('<path d="M12 5v14M5 12h14"/>'),
    chart: sv('<path d="M4 19l5-6 4 3 7-9"/><path d="M15 7h5v5"/>'),
    user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>'),
    unlock: sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 017.5-2"/>'),
    lock: sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
    cal: sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    house: sv('<path d="M4 10l8-6 8 6v10H4z"/><path d="M10 20v-6h4v6"/>'),
    bag: sv('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>'),
    plane: sv('<path d="M10 14l-7-3 1-2 9 1 5-5a2 2 0 013 3l-5 5 1 9-2 1-3-7-4 4v3l-2 1-1-3-3-1 1-2h3z"/>'),
    info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>'),
    check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    out: sv('<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>')
  };
  var SB = '<div class="sb"><span>9:41</span><span class="ic"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.5L.8 4.2a10.2 10.2 0 0114.4 0z" fill="currentColor"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/></svg></span></div>';
  var TAB = function (on) {
    return '<div class="p-tab"><span class="' + (on === 'home' ? 'on' : '') + '" data-go="home">' + I.home + 'Home</span><span class="' + (on === 'goal' ? 'on' : '') + '" data-go="goal">' + I.target + 'Goals</span><span class="plus" data-go="new">' + I.plus + '</span><span>' + I.chart + 'Invest</span><span>' + I.user + 'Me</span></div>';
  };
  var C = { now: '#7ef0c9', soon: '#a9c4ff', rent: '#ffffff', locked: '#ffc58a', goal: '#ffc58a' };

  var S = {};
  S.home = function () {
    var rows = [
      ['now', I.unlock, 'Free to take now', 'Flex', '₦62,000', 'Any time'],
      ['soon', I.cal, 'Free from 14 Jan', 'Piggybank · 17% a year', '₦122,500', 'In 33 days'],
      ['rent', I.house, 'Rent', 'HouseMoney · 14% a year', '₦1,400,000', 'March 2027'],
      ['locked', I.lock, 'Locked', 'Safelock · interest paid', '₦200,000', '30 Apr'],
      ['goal', I.bag, 'New business', 'Target Savings · 12% a year', '₦400,000', '30 Jun']
    ];
    return SB + '<div class="p-app"><div class="p-scroll">' +
      '<div class="p-top"><div><span class="hi">Good evening</span><b>Chidi</b></div><div style="display:flex;gap:8px"><span class="p-ic">' + I.bell + '</span><span class="p-me">C</span></div></div>' +
      '<div class="p-total"><div class="l">All your savings</div><div class="v">₦2,184,500</div><span class="e">+ ₦212,340 interest this year</span>' +
      '<div class="p-stack"><i style="width:3%;background:' + C.now + '"></i><i style="width:6%;background:' + C.soon + '"></i><i style="width:64%;background:#ffffff"></i><i style="width:27%;background:' + C.locked + '"></i></div>' +
      '<div class="p-leg"><span><i style="background:' + C.now + '"></i>Now ₦62k</span><span><i style="background:' + C.soon + '"></i>14 Jan ₦122.5k</span><span><i style="background:#ffffff"></i>Mar 2027 ₦1.4m</span><span><i style="background:' + C.locked + '"></i>Apr–Jun ₦600k</span></div></div>' +
      '<div class="p-h"><b>When you can use it</b><span>By date</span></div>' +
      '<div class="acc">' + rows.map(function (r) { return '<div' + (r[0] === 'goal' ? ' data-go="goal"' : '') + '><span class="ico" style="background:' + C[r[0]] + '1f;color:' + C[r[0]] + '">' + r[1] + '</span><div class="m"><b>' + r[2] + '</b><span>' + r[3] + '</span></div><div class="r"><b>' + r[4] + '</b><span>' + r[5] + '</span></div></div>'; }).join('') + '</div>' +
      '<div style="display:flex;gap:8px;margin-top:12px"><span class="p-btn sec" style="flex:1">Add money</span><span class="p-btn pri" style="flex:1" data-go="goal">' + I.out + 'Take money out</span></div>' +
      '</div>' + TAB('home') + '</div>';
  };
  S.goal = function () {
    var c = 2 * Math.PI * 52;
    return SB + '<div class="p-app"><div class="p-scroll">' +
      '<div class="p-top"><span class="p-back" data-go="home">' + I.back + '</span><span style="font-size:13px;color:var(--muted)">Target Savings</span><span style="width:36px"></span></div>' +
      '<div class="p-title">New business</div><div class="p-sub">For the bakery. Ends 30 June 2027.</div>' +
      '<div class="goal"><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (c * .4).toFixed(1) + ' ' + c.toFixed(1) + '"/></svg><div><span><b>40%</b>of ₦1,000,000</span></div></div>' +
      '<div class="kv"><div><span>Saved</span><b>₦400,000</b></div><div><span>Interest so far</span><b>₦21,800</b></div><div><span>Next autosave</span><b>₦100,000 · 1 Jan</b></div><div><span>Interest rate</span><b>About 12% a year</b></div></div></div>' +
      '<div class="rule">' + I.info + '<span><b>The rule, in plain words:</b> this money is yours on 30 June 2027. Taking it out before then costs 1% and the interest it has earned.</span></div>' +
      '<div style="display:flex;gap:8px;margin-top:14px"><span class="p-btn sec" style="flex:1">Edit goal</span><span class="p-btn dk" style="flex:1" data-go="break">Take money out</span></div>' +
      '</div>' + TAB('goal') + '</div>';
  };
  S.break = function () {
    return SB + '<div class="p-app"><div class="p-scroll">' +
      '<div class="p-top"><span class="p-back" data-go="goal">' + I.back + '</span><span style="font-size:13px;color:var(--muted)">Take money out</span><span style="width:36px"></span></div>' +
      '<div class="field" style="margin-top:16px"><span>How much do you need?</span><b>₦200,000</b></div>' +
      '<div class="warn"><h4>Taking it from New business costs ₦23,800</h4>' +
      '<div class="cost"><div><span>1% early fee</span><span class="neg">−₦2,000</span></div><div><span>Interest you would lose</span><span class="neg">−₦21,800</span></div><div><span>You would get</span><span>₦176,200</span></div></div></div>' +
      '<div class="better"><h4>Or get ₦184,500 for free</h4><p>₦62,000 from Flex today, and ₦122,500 from Piggybank on 14 Jan, its next free withdrawal day. Your business goal keeps its interest.</p></div>' +
      '<div style="display:grid;gap:8px;margin-top:14px"><span class="p-btn pri" data-go="home">Use the free money instead</span><span class="p-btn sec">Take it from New business anyway</span></div>' +
      '</div></div>';
  };
  S.new = function () {
    var ch = [['🏠', 'Rent'], ['✈️', 'Vacation', 1], ['🧺', 'New business'], ['🛟', 'Emergency'], ['🎓', 'School fees'], ['💍', 'Wedding'], ['💻', 'A gadget'], ['✨', 'Something else']];
    return SB + '<div class="p-app"><div class="p-scroll">' +
      '<div class="p-top"><span class="p-back" data-go="home">' + I.back + '</span><span style="font-size:13px;color:var(--muted)">New savings · 1 of 2</span><span style="width:36px"></span></div>' +
      '<div class="p-title">What are you saving for?</div><div class="p-sub">Tell us the goal. We\'ll suggest the best place for it and explain the rules first.</div>' +
      '<div class="chips">' + ch.map(function (c) { return '<span class="' + (c[2] ? 'on' : '') + '">' + c[1] + '</span>'; }).join('') + '</div>' +
      '<div class="field" style="margin-top:16px"><span>How much?</span><b>₦600,000</b></div><div class="field"><span>By when?</span><b>August 2027</b></div>' +
      '<div style="margin-top:16px"><span class="p-btn pri" data-go="reco">See the best option</span></div>' +
      '</div></div>';
  };
  S.reco = function () {
    var ok = function (t) { return '<li>' + I.check + '<span>' + t + '</span></li>'; };
    return SB + '<div class="p-app"><div class="p-scroll">' +
      '<div class="p-top"><span class="p-back" data-go="new">' + I.back + '</span><span style="font-size:13px;color:var(--muted)">New savings · 2 of 2</span><span style="width:36px"></span></div>' +
      '<div class="p-title">Vacation: ₦600,000 by August 2027</div><div class="p-sub">Save ₦75,000 a month from 1 January.</div>' +
      '<div class="reco" style="margin-top:22px"><span class="tag">Best fit</span><h4>Target Savings</h4><ul>' + ok('About 12% a year: around ₦24,000 by August') + ok('A fixed date suits a trip, and stops you dipping in') + ok('Taking it out early costs 1% and the interest earned') + '</ul></div>' +
      '<div class="alt"><div><b>Piggybank</b><span>17% a year, but free withdrawals only every 90 days</span></div><span style="color:var(--blue);font-weight:600">Compare</span></div>' +
      '<div class="alt"><div><b>Flex</b><span>Take it any time. Easier to spend before the trip</span></div><span style="color:var(--blue);font-weight:600">Compare</span></div>' +
      '<div style="margin-top:14px"><span class="p-btn pri" data-go="home">Start saving</span></div>' +
      '</div></div>';
  };
  S.v1 = function () {
    var t = ['Piggybank', 'Safelock', 'Target Savings', 'Flex Naira', 'Flex Dollar', 'HouseMoney', 'Investify'];
    return SB + '<div class="p-app" style="padding:6px 18px"><b style="font-size:20px">Hi Chidi</b><div style="background:var(--paper-2);border-radius:18px;padding:16px;margin-top:12px"><span style="font-size:12px;color:var(--muted)">Total balance</span><div style="font-size:28px;font-weight:600">₦2,184,500</div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">' + t.map(function (x) { return '<div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px;font-size:13px;font-weight:600;height:70px">' + x + '<div style="font-size:11px;color:var(--soft);font-weight:400;margin-top:4px">₦ ···</div></div>'; }).join('') + '</div></div>';
  };
  /* desktop */
  S.web = function () {
    var nav = [['home', 'Money map', 1], ['target', 'Goals'], ['chart', 'Invest'], ['cal', 'Activity'], ['user', 'Account']];
    var pts = [[6, '₦62,000', 'Flex', 'Now'], [27, '₦122,500', 'Piggybank', '14 Jan'], [48, '₦1,400,000', 'Rent', '1 Mar'], [69, '₦200,000', 'Safelock', '30 Apr'], [89, '₦400,000', 'Business', '30 Jun']];
    var g = [['Rent', 'HouseMoney', '₦1,400,000', 78, 'of ₦1,800,000 · March 2027'], ['New business', 'Target Savings', '₦400,000', 40, 'of ₦1,000,000 · 30 June 2027'], ['Vacation', 'Target Savings', '₦0', 2, 'of ₦600,000 · starts 1 January']];
    return '<div class="pd"><aside class="pd-side"><div class="pd-logo"><i></i>Savings</div>' + nav.map(function (n) { return '<div class="pd-nav' + (n[2] ? ' on' : '') + '">' + I[n[0]] + n[1] + '</div>'; }).join('') + '</aside>' +
      '<main class="pd-main"><div class="pd-head"><div><span>All your savings</span><h1>₦2,184,500 <span style="font-size:15px;color:var(--mint);font-weight:500;letter-spacing:0">+ ₦212,340 interest this year</span></h1></div><div style="display:flex;gap:8px"><span class="p-btn sec" style="height:42px;padding:0 16px;font-size:13.5px">Add money</span><span class="p-btn pri" style="height:42px;padding:0 16px;font-size:13.5px">New goal</span></div></div>' +
      '<div class="pd-card"><h3>When your money becomes available <span>Next 6 months</span></h3><div class="unlock"><span class="axis"></span>' + pts.map(function (p) { return '<span class="pt" style="left:' + p[0] + '%"><b>' + p[1] + '</b><span>' + p[2] + '</span><i></i><em>' + p[3] + '</em></span>'; }).join('') + '</div></div>' +
      '<div class="gcards">' + g.map(function (x) { return '<div class="gcard"><div class="t"><span style="color:var(--ink);font-weight:600">' + x[0] + '</span><span>' + x[1] + '</span></div><b>' + x[2] + '</b><div class="bar"><i style="width:' + x[3] + '%"></i></div><p>' + x[4] + '</p></div>'; }).join('') + '</div>' +
      '<div class="pd-card" style="display:flex;gap:14px;align-items:center;background:var(--leaf-soft);border-color:transparent"><span style="color:var(--blue)">' + I.info.replace('<svg', '<svg style="width:22px;height:22px"') + '</span><span style="font-size:14px;line-height:1.5"><b>Need cash before March?</b> ₦184,500 is free to take by 14 January without breaking any goal.</span></div>' +
      '</main></div>';
  };

  function phone(k, s) { return '<div class="phone"' + (s ? ' data-max="' + s + '" style="--s:' + s + '"' : '') + '><div class="phone-in"><div class="scr" data-screen="' + k + '">' + S[k]() + '<div class="home-ind"></div></div></div></div>'; }
  function laptop(k, s) { return '<div class="laptop"' + (s ? ' data-max="' + s + '" style="--s:' + s + '"' : '') + '><div class="laptop-in"><div class="lid"><div class="lscr"><div class="lscr-in">' + S[k]() + '</div></div></div><div class="base"></div></div></div>'; }
  document.querySelectorAll('[data-phone]').forEach(function (el) { el.outerHTML = phone(el.getAttribute('data-phone'), el.getAttribute('data-s')); });
  document.querySelectorAll('[data-laptop]').forEach(function (el) { el.outerHTML = laptop(el.getAttribute('data-laptop'), el.getAttribute('data-s')); });
  function fitAll() {
    document.querySelectorAll('.laptop[data-max]').forEach(function (d) { var w = d.parentElement.clientWidth; d.style.setProperty('--s', Math.min(parseFloat(d.getAttribute('data-max')), w / 1120).toFixed(3)); });
  }
  fitAll(); addEventListener('resize', fitAll);

  /* prototype */
  var proto = document.getElementById('proto-phone');
  if (proto) {
    var order = ['home', 'goal', 'break', 'new', 'reco'], cur = 'home', btns = document.querySelectorAll('.proto-steps button');
    var show = function (k, anim) {
      cur = k; proto.innerHTML = phone(k);
      if (anim !== false) proto.querySelector('.scr').classList.add('fade-in');
      btns.forEach(function (b) { var on = b.getAttribute('data-step') === k; b.classList.toggle('is-on', on); b.setAttribute('aria-current', on ? 'step' : 'false'); });
    };
    proto.addEventListener('click', function (e) { var t = e.target.closest('[data-go]'); if (t) { show(t.getAttribute('data-go')); return; } var s = proto.querySelector('.scr'); s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash'); });
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-step')); }); });
    var nav = function (d) { show(order[(order.indexOf(cur) + d + order.length) % order.length]); };
    document.getElementById('proto-next').addEventListener('click', function () { nav(1); });
    document.getElementById('proto-prev').addEventListener('click', function () { nav(-1); });
    document.getElementById('proto-reset').addEventListener('click', function () { show('home'); });
    show('home', false);
  }

  var gal = document.querySelector('.gallery');
  document.querySelectorAll('[data-gal]').forEach(function (b) { b.addEventListener('click', function () { gal.scrollBy({ left: (b.getAttribute('data-gal') === 'next' ? 1 : -1) * 420, behavior: 'smooth' }); }); });

  var topb = document.querySelector('.cs-top'), pbar = document.querySelector('.cs-progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.cs-toc a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var onS = function () {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    topb.classList.toggle('is-stuck', y > 10); pbar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    var on = -1; secs.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top < 140) on = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-on', i === on); });
  };
  addEventListener('scroll', onS, { passive: true }); onS();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
})();
