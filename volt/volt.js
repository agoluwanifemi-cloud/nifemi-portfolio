/* Volt case study · screens, prototype and page behaviour */
(function () {
  'use strict';

  var s = function (d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + d + '</svg>'; };
  var I = {
    bell: s('<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/>'),
    back: s('<path d="M15 5l-7 7 7 7"/>', ' stroke-width="2.2"'),
    home: s('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/>'),
    chart: s('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    plug: s('<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4"/>'),
    sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    bolt: s('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
    gear: s('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'),
    check: s('<path d="M5 12.5l4.5 4.5L19 7.5"/>', ' stroke-width="2.6"'),
    clock: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    wallet: s('<path d="M3 7a2 2 0 012-2h13v4"/><path d="M3 7v11a2 2 0 002 2h15V9H5a2 2 0 01-2-2z"/>'),
    alert: s('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>'),
    torch: s('<path d="M8 2h8v5l-2 3v12h-4V10L8 7z"/>'),
    cam: s('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
    grid: s('<path d="M12 2l-5 7h10zM7 9l-3 13M17 9l3 13M5.5 15h13M9 9l-2 13M15 9l2 13"/>'),
    gen: s('<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V4h5v3M13 11l-2 3h3l-2 3"/>'),
    fridge: s('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 10h12M9 5v2M9 13v3"/>'),
    tv: s('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    fan: s('<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C12 6 9 3.5 7 5s1 4.5 5 5.5M13.5 12c4.5 0 7 3 5.5 5s-4.5-1-5.5-5M10.5 12.5C8 16 6 20 8.5 20.5S12 17 10.5 12.5"/>'),
    bulb: s('<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'),
    iron: s('<path d="M3 17h17l-1-6a5 5 0 00-5-4H9M3 17l2-5h14M8 20h12"/>'),
    ac: s('<rect x="2" y="5" width="20" height="8" rx="2"/><path d="M6 10h12M7 16v3M12 16v4M17 16v3"/>'),
    pump: s('<circle cx="9" cy="13" r="6"/><path d="M9 10v3l2 2M15 11h5v4h-5M20 9v8"/>'),
    washer: s('<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M8 5.5h.01M11 5.5h5"/>'),
    micro: s('<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/><path d="M18 9v.01M18 12v.01"/>')
  };
  var SB = '<div class="sb"><span>9:41</span><span class="ic">' +
    '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>' +
    '<svg viewBox="0 0 16 12"><path d="M8 11.5L.8 4.2a10.2 10.2 0 0114.4 0z" fill="currentColor"/></svg>' +
    '<svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="12" height="8" rx="2" fill="currentColor"/><rect x="24.5" y="4" width="1.8" height="4" rx=".9" fill="currentColor" opacity=".45"/></svg>' +
    '</span></div>';
  var TAB = function (on) {
    var t = [['home', 'Home', 'home'], ['chart', 'Today', 'today'], ['plug', 'Run it', 'check'], ['wallet', 'Savings', 'savings'], ['gear', 'Rules', 'rules']];
    return '<div class="v-tab">' + t.map(function (x) { return '<span class="' + (x[2] === on ? 'on' : '') + '" data-go="' + x[2] + '">' + I[x[0]] + x[1] + '</span>'; }).join('') + '</div>';
  };
  function ring(p, color) {
    var c = 2 * Math.PI * 100;
    return '<svg viewBox="0 0 236 236"><circle cx="118" cy="118" r="100" fill="none" stroke="#1e232b" stroke-width="16"/>' +
      '<circle cx="118" cy="118" r="100" fill="none" stroke="' + color + '" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + (c * p).toFixed(1) + ' ' + c.toFixed(1) + '"/></svg>';
  }

  var S = {};
  S.home = function () {
    return SB + '<div class="app"><div class="v-scroll"><div class="v-pad">' +
      '<div class="v-top"><div><span class="loc"><i></i>Home · Lekki</span><b>Good evening, Femi</b></div><span class="v-ic">' + I.bell + '<i class="dot"></i></span></div>' +
      '<div class="ring">' + ring(.68, '#b8f24a') + '<div class="c"><div class="pct">68<small>%</small></div><div class="until">Battery lasts until<b>4:40 am</b></div></div></div>' +
      '<p style="text-align:center;font-size:12.5px;color:var(--v-mut);margin-top:4px">Grid has been off since 6:12 pm · using 620 W</p>' +
      '<div class="src"><div class="off"><span class="k"><i style="background:var(--sun)"></i>Solar</span><b>0.0 kW</b><span>Sunset 6:41 pm</span></div><div class="off"><span class="k"><i style="background:var(--grid)"></i>Grid</span><b>Off</b><span>5.5 h today</span></div><div class="off"><span class="k"><i style="background:var(--gen)"></i>Generator</span><b>Off</b><span>Not needed</span></div></div>' +
      '<div style="margin-top:12px" class="v-btn sun" data-go="check">' + I.plug + 'Can I run something?</div>' +
      '<div class="v-h"><b>Using now</b><span>620 W</span></div>' +
      '<div class="load"><div><span class="ap">' + I.fridge + '</span>Fridge<span class="bar"><i style="width:30%"></i></span><span class="w">180 W</span></div>' +
      '<div><span class="ap">' + I.tv + '</span>TV and decoder<span class="bar"><i style="width:22%"></i></span><span class="w">140 W</span></div>' +
      '<div><span class="ap">' + I.fan + '</span>3 fans<span class="bar"><i style="width:35%"></i></span><span class="w">210 W</span></div>' +
      '<div><span class="ap">' + I.bulb + '</span>Lights<span class="bar"><i style="width:14%"></i></span><span class="w">90 W</span></div></div>' +
      '</div></div>' + TAB('home') + '</div>';
  };
  S.check = function () {
    var a = [['iron', 'Iron', '1,200 W', 1], ['ac', 'AC', '1,100 W'], ['pump', 'Pumping machine', '750 W'], ['washer', 'Washing machine', '500 W'], ['micro', 'Microwave', '1,000 W'], ['tv', 'Second TV', '120 W']];
    return SB + '<div class="app"><div class="v-scroll"><div class="v-pad">' +
      '<div class="v-top"><span class="v-back" data-go="home">' + I.back + '</span><span style="font-size:13px;color:var(--v-mut)">68% · until 4:40 am</span><span style="width:38px"></span></div>' +
      '<div class="v-title">Can I run it?</div><div class="v-sub">Pick what you want to use. Volt checks your battery first.</div>' +
      '<div class="apps">' + a.map(function (x) { return '<div class="' + (x[3] ? 'on' : '') + '">' + I[x[0]] + x[1] + '<span>' + x[2] + '</span></div>'; }).join('') + '</div>' +
      '<div class="verdict"><span class="yes">' + I.check + 'Yes, for 30 minutes</span><h4>Ironing now still gets you to 3:50 am.</h4><p>Your battery drops to 59%. You lose about 50 minutes tonight.</p>' +
      '<div class="cmpbar"><div>Without the iron <b style="float:right">until 4:40 am</b><div class="tr"><i style="width:86%;background:#4a5a3a"></i></div></div>' +
      '<div>With 30 minutes of ironing <b style="float:right">until 3:50 am</b><div class="tr"><i style="width:74%;background:var(--bat)"></i></div></div></div></div>' +
      '<div class="besttime">' + I.sun + '<span><b>Better: tomorrow at 11 am.</b> The sun will cover the iron fully, so it costs no battery at all.</span></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px"><span class="v-btn ghost" style="flex:1" data-go="today">Remind me at 11</span><span class="v-btn bat" style="flex:1" data-go="today">Run it now</span></div>' +
      '</div></div>' + TAB('check') + '</div>';
  };
  S.today = function () {
    // 24h chart: x = hour*13.3 (320 wide), y = 150 - kW*40
    var X = function (h) { return (h * 13.33).toFixed(1); }, Y = function (k) { return (150 - k * 40).toFixed(1); };
    var sol = [[6, 0], [7, .2], [8, .7], [9, 1.4], [10, 2.1], [11, 2.7], [12, 3.1], [13, 3.2], [14, 2.9], [15, 2.3], [16, 1.6], [17, .8], [18, .2], [18.7, 0]];
    var use = [[0, .5], [2, .45], [4, .4], [6, .7], [7, 1.1], [8, .9], [10, 1.6], [11, 1.8], [12, 1.0], [14, .8], [16, .7], [18, 1.2], [19, 1.4], [20, .9], [21, .7], [22, .62], [24, .55]];
    var path = function (pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1]); }).join(''); };
    var grid = [[0, 3], [13, 15.5]];
    var svg = '<svg viewBox="-24 0 350 172">' +
      [0, 1, 2, 3].map(function (k) { return '<line x1="0" x2="320" y1="' + Y(k) + '" y2="' + Y(k) + '" stroke="#262c35" stroke-width="1"/><text x="-8" y="' + (+Y(k) + 3) + '" text-anchor="end" font-size="9" fill="#8a929d" font-family="DM Mono">' + k + ' kW</text>'; }).join('') +
      grid.map(function (g) { return '<rect x="' + X(g[0]) + '" y="8" width="' + (X(g[1]) - X(g[0])).toFixed(1) + '" height="142" fill="#6ea8ff" opacity=".13" rx="3"/>'; }).join('') +
      '<path d="' + path(sol) + 'L' + X(18.7) + ' 150L' + X(6) + ' 150Z" fill="#ffb020" opacity=".28"/><path d="' + path(sol) + '" fill="none" stroke="#ffb020" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="' + path(use) + '" fill="none" stroke="#eef0f2" stroke-width="2" stroke-linejoin="round" stroke-dasharray="1 0"/>' +
      '<line x1="' + X(19.7) + '" x2="' + X(19.7) + '" y1="8" y2="150" stroke="#b8f24a" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="' + X(19.7) + '" cy="' + Y(1.25) + '" r="4" fill="#b8f24a"/>' +
      ['12a', '6a', '12p', '6p', '12a'].map(function (t, i) { return '<text x="' + (i * 80) + '" y="166" font-size="9" fill="#8a929d" font-family="DM Mono" text-anchor="' + (i === 0 ? 'start' : i === 4 ? 'end' : 'middle') + '">' + t + '</text>'; }).join('') + '</svg>';
    return SB + '<div class="app"><div class="v-scroll"><div class="v-pad">' +
      '<div class="v-top"><div><span class="loc"><i></i>Tuesday</span><b>Today</b></div><span class="v-ic" data-go="health">' + I.bolt + '</span></div>' +
      '<div class="seg"><span class="on">Day</span><span>Week</span><span>Month</span></div>' +
      '<div class="chart">' + svg + '<div class="legend2"><span><i style="background:#ffb020"></i>Solar</span><span><i style="background:#eef0f2"></i>Your use</span><span><i style="background:#6ea8ff;opacity:.5"></i>Grid on</span><span><i style="background:#b8f24a"></i>Now</span></div></div>' +
      '<div class="tot"><div><span>Solar made</span><b>19.7 kWh</b></div><div><span>Grid on</span><b>5 h 30 m</b></div><div><span>Generator</span><b>0 h</b></div></div>' +
      '<div class="insight">' + I.sun + '<span><b style="color:#fff">Solar covered 83% of today.</b> Ironing and pumping before 3 pm used sun, not battery. That is why tonight lasts until 4:40 am.</span></div>' +
      '</div></div>' + TAB('today') + '</div>';
  };
  S.alert = function () {
    return '<div class="lock"><div style="position:absolute;top:0;left:0;right:0">' + SB + '</div><div class="date">Tuesday 9 December</div><div class="time">7:42</div>' +
      '<div class="notes"><div class="note"><span class="ai">' + I.bolt + '</span><div><div class="hd"><b style="margin:0">Volt</b><span>now</span></div><b>Grid is back</b><p>Charging the battery first. Full by about 10:30 pm if it stays on.</p></div></div>' +
      '<div class="note"><span class="ai">' + I.bolt + '</span><div><div class="hd"><b style="margin:0">Volt</b><span>6:58 pm</span></div><b>Battery will run out at 1:15 am</b><p>The AC is using half your power. Turn it off to last until 5 am?</p><div class="acts"><span data-go="rules">Turn off AC</span><span>Keep it on</span></div></div></div></div>' +
      '<span class="torch">' + I.torch + '</span><span class="torch cam">' + I.cam + '</span></div>';
  };
  S.savings = function () {
    var w = [['Wk 1', 62], ['Wk 2', 80], ['Wk 3', 71], ['Wk 4', 96, 1]];
    return SB + '<div class="app"><div class="v-scroll"><div class="v-pad">' +
      '<div class="v-top"><div><span class="loc"><i></i>November</span><b>Savings</b></div><span class="v-ic">' + I.wallet + '</span></div>' +
      '<div class="big-save"><span>Saved this month</span><b>₦142,600</b><p>Compared with running your generator in the same hours.</p></div>' +
      '<div class="v-h"><b>By week</b><span>₦</span></div>' +
      '<div class="weeks">' + w.map(function (x) { return '<div class="' + (x[2] ? 'on' : '') + '"><i style="height:' + x[1] + 'px"></i>' + x[0] + '</div>'; }).join('') + '</div>' +
      '<div class="rows"><div><span>Petrol you didn\'t buy</span>124 litres</div><div><span>Generator hours avoided</span>96 h</div><div><span>Grid used</span>₦18,400</div><div><span>Paid back so far</span>31% of system cost</div></div>' +
      '</div></div>' + TAB('savings') + '</div>';
  };
  S.health = function () {
    var sp = function (pts, c) { return '<svg class="spark" viewBox="0 0 300 56" preserveAspectRatio="none"><polyline points="' + pts + '" fill="none" stroke="' + c + '" stroke-width="2.2" vector-effect="non-scaling-stroke"/></svg>'; };
    return SB + '<div class="app"><div class="v-scroll"><div class="v-pad">' +
      '<div class="v-top"><span class="v-back" data-go="today">' + I.back + '</span><span style="font-size:13px;color:var(--v-mut)">System health</span><span style="width:38px"></span></div>' +
      '<div class="warn"><div class="t"><i>' + I.sun + '</i><b>Panels are making 18% less</b></div><p>Sunny days this week made less than the same days last month. Dust is the usual reason after harmattan winds.</p>' + sp('0,12 40,10 80,14 120,18 160,24 200,28 240,33 300,38', '#ff7a59') +
      '<div style="display:flex;gap:8px;margin-top:10px"><span class="v-btn ghost" style="flex:1;height:46px">Remind me</span><span class="v-btn sun" style="flex:1;height:46px">Book a clean</span></div></div>' +
      '<div class="hcards"><div><span>Battery health</span><b>94%</b><em>Good</em></div><div><span>Charge cycles</span><b>312</b><em>of about 6,000</em></div><div><span>Inverter</span><b>41°C</b><em>Normal</em></div><div><span>Panels</span><b>6 × 550 W</b><em style="color:var(--gen)">Needs a clean</em></div></div>' +
      '<div class="v-h"><b>Installer</b><span>Sunfield Energy</span></div><div class="rows" style="margin-top:0"><div><span>Last service</span>12 Aug 2026</div><div><span>Warranty</span>Until 2031</div></div>' +
      '</div></div>' + TAB('today') + '</div>';
  };
  S.rules = function () {
    return SB + '<div class="app"><div class="v-scroll"><div class="v-pad">' +
      '<div class="v-top"><div><span class="loc"><i></i>Automations</span><b>Rules</b></div><span class="v-ic">' + I.gear + '</span></div>' +
      '<div class="rule"><span class="when">When battery is below 30%</span><div class="then">Turn off the AC smart plug<span class="vtog"></span></div></div>' +
      '<div class="rule"><span class="when">When the grid comes back</span><div class="then">Charge the battery first<span class="vtog"></span></div></div>' +
      '<div class="rule"><span class="when">Every day, 11 am to 2 pm</span><div class="then">Run the pumping machine<span class="vtog"></span></div></div>' +
      '<div class="rule"><span class="when">When battery is below 15%</span><div class="then">Tell me to start the generator<span class="vtog off"></span></div></div>' +
      '<div class="v-h"><b>Keep on longest</b><span>Drag to order</span></div>' +
      '<div class="prio"><div><span class="n">1</span>' + I.fridge.replace('<svg', '<svg style="width:18px"') + 'Fridge<span class="g">⋮⋮</span></div><div><span class="n">2</span>' + I.bulb.replace('<svg', '<svg style="width:18px"') + 'Lights<span class="g">⋮⋮</span></div><div><span class="n">3</span>' + I.fan.replace('<svg', '<svg style="width:18px"') + 'Fans<span class="g">⋮⋮</span></div><div><span class="n">4</span>' + I.ac.replace('<svg', '<svg style="width:18px"') + 'AC<span class="g">⋮⋮</span></div></div>' +
      '</div></div>' + TAB('rules') + '</div>';
  };
  S.v1 = function () {
    return SB + '<div class="app"><div class="v1"><div><span>PV_INPUT</span><b>0.00 kW</b></div><div><span>BAT_SOC</span><b>68 %</b></div><div><span>BAT_V</span><b>51.2 V</b></div><div><span>LOAD</span><b>0.62 kW</b></div><div><span>AC_IN</span><b>0 V</b></div><div><span>INV_TEMP</span><b>41 °C</b></div><div><span>MODE</span><b>BATTERY</b></div><div><span>E_TODAY</span><b>19.7 kWh</b></div></div></div>';
  };

  function phone(key, sc) {
    return '<div class="phone"' + (sc ? ' style="--s:' + sc + '"' : '') + '><div class="phone-in"><div class="scr" data-screen="' + key + '">' + S[key]() + '<div class="home-ind"></div></div></div></div>';
  }
  document.querySelectorAll('[data-phone]').forEach(function (el) { el.outerHTML = phone(el.getAttribute('data-phone'), el.getAttribute('data-s')); });

  /* prototype */
  var proto = document.getElementById('proto-phone');
  if (proto) {
    var order = ['home', 'check', 'today', 'health', 'alert', 'rules', 'savings'];
    var cur = 'home', btns = document.querySelectorAll('.proto-steps button');
    var show = function (key, anim) {
      cur = key; proto.innerHTML = phone(key);
      if (anim !== false) proto.querySelector('.scr').classList.add('scr-anim');
      btns.forEach(function (b) { var on = b.getAttribute('data-step') === key; b.classList.toggle('is-on', on); b.setAttribute('aria-current', on ? 'step' : 'false'); });
      var live = document.getElementById('proto-live'), lb = document.querySelector('.proto-steps [data-step="' + key + '"] b');
      if (live && lb) live.textContent = 'Showing: ' + lb.textContent;
    };
    proto.addEventListener('click', function (e) {
      var t = e.target.closest('[data-go]');
      if (t) { show(t.getAttribute('data-go')); return; }
      var sc = proto.querySelector('.scr'); sc.classList.remove('flash'); void sc.offsetWidth; sc.classList.add('flash');
    });
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-step')); }); });
    var nav = function (d) { var i = (order.indexOf(cur) + d + order.length) % order.length; show(order[i]); };
    document.getElementById('proto-next').addEventListener('click', function () { nav(1); });
    document.getElementById('proto-prev').addEventListener('click', function () { nav(-1); });
    document.getElementById('proto-reset').addEventListener('click', function () { show('home'); });
    show('home', false);
  }

  var gal = document.querySelector('.gallery');
  document.querySelectorAll('[data-gal]').forEach(function (b) {
    b.addEventListener('click', function () { gal.scrollBy({ left: (b.getAttribute('data-gal') === 'next' ? 1 : -1) * 420, behavior: 'smooth' }); });
  });

  var top = document.querySelector('.cs-top'), bar = document.querySelector('.cs-progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.cs-toc a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var onScroll = function () {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    top.classList.toggle('is-stuck', y > 10); bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    var on = -1; secs.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top < 140) on = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-on', i === on); });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
})();
