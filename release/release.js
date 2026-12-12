/* Release case study · devices, prototypes and page behaviour */
(function () {
  'use strict';
  var sv = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var I = {
    home: sv('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/>'),
    cal: sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    users: sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.5-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 010 7M18 14.5c2 .8 3.2 2.8 3.5 5.5"/>'),
    split: sv('<circle cx="12" cy="12" r="9"/><path d="M12 3v9l7 5"/>'),
    live: sv('<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 000 8.4M16.2 7.8a6 6 0 010 8.4M4.9 4.9a10 10 0 000 14.2M19.1 4.9a10 10 0 010 14.2"/>'),
    money: sv('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'),
    link: sv('<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'),
    check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    bell: sv('<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/>'),
    share: sv('<path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 002 2h10a2 2 0 002-2v-5"/>')
  };
  var SB = function () { return '<div class="sb"><span>9:41</span><span class="ic"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.5L.8 4.2a10.2 10.2 0 0114.4 0z" fill="currentColor"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/></svg></span></div>'; };
  var cover = function (cls, small) { return '<div class="ca ' + (cls || '') + '" style="position:relative">' + (small ? '' : '<div class="ca-in"><span class="a">Ayo Vale</span><span class="hz"></span><span class="t">Morning<br>Light</span></div>') + '</div>'; };

  /* ---------------- desktop app ---------------- */
  var NAV = [['overview', 'home', 'Overview'], ['plan', 'cal', 'Rollout plan'], ['fans', 'users', 'Fans', '1.2k'], ['splits', 'split', 'Credits and splits', '1'], ['live', 'live', 'Release day'], ['money', 'money', 'Earnings']];
  function side(on) {
    return '<aside class="r-side"><div class="r-logo"><i></i>Release</div>' +
      '<div class="r-rel"><span class="ca" style="width:42px;height:42px;border-radius:10px"></span><div><b>Morning Light</b><span>Single · 27 Dec 2026</span></div></div>' +
      NAV.map(function (n) { return '<div class="r-nav' + (n[0] === on ? ' on' : '') + '" data-go="' + (n[0] === 'fans' ? 'overview' : n[0]) + '">' + I[n[1]] + n[2] + (n[3] ? '<span class="bdg">' + n[3] + '</span>' : '') + '</div>'; }).join('') +
      '<div class="foot2"><i>A</i><div><b style="color:var(--cream);font-weight:500;display:block">Ayo Vale</b>Independent artist</div></div></aside>';
  }
  var D = {};
  D.overview = function () {
    return '<div class="r">' + side('overview') + '<main class="r-main">' +
      '<div class="r-head"><div><span class="k">Release room</span><h1>Morning Light is out in 15 days</h1></div><div class="r-btns"><span class="r-btn">' + I.link + 'rls.to/morninglight</span><span class="r-btn cue" data-go="plan">Open plan</span></div></div>' +
      '<div class="r-grid" style="grid-template-columns:1.3fr 1fr 1fr 1fr">' +
        '<div class="r-count"><span class="ca" style="width:84px;height:84px;border-radius:14px"></span><div><div style="font-size:12px;color:var(--mut-d)">Out Saturday 27 December, 00:00</div><div class="dg" style="margin-top:8px"><div><b>15</b><span>days</span></div><div><b>06</b><span>hrs</span></div><div><b>42</b><span>min</span></div></div></div></div>' +
        '<div class="r-card r-kpi"><span>Pre-saves</span><b>1,284</b><em>+212 this week</em></div>' +
        '<div class="r-card r-kpi"><span>WhatsApp reminders</span><b>612</b><em>+88 this week</em></div>' +
        '<div class="r-card r-kpi"><span>Page visits to pre-save</span><b>13%</b><span>9,870 visits</span></div></div>' +
      '<div class="r-grid" style="grid-template-columns:1.6fr 1fr;flex:1">' +
        '<div class="r-card"><h3>Pre-saves <span>Last 21 days</span></h3>' +
          '<svg viewBox="0 0 600 190" style="width:100%;height:auto;margin-top:8px"><g stroke="#f0ebe3"><line x1="0" x2="600" y1="40" y2="40"/><line x1="0" x2="600" y1="95" y2="95"/><line x1="0" x2="600" y1="150" y2="150"/></g>' +
          '<path d="M0 150 L40 146 L80 141 L120 130 L160 126 L200 104 L240 98 L280 92 L320 88 L360 70 L400 66 L440 60 L480 47 L520 42 L560 30 L600 22 L600 150Z" fill="rgba(234,88,12,.12)"/><path d="M0 150 L40 146 L80 141 L120 130 L160 126 L200 104 L240 98 L280 92 L320 88 L360 70 L400 66 L440 60 L480 47 L520 42 L560 30 L600 22" fill="none" stroke="#ea580c" stroke-width="3" stroke-linejoin="round"/>' +
          '<g font-family="DM Mono" font-size="11" fill="#8f877c"><text x="200" y="176">Cover reveal</text><text x="360" y="176">Snippet 1</text><text x="520" y="176">Live session</text></g>' +
          '<g fill="#ea580c"><circle cx="200" cy="104" r="5"/><circle cx="360" cy="70" r="5"/><circle cx="560" cy="30" r="5"/></g></svg>' +
          '<div class="cities" style="margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:0 30px"><div><b>Lagos</b><i style="width:100%"></i><span>42%</span></div><div><b>Accra</b><i style="width:22%"></i><span>9%</span></div><div><b>Abuja</b><i style="width:34%"></i><span>14%</span></div><div><b>London</b><i style="width:19%"></i><span>8%</span></div></div></div>' +
        '<div class="r-card"><h3>Release checklist <span>9 of 12</span></h3><div class="chk" style="margin-top:8px">' +
          [['y', 'Final master uploaded', ''], ['y', 'Artwork, 3000 × 3000', ''], ['y', 'Delivered to 12 stores', 'Dec 2'], ['y', 'Lyrics sent to stores', ''], ['y', 'Pre-save page live', ''], ['h', 'Splits signed', '3 of 4'], ['', 'Release-day posts', '2 of 6'], ['', 'Lyric video', 'Dec 30']].map(function (c) { return '<div><i class="' + c[0] + '">' + (c[0] === 'y' ? '✓' : c[0] === 'h' ? '!' : '') + '</i>' + c[1] + '<span>' + c[2] + '</span></div>'; }).join('') +
        '</div></div></div></main></div>';
  };
  D.plan = function () {
    var P = function (d) { return ((d + 30) / 44 * 100).toFixed(1) + '%'; };
    var bar = function (a, b, label, bg, fg) { return '<b style="left:' + P(a) + ';width:calc(' + P(b) + ' - ' + P(a) + ');background:' + bg + ';color:' + (fg || '#0e0d0c') + '">' + label + '</b>'; };
    var rows = [['Content', bar(-21, -19, 'Cover reveal', '#0e0d0c', '#f2ede4') + bar(-15, -11, 'Pre-save push', '#ea580c') + bar(-9, -1, 'Snippets ×3', '#f2c48d') + bar(3, 6, 'Lyric video', '#d6d0c4')],
      ['Playlists', bar(-28, -21, 'Pitch to editors', '#d6d0c4') + bar(-12, -5, 'Curators', '#d6d0c4')],
      ['Press', bar(-7, 2, 'Blogs and radio', '#22a06b')],
      ['Community', bar(-2, -1, 'Listening party', '#ea580c') + bar(0, 1, 'Release day', '#0e0d0c', '#f2ede4')],
      ['Ads', bar(-3, 8, 'Story ads, ₦40k', '#f2c48d')]];
    return '<div class="r">' + side('plan') + '<main class="r-main">' +
      '<div class="r-head"><div><span class="k">Rollout plan</span><h1>30 days before, 14 days after</h1></div><div class="r-btns"><span class="r-btn">Templates</span><span class="r-btn or">+ Add task</span></div></div>' +
      '<div class="r-card" style="position:relative"><div class="gantt"><div></div><div class="scale"><span>D−30</span><span>D−21</span><span>D−14</span><span>D−7</span><span>Release</span><span>D+7</span><span>D+14</span></div>' +
      rows.map(function (r) { return '<div class="lbl">' + r[0] + '</div><div class="lane">' + r[1] + '</div>'; }).join('') +
      '</div><span class="today-line" style="left:calc(120px + 18px + (100% - 156px) * ' + (15 / 44).toFixed(3) + ');top:44px;bottom:18px"></span></div>' +
      '<div class="r-grid" style="grid-template-columns:1fr 1fr 1fr">' +
        '<div class="r-card"><h3>Today <span>Fri 12 Dec</span></h3><p style="margin-top:10px;font-size:13.5px;line-height:1.5">Post the pre-save link with the cover. Stories with a link get most of your pre-saves.</p><div class="r-btns" style="margin-top:12px"><span class="r-btn or">Make the post</span></div></div>' +
        '<div class="r-card"><h3>Next <span>Mon 15 Dec</span></h3><p style="margin-top:10px;font-size:13.5px;line-height:1.5">Snippet 1: the chorus, 15 seconds, vertical. Suggested caption is ready.</p></div>' +
        '<div class="r-card"><h3>Waiting on <span>1 person</span></h3><p style="margin-top:10px;font-size:13.5px;line-height:1.5">Kemi O. hasn\'t signed her split. Stores pay on time either way, but splits pay out only when everyone signs.</p></div></div>' +
      '</main></div>';
  };
  D.splits = function () {
    var ppl = [['A', 'Ayo Vale', 'Artist, writer', 55, 'ok', '#ea580c'], ['D', 'Dayo K.', 'Producer', 25, 'ok', '#d6d0c4'], ['K', 'Kemi O.', 'Co-writer', 15, 'wait', '#f2c48d'], ['L', 'Lanre M.', 'Mixing and mastering', 5, 'ok', '#22a06b']];
    var c = 2 * Math.PI * 70, off = 0;
    var donut = '<svg viewBox="0 0 180 180" style="width:180px;height:180px;transform:rotate(-90deg)">' + ppl.map(function (p) { var l = c * p[3] / 100, s = '<circle cx="90" cy="90" r="70" fill="none" stroke="' + p[5] + '" stroke-width="26" stroke-dasharray="' + (l - 2).toFixed(1) + ' ' + c.toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '"/>'; off += l; return s; }).join('') + '</svg>';
    return '<div class="r">' + side('splits') + '<main class="r-main">' +
      '<div class="r-head"><div><span class="k">Credits and splits</span><h1>Who made it, and who gets paid</h1></div><div class="r-btns"><span class="r-btn">Export credits</span><span class="r-btn or">Remind Kemi</span></div></div>' +
      '<div class="r-grid" style="grid-template-columns:1.7fr 1fr">' +
        '<div class="r-card"><table class="tbl"><thead><tr><th>Person</th><th>Role</th><th>Share</th><th>Signed</th><th>Paid to</th></tr></thead><tbody>' +
        ppl.map(function (p) { return '<tr><td><span class="who"><i style="background:' + p[5] + '">' + p[0] + '</i>' + p[1] + '</span></td><td>' + p[2] + '</td><td class="num">' + p[3] + '%</td><td><span class="st ' + p[4] + '">' + (p[4] === 'ok' ? '✓ Signed' : 'Waiting') + '</span></td><td class="num">' + (p[4] === 'ok' ? '•••• ' + (4000 + p[3] * 37) : '—') + '</td></tr>'; }).join('') +
        '</tbody></table><p style="font-size:12.5px;color:var(--mut);margin-top:14px">Splits add up to 100%. Everyone gets a signing link by WhatsApp or email. Payouts go straight to each person\'s bank account.</p></div>' +
        '<div class="r-card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px"><div style="position:relative">' + donut + '<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><b style="font-size:30px;letter-spacing:-.04em">3 of 4</b><div style="font-size:12px;color:var(--mut)">signed</div></div></div></div>' +
        '<div style="font-size:13px;text-align:center;line-height:1.5;max-width:240px">Kemi was sent her link on 9 Dec. Release will remind her again tomorrow.</div></div></div>' +
      '</main></div>';
  };
  D.live = function () {
    var pl = [['Spotify', 18940, '#22a06b'], ['Audiomack', 11420, '#f2c48d'], ['Apple Music', 9880, '#ea580c'], ['YouTube Music', 5210, '#9c978f'], ['Boomplay', 2760, '#6e6a64']];
    return '<div class="r">' + side('live') + '<main class="r-main">' +
      '<div class="r-head"><div><span class="k" style="color:var(--cue)">● Live · first 24 hours</span><h1>Morning Light is out</h1></div><div class="r-btns"><span class="r-btn">' + I.share + 'Share card</span><span class="r-btn cue" data-go="money">Earnings</span></div></div>' +
      '<div class="r-grid" style="grid-template-columns:1fr 1.2fr 1fr;flex:1">' +
        '<div class="r-card" style="background:var(--ink);color:var(--cream);border-color:var(--ink);display:flex;flex-direction:column"><span style="font-size:12.5px;color:var(--mut-d)">Streams so far</span><div class="big-live" style="margin-top:12px">48,210</div><span style="font-size:13px;color:var(--mint);margin-top:8px">1,284 pre-saves played it first</span>' +
          '<div style="margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><span style="font-size:11.5px;color:var(--mut-d)">Playlist adds</span><b style="display:block;font-size:22px">326</b></div><div><span style="font-size:11.5px;color:var(--mut-d)">Shares</span><b style="display:block;font-size:22px">1,940</b></div></div></div>' +
        '<div class="r-card"><h3>By platform</h3><div class="plat" style="margin-top:12px">' + pl.map(function (p) { return '<div><b style="font-weight:500">' + p[0] + '</b><i style="width:' + (p[1] / 18940 * 100).toFixed(0) + '%;background:' + p[2] + '"></i><span>' + p[1].toLocaleString('en-US') + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="r-card"><h3>Happening now</h3><div class="feed" style="margin-top:8px">' +
          [['Added to a 40k-follower worship playlist', '2m'], ['WhatsApp reminders sent to 612 fans', '00:00'], ['Pre-saves delivered to 1,284 libraries', '00:00'], ['Dayo K. shared the release card', '01:12'], ['Top city right now: Lagos', 'now']].map(function (f) { return '<div><i></i>' + f[0] + '<span>' + f[1] + '</span></div>'; }).join('') +
        '</div></div></div></main></div>';
  };
  D.money = function () {
    var m = [['Dec', 52], ['Jan', 140], ['Feb', 118], ['Mar', 96, 1]];
    return '<div class="r">' + side('money') + '<main class="r-main">' +
      '<div class="r-head"><div><span class="k">Earnings</span><h1>₦386,400 since release</h1></div><div class="r-btns"><span class="r-btn">Statements</span><span class="r-btn or">Pay everyone</span></div></div>' +
      '<div class="r-grid" style="grid-template-columns:1fr 1.3fr;flex:1">' +
        '<div class="r-card"><h3>By month <span>Estimated, in naira</span></h3><div class="bars">' + m.map(function (x) { return '<div class="' + (x[2] ? 'on' : '') + '"><i style="height:' + x[1] + 'px"></i>' + x[0] + '</div>'; }).join('') + '</div><p style="font-size:12.5px;color:var(--mut);margin-top:12px">About ₦2 a stream on average, across stores.</p></div>' +
        '<div class="r-card"><h3>Next payout <span>Fri 3 April</span></h3><table class="tbl" style="margin-top:8px"><thead><tr><th>Person</th><th>Share</th><th>Amount</th></tr></thead><tbody>' +
          [['A', 'Ayo Vale', 55, '212,520', '#ea580c'], ['D', 'Dayo K.', 25, '96,600', '#d6d0c4'], ['K', 'Kemi O.', 15, '57,960', '#f2c48d'], ['L', 'Lanre M.', 5, '19,320', '#22a06b']].map(function (p) { return '<tr><td><span class="who"><i style="background:' + p[4] + '">' + p[0] + '</i>' + p[1] + '</span></td><td class="num">' + p[2] + '%</td><td class="num">₦' + p[3] + '</td></tr>'; }).join('') +
        '</tbody></table></div></div></main></div>';
  };

  /* ---------------- phone screens ---------------- */
  var M = {};
  M.presave = function (saved) {
    return SB() + '<div style="position:absolute;inset:52px 0 0;overflow:hidden">' +
      '<div class="m-cover ca"><div class="ca-in"><span class="a">Ayo Vale</span><span class="hz"></span><span class="t">Morning<br>Light</span></div></div>' +
      '<div class="m-pad"><div class="m-h">Morning Light</div><div class="m-sub">Ayo Vale · New single</div>' +
      '<div class="m-cd"><div><b>15</b><span>Days</span></div><div><b>06</b><span>Hrs</span></div><div><b>42</b><span>Min</span></div><div><b>09</b><span>Sec</span></div></div>' +
      '<div class="m-plat">' +
        '<div' + (saved ? ' class="done"' : '') + ' data-go="saved"><i style="background:#22a06b"></i>Spotify<span>' + (saved ? '✓ Saved' : 'Pre-save') + '</span></div>' +
        '<div data-go="saved"><i style="background:#ea580c"></i>Apple Music<span>Pre-add</span></div>' +
        '<div data-go="saved"><i style="background:#f2c48d"></i>Audiomack<span>Pre-save</span></div></div>' +
      '<div class="m-wa" data-go="saved">' + I.bell + 'Remind me on WhatsApp</div></div></div>';
  };
  M.saved = function () {
    return SB() + '<div style="position:absolute;inset:52px 0 0">' +
      '<div class="m-ok"><div class="ring">' + I.check + '</div><h3>You\'re in. It lands in your library on 27 December.</h3><p>We\'ll also send one WhatsApp message at midnight when it\'s out. No other messages.</p></div>' +
      '<div class="m-share"><span class="ca" style="width:60px;height:60px;border-radius:12px"></span><div style="flex:1"><b>Share with a friend</b><span>Your link counts toward Ayo\'s top fans</span></div><span style="width:40px;height:40px;border-radius:50%;background:var(--cue);display:grid;place-items:center;color:var(--ink)">' + I.share.replace('<svg', '<svg style="width:18px"') + '</span></div>' +
      '<div class="m-pad"><div class="m-plat" style="margin-top:0"><div class="done"><i style="background:#22a06b"></i>Spotify<span>✓ Saved</span></div><div data-go="presave"><i style="background:#ea580c"></i>Apple Music<span>Pre-add</span></div></div></div></div>';
  };
  M.live = function () {
    return SB() + '<div style="position:absolute;inset:52px 0 0"><div class="m-live"><span class="k"><i></i>Out now · 14 hours</span><div class="n">31,460</div><div class="s">streams across 12 stores</div>' +
      '<div class="m-cards"><div><span>Playlist adds</span><b>212</b></div><div><span>Top city</span><b>Lagos</b></div><div><span>Pre-saves played</span><b>1,284</b></div><div><span>Shares</span><b>1,106</b></div></div>' +
      '<div class="m-noti"><i></i><div><b>Added to a worship playlist</b><span>40,200 followers · 6 min ago</span></div></div>' +
      '<div class="m-noti"><i style="background:var(--cue)"></i><div><b>Post your thank-you</b><span>Fans who pre-saved are listening right now</span></div></div></div>' +
      '<div class="m-tab"><span class="on">' + I.live + 'Live</span><span>' + I.cal + 'Plan</span><span>' + I.users + 'Fans</span><span>' + I.money + 'Money</span></div></div>';
  };

  function laptop(key, s) { return '<div class="laptop"' + (s ? ' data-max="' + s + '" style="--s:' + s + '"' : '') + '><div class="laptop-in"><div class="lid"><div class="lscr"><div class="lscr-in">' + D[key]() + '</div></div></div><div class="base"></div></div></div>'; }
  function phone(key, s, arg) { return '<div class="phone"' + (s ? ' data-max="' + s + '" style="--s:' + s + '"' : '') + '><div class="phone-in"><div class="scr' + (key === 'live' ? ' dk' : '') + '">' + M[key](arg) + '<div class="home-ind"></div></div></div></div>'; }
  document.querySelectorAll('[data-laptop]').forEach(function (el) { el.outerHTML = laptop(el.getAttribute('data-laptop'), el.getAttribute('data-s')); });
  document.querySelectorAll('[data-phone]').forEach(function (el) { el.outerHTML = phone(el.getAttribute('data-phone'), el.getAttribute('data-s')); });
  /* scale laptops (and phones) to fit their column on small screens */
  function fitAll() {
    document.querySelectorAll('.laptop[data-max],.phone[data-max]').forEach(function (d) {
      var max = parseFloat(d.getAttribute('data-max')), w = d.parentElement.clientWidth, base = d.classList.contains('laptop') ? 1120 : 380;
      
      d.style.setProperty('--s', Math.min(max, w / base).toFixed(3));
    });
  }
  addEventListener('resize', fitAll);

  fitAll();

  /* ---------------- prototypes ---------------- */
  var pl = document.getElementById('proto-laptop'), pp = document.getElementById('proto-phone');
  var tabs = document.querySelectorAll('.proto-tabs button');
  var showL = function (k) {
    pl.innerHTML = laptop(k, pl.getAttribute('data-s'));
    pl.querySelector('.lscr-in').classList.add('fade-in');
    tabs.forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-k') === k); });
  };
  var showP = function (k) { pp.innerHTML = phone(k, pp.getAttribute('data-s')); pp.querySelector('.scr').classList.add('fade-in'); };
  if (pl) {
    showL('overview'); showP('presave');
    var fit = function () { var w = pl.parentNode.clientWidth; pl.setAttribute('data-s', Math.min(1, w / 1120).toFixed(3)); var l = pl.querySelector('.laptop'); if (l) l.style.setProperty('--s', pl.getAttribute('data-s')); };
    fit(); addEventListener('resize', fit);
    pl.addEventListener('click', function (e) { var t = e.target.closest('[data-go]'); if (t) { showL(t.getAttribute('data-go')); fit(); } else { var s = pl.querySelector('.lscr-in'); s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash'); } });
    pp.addEventListener('click', function (e) { var t = e.target.closest('[data-go]'); if (t) showP(t.getAttribute('data-go')); else { var s = pp.querySelector('.scr'); s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash'); } });
    tabs.forEach(function (b) { b.addEventListener('click', function () { showL(b.getAttribute('data-k')); fit(); }); });
  }

  /* ---------------- now playing bar ---------------- */
  var np = document.querySelector('.np'), tracks = Array.prototype.slice.call(document.querySelectorAll('[data-track]'));
  var npT = np && np.querySelector('.t b'), npS = np && np.querySelector('.t span'), npP = np && np.querySelector('.prog i');
  var prev = np && np.querySelector('[data-np=prev]'), next = np && np.querySelector('[data-np=next]');
  var curI = -1;
  var onScroll = function () {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    var i = -1; tracks.forEach(function (t, k) { if (t.getBoundingClientRect().top < innerHeight * .4) i = k; });
    np.classList.toggle('on', i > -1 && y < h - 200);
    if (i !== curI && i > -1) { curI = i; npT.textContent = tracks[i].getAttribute('data-track'); npS.textContent = tracks[i].getAttribute('data-no') + ' · Release, a case study'; }
    npP.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  };
  if (np) {
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    prev.addEventListener('click', function (e) { e.preventDefault(); var t = tracks[Math.max(0, curI - 1)]; if (t) t.scrollIntoView({ behavior: 'smooth' }); });
    next.addEventListener('click', function (e) { e.preventDefault(); var t = tracks[Math.min(tracks.length - 1, curI + 1)]; if (t) t.scrollIntoView({ behavior: 'smooth' }); });
  }


  /* ---------------- top bar, progress, contents ---------------- */
  var topb = document.querySelector('.cs-top'), pbar = document.querySelector('.cs-progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.cs-toc a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if (topb) {
    var onS = function () {
      var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      topb.classList.toggle('is-stuck', y > 10); pbar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
      var on = -1; secs.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top < 140) on = i; });
      links.forEach(function (a, i) { a.classList.toggle('is-on', i === on); });
    };
    addEventListener('scroll', onS, { passive: true }); onS();
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.rv,.rv-eq').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.rv,.rv-eq').forEach(function (el) { el.classList.add('in'); });
})();
