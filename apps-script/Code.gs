/**
 * MANNORR — website database
 * Google Apps Script bound to the "MANNORR Database" Google Sheet.
 *
 * What it does
 *  - Receives every form on mannorr.com (POST) and adds one row to the right tab:
 *      Design    design project enquiries (each one can get an automatic proposal PDF, see PROPOSALS below)
 *      Ministry  bookings to minister in song or teach
 *      Students  registrations for the Design Master Class (mannorr.com/learn)
 *      Updates   people asking to hear when In You is out
 *  - Gives each row a reference (DE-0001, MB-0001, ST-0001, UP-0001) and a Status you update.
 *  - Emails NOTIFY_EMAIL for each new enquiry, booking or student, with a one-tap WhatsApp button.
 *  - Optionally emails the person a short confirmation.
 *
 * Setup: see apps-script/README.md. Run `setup` once, then deploy as a Web app.
 */

const CONFIG = {
  NOTIFY_EMAIL: "hellomannorr@gmail.com",
  OWNER_NAME: "MANNORR",
  SEND_CONFIRMATION: true,          // thank-you email to the person, when they give an email
  DEFAULT_COUNTRY_CODE: "234",      // turns 0803… into 234803… for WhatsApp
  DUPLICATE_WINDOW_SECONDS: 120,    // same email + same form within this window = same submission
  MIN_FILL_MS: 2500,                // forms sent faster than this are treated as bots
  MAX_PER_10_MIN: 30,               // site-wide cap, protects your inbox and email quota
  CONFIRM_ONCE_PER_EMAIL_HOURS: 6,  // an address gets at most one confirmation per 6 hours
  RESERVE_EMAIL_QUOTA: 10           // keep this many daily emails for your own notifications
};

/* Design Master Class (mannorr.com/learn).
   The payment details below go in the registration email. They are never shown on the website.
   To change them without editing code, add Script properties CLASS_ACCOUNT_NAME and CLASS_ACCOUNT_NUMBER
   (Project Settings → Script properties); those win over the values here. */
const CLASS = {
  name: "Design Master Class",
  fee: "₦100,000",
  slots: 20,                       // registrations close once this many students have paid (in full or part 1)
  part: "₦50,000",                 // each part, for students paying in two parts
  part1Due: "Friday 5 February 2027",
  part2Due: "Sunday 28 February 2027",
  firstClass: "Saturday 6 February 2027",
  closes: "2027-01-31T00:00:00+01:00",   // registration closes at the end of Saturday 30 January 2027 (one week before the first class)
  bank: "Guaranty Trust Bank (GTBank)",
  accountName: "TETRADOTH CREATIVES",
  accountNumber: "0674423467",
  narration: "DESIGN CLASS + your full name",
  dates: "Saturdays, 6 pm WAT · 6 February to 29 May 2027"
};
function classAccount() {
  const p = PropertiesService.getScriptProperties();
  const name = (p.getProperty("CLASS_ACCOUNT_NAME") || CLASS.accountName || "").trim(), number = (p.getProperty("CLASS_ACCOUNT_NUMBER") || CLASS.accountNumber || "").trim();
  return name && number ? { name: name, number: number } : null;
}

/* Each form: tab name, reference prefix, statuses, columns [Header, field], required fields. */
const FORMS = {
  design: {
    sheet: "Design", prefix: "DE-", label: "Design enquiry", notify: true,
    statuses: ["New", "Proposal sent", "Approved", "Replied", "Call booked", "Won", "Lost"],
    required: ["name", "email"],
    columns: [["Reference","ref"],["Received","received"],["Status","status"],["Name","name"],["Email","email"],
              ["Phone","phone"],["WhatsApp","wa"],["Company","company"],["Project","project"],["Budget","budget"],
              ["Timeline","timeline"],["Message","message"],["Page","page"],["Notes","notes"],["Source","source"],
              ["Country","country"],["Services","services"],["Proposal","proposal"],["Token","token"],["Stage","stage"]]
  },
  ministry: {
    sheet: "Ministry", prefix: "MB-", label: "Ministry booking", notify: true,
    statuses: ["New", "Replied", "Confirmed", "Done", "Declined"],
    required: ["name", "email", "phone"],
    columns: [["Reference","ref"],["Received","received"],["Status","status"],["Name","name"],["Email","email"],
              ["Phone","phone"],["WhatsApp","wa"],["Organisation","org"],["Event","event"],["Date","date"],
              ["City","city"],["Request","request"],["Message","message"],["Page","page"],["Notes","notes"],["Source","source"]]
  },
  learn: {
    sheet: "Students", prefix: "ST-", label: "Student application", notify: true,
    statuses: ["New", "Contacted", "Accepted", "Part 1 paid", "Paid", "In progress", "Completed", "Declined", "Released"],   // New = registered, not yet paid
    required: ["name", "email", "phone"],
    columns: [["Reference","ref"],["Received","received"],["Status","status"],["Name","name"],["Email","email"],
              ["Phone","phone"],["WhatsApp","wa"],["City","city"],["Level","level"],["Focus","focus"],
              ["Format","format"],["Laptop","laptop"],["Start","start"],["Goals","message"],["Page","page"],["Notes","notes"],["Source","source"],
              ["Cohort","cohort"],["Heard about","heard"],["Payment plan","plan"],["Agreement","agreement"]]
  },
  updates: {
    sheet: "Updates", prefix: "UP-", label: "Waitlist sign-up", notify: true,
    statuses: ["Subscribed", "Unsubscribed"],
    required: ["email"],
    columns: [["Reference","ref"],["Received","received"],["Status","status"],["Name","name"],["Email","email"],
              ["Interest","interest"],["Page","page"],["Notes","notes"],["Source","source"]]
  }
};

const STATUS_COLOURS = {
  "New": "#FAD4CF", "Replied": "#D9E7F5", "Contacted": "#D9E7F5", "Call booked": "#E9DDF4",
  "Proposal sent": "#FCEBC4", "Approved": "#D3EBD9", "Part 1 paid": "#E9DDF4", "Released": "#E4E4E4", "Confirmed": "#FCEBC4", "Accepted": "#E9DDF4", "Paid": "#FCEBC4",
  "In progress": "#FCEBC4", "Won": "#D3EBD9", "Done": "#D3EBD9", "Completed": "#D3EBD9",
  "Subscribed": "#D3EBD9", "Lost": "#E4E4E4", "Declined": "#E4E4E4", "Unsubscribed": "#E4E4E4"
};

/* ---------- one-time setup: run this from the editor ---------- */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(FORMS).forEach((key, i) => {
    const f = FORMS[key];
    let sh = ss.getSheetByName(f.sheet);
    if (!sh) sh = ss.insertSheet(f.sheet, i);
    const headers = f.columns.map(c => c[0]);
    sh.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight("bold").setFontColor("#F2F0EC").setBackground("#111111").setVerticalAlignment("middle");
    sh.setFrozenRows(1);
    sh.setRowHeight(1, 34);
    headers.forEach((h, c) => {
      const w = { Reference: 90, Received: 140, Status: 120, Message: 320, Goals: 320, Notes: 240, Email: 210, Token: 80, Proposal: 170 }[h] || 150;
      sh.setColumnWidth(c + 1, w);
    });
    const rc = headers.indexOf("Received") + 1;
    sh.getRange(2, rc, sh.getMaxRows() - 1, 1).setNumberFormat("dd mmm yyyy, hh:mm");
    ["Message", "Goals", "Notes"].forEach(h => {
      const c = headers.indexOf(h) + 1;
      if (c) sh.getRange(2, c, sh.getMaxRows() - 1, 1).setWrap(true);
    });
    const sc = headers.indexOf("Status") + 1;
    const statusRange = sh.getRange(2, sc, sh.getMaxRows() - 1, 1);
    statusRange.setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(f.statuses, true).setAllowInvalid(false).build());
    sh.setConditionalFormatRules(f.statuses.filter(s => STATUS_COLOURS[s]).map(s =>
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s).setBackground(STATUS_COLOURS[s]).setRanges([statusRange]).build()));
  });
  const def = ss.getSheetByName("Sheet1");
  if (def && def.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(def);
  setupOrders();
  // Daily check that emails the two-part payment reminders (see classReminders)
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "classReminders"))
    ScriptApp.newTrigger("classReminders").timeBased().everyDays(1).atHour(9).inTimezone("Africa/Lagos").create();
  ss.toast("Design, Ministry, Students, Updates and Orders tabs are ready.", "MANNORR");
}

/* ---------- web app ---------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === "read") return json(readBook(p.code, p.mode));
  if (p.action === "proposal") return json(proposalData(p.t));
  return json({ ok: true, service: "MANNORR database" });
}

function doPost(e) {
  // Flutterwave webhook (JSON body). Checked against Flutterwave with your secret key before anything is marked paid.
  if (e && e.postData && /json/.test(e.postData.type || "")) {
    try {
      const body = JSON.parse(e.postData.contents || "{}");
      const id = body && body.data && body.data.id;
      if (id) confirmOrder("", String(id), "successful");
    } catch (err) { console.error("webhook", err); }
    return json({ ok: true });
  }
  const p = (e && e.parameter) || {};
  if (p.form === "order-start") return json(startOrder(p));
  if (p.form === "order-confirm") return json(confirmOrder(clean(p.ref, 20), clean(p.transaction_id, 20).replace(/\D/g, ""), clean(p.status, 20)));
  if (p.form === "order-resend") return json(resendReading(clean(p.email, 200).toLowerCase()));

  // Spam traps: real people never fill the hidden "website" field, and take more than a moment.
  if (p.website) return json({ ok: true, ref: "" });
  if (p.t && Number(p.t) < CONFIG.MIN_FILL_MS) return json({ ok: true, ref: "" });

  const form = FORMS[clean(p.form, 20)];
  if (!form) return json({ ok: false, error: "Unknown form." });
  const formKey = clean(p.form, 20);

  const d = {};
  form.columns.forEach(c => { d[c[1]] = clean(p[c[1]], c[1] === "message" ? 2000 : 300); });
  d.email = d.email.toLowerCase();

  const missing = form.required.filter(k => !d[k]);
  if (missing.length) return json({ ok: false, error: "Please fill in your " + missing.join(", ") + "." });
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return json({ ok: false, error: "Please check your email address." });

  let phone = "";
  if (d.phone) {
    phone = intlPhone(d.phone);
    if (phone.length < 10) return json({ ok: false, error: "Please check your phone number." });
    d.phone = "'+" + phone;   // keep the + as text
  }

  // Design enquiries sent while proposals are live on the site get a proposal PDF by email.
  const wantsProposal = formKey === "design" && p.proposal === "1";
  if (formKey === "design") {
    d.token = ""; d.proposal = "";   // only ever set here, never from the form
    d.services = String(p.services || "").split(",").map(s => s.trim()).filter(s => PROPOSALS.services.indexOf(s) > -1).slice(0, 1).join(",");   // one service per proposal
    if (wantsProposal && !d.services) return json({ ok: false, error: "Please choose at least one thing you need." });
  }

  // The class is full once CLASS.slots students are marked Paid in the Students tab.
  if (formKey === "learn" && Date.now() >= Date.parse(CLASS.closes)) {
    return json({ ok: false, error: "Registration for the Design Master Class closed on Saturday 30 January 2027. Email " + CONFIG.NOTIFY_EMAIL + " to hear about the next class." });
  }
  if (formKey === "learn" && classFull()) {
    return json({ ok: false, error: "The Design Master Class is full. Email " + CONFIG.NOTIFY_EMAIL + " to join the waiting list." });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const cache = CacheService.getScriptCache();
    const dupKey = "dup_" + formKey + "_" + Utilities.base64EncodeWebSafe((d.email || phone) + (d.interest ? "|" + d.interest : ""));
    const seen = cache.get(dupKey);
    if (seen) return json({ ok: true, ref: seen, duplicate: true, proposal: wantsProposal });

    const bucket = "rate_" + Math.floor(Date.now() / 600000);
    const count = Number(cache.get(bucket) || 0) + 1;
    cache.put(bucket, String(count), 700);
    if (count > CONFIG.MAX_PER_10_MIN) {
      return json({ ok: false, error: "A lot of messages are coming in right now. Please email " + CONFIG.NOTIFY_EMAIL + " instead." });
    }

    const sh = sheetFor(form);
    d.ref = nextRef(form);
    d.received = new Date();
    d.status = form.statuses[0];
    d.notes = "";
    if (wantsProposal) { d.token = Utilities.getUuid().replace(/-/g, ""); d.proposal = "Queued"; }
    if (formKey === "learn") { d.plan = twoPart(d) ? "Two parts" : "In full"; d.agreement = twoPart(d) ? "Sent, awaiting signature" : ""; }
    const waText = `Hello ${firstName(d.name)}, this is MANNORR. Thank you for your ${form.label.toLowerCase()} (${d.ref}).`;
    const waUrl = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(waText)}` : "";
    d.wa = waUrl ? `=HYPERLINK("${waUrl}","WhatsApp")` : "";

    sh.appendRow(form.columns.map(c => d[c[1]] === undefined ? "" : d[c[1]]));
    cache.put(dupKey, d.ref, CONFIG.DUPLICATE_WINDOW_SECONDS);

    if (form.notify) { try { notifyOwner(form, d, waUrl); } catch (err) { console.error("notify", err); } }

    if (wantsProposal) {
      try { queueProposals(); cache.put(dupKey, d.ref, CONFIG.DUPLICATE_WINDOW_SECONDS); return json({ ok: true, ref: d.ref, proposal: true }); }
      catch (err) { console.error("queue", err); }   // if it can't be queued, they still get the usual confirmation below
    }

    const emKey = "em_" + Utilities.base64EncodeWebSafe(d.email || "none");
    if (CONFIG.SEND_CONFIRMATION && form.notify && d.email && !cache.get(emKey)
        && MailApp.getRemainingDailyQuota() > CONFIG.RESERVE_EMAIL_QUOTA) {
      try {
        confirmPerson(form, d);
        cache.put(emKey, "1", Math.min(21600, CONFIG.CONFIRM_ONCE_PER_EMAIL_HOURS * 3600));
      } catch (err) { console.error("confirm", err); }
    }
    return json({ ok: true, ref: d.ref });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- emails ---------- */
// Table-based, inline-styled HTML so it renders cleanly in Gmail, Outlook and Apple Mail.

const BRAND = {
  ink: "#111111", paper: "#F2F0EC", grey: "#EBEAE8", muted: "#6B6660", line: "#E4E1DC", red: "#E4291C",
  font: "'Helvetica Neue',Helvetica,Arial,sans-serif", mono: "'SFMono-Regular',Menlo,Consolas,monospace",
  site: "https://mannorr.com", instagram: "https://www.instagram.com/_mannorr/"
};

const COPY = {
  design: {
    kicker: "Design enquiry",
    title: "Your project enquiry is in.",
    intro: "Thank you for thinking of me for your project. I read every brief myself, and I'll come back to you with questions or a time to talk.",
    steps: ["I review your brief", "A short discovery call", "A proposal, timeline and next steps"],
    alert: "New design enquiry"
  },
  ministry: {
    kicker: "Ministry booking",
    title: "Your booking request is in.",
    intro: "Thank you for inviting me. I'll pray over it, check the date, and get back to you to confirm the details.",
    steps: ["I check the date and pray over it", "We confirm the brief and logistics", "The ministration"],
    alert: "New ministry booking"
  },
  learn: {
    kicker: "Design Master Class",
    title: "You're registered.",
    intro: "Thank you for registering for the Design Master Class: Saturdays at 6 pm WAT, from 6 February to 29 May 2027. To confirm your place, pay the ₦100,000 fee by bank transfer using the details below. The class has 20 places, confirmed in the order payments come in.",
    steps: ["Pay ₦100,000 to the account below, with DESIGN CLASS and your full name as the narration",
            "Reply to this email with your proof of payment (a screenshot or receipt)",
            "You're confirmed and added to the closed WhatsApp community, with your onboarding pack"],
    alert: "New class registration"
  },
  updates: {
    kicker: "In You · Waitlist",
    title: "You're on the list.",
    intro: "Thank you for wanting to hear In You. It has been almost seven years in the making, and I can't wait to share it with you. It's out on 27 December, and you'll be among the first to know.",
    steps: ["You get one email on 27 December, the day In You is released", "Listen, share it, and sing along"],
    alert: "New waitlist sign-up"
  },
  "updates-veil": {
    kicker: "The Opened Veil · Waitlist",
    title: "You're on the list.",
    intro: "Thank you for wanting to read The Opened Veil. I'm writing it now, and you'll be among the first to know when it's ready.",
    steps: ["You get an email when The Opened Veil is released", "Read it, share it, and pass it on"],
    alert: "New book waitlist sign-up"
  },
  "updates-viral": {
    kicker: "The Viral Church · Updates",
    title: "You're on the list.",
    intro: "Thank you for wanting to be part of The Viral Church. We're still preparing, and you'll be among the first to know when and where we gather.",
    steps: ["You get an email when gatherings are announced", "Follow @viralchurchglobal on Instagram in the meantime"],
    alert: "New Viral Church sign-up"
  },
  "updates-apologetics": {
    kicker: "Apologetics Nigeria · Updates",
    title: "You're on the list.",
    intro: "Thank you for wanting to go deeper. You'll hear from me when a new teaching series, class or event is coming up.",
    steps: ["You get an email before each new series or event", "Find the current teaching at apologeticsnigeria.com"],
    alert: "New Apologetics sign-up"
  },
  "updates-paperback": {
    kicker: "Our Space · Paperback abroad",
    title: "You're on the list.",
    intro: "Thank you for wanting a paperback of Our Space. Delivery outside Nigeria isn't available yet, and you'll be the first to know when it is. The digital edition is available everywhere today.",
    steps: ["You get an email when delivery to your country opens", "Read the digital edition now at mannorr.com/our-space"],
    alert: "Paperback wanted outside Nigeria"
  },
  "updates-general": {
    kicker: "MANNORR · Updates",
    title: "You're on the list.",
    intro: "Thank you for signing up. You'll hear from me when there is news to share.",
    steps: ["You get an email when there is news", "Reply to this email any time"],
    alert: "New sign-up"
  }
};
// Each sign-up form on the site sends an "interest". The matching email copy is chosen here.
function copyFor(key, d) {
  if (key !== "updates") return COPY[key];
  const i = String((d && d.interest) || "");
  if (/veil/i.test(i)) return COPY["updates-veil"];
  if (/viral/i.test(i)) return COPY["updates-viral"];
  if (/apologetics/i.test(i)) return COPY["updates-apologetics"];
  if (/paperback/i.test(i)) return COPY["updates-paperback"];
  if (!i || /in you/i.test(i)) return COPY.updates;
  return COPY["updates-general"];
}

function formKeyOf(form) { return Object.keys(FORMS).find(k => FORMS[k] === form); }

function shell(preheader, inner) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>MANNORR</title></head>
<body style="margin:0;padding:0;background:${BRAND.grey}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BRAND.grey}" style="background:${BRAND.grey}">
<tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">
${inner}
<tr><td style="padding:24px 8px 0;font:12px/1.6 ${BRAND.font};color:${BRAND.muted};text-align:center">
<a href="${BRAND.site}" style="color:${BRAND.muted};text-decoration:none">mannorr.com</a> &nbsp;·&nbsp;
<a href="${BRAND.instagram}" style="color:${BRAND.muted};text-decoration:none">Instagram @_mannorr</a> &nbsp;·&nbsp;
<a href="mailto:${CONFIG.NOTIFY_EMAIL}" style="color:${BRAND.muted};text-decoration:none">${CONFIG.NOTIFY_EMAIL}</a>
</td></tr>
</table></td></tr></table></body></html>`;
}

function header(kicker, ref) {
  return `<tr><td bgcolor="${BRAND.ink}" style="background:${BRAND.ink};padding:22px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="font:600 14px ${BRAND.font};letter-spacing:4px;color:${BRAND.paper}">MANNORR</td>
<td align="right" style="font:12px ${BRAND.mono};color:${BRAND.red}">// ${esc(kicker)}${ref ? " · " + esc(ref) : ""}</td>
</tr></table></td></tr>
<tr><td bgcolor="${BRAND.red}" style="background:${BRAND.red};height:3px;line-height:3px;font-size:0">&nbsp;</td></tr>`;
}

function button(href, label, dark) {
  const bg = dark ? BRAND.ink : BRAND.red;
  return `<td style="padding:0 8px 8px 0"><a href="${href}" style="display:inline-block;background:${bg};color:#ffffff;font:600 14px ${BRAND.font};text-decoration:none;padding:13px 22px;border-radius:999px">${label}</a></td>`;
}

function detailRows(form, d, skip) {
  return form.columns
    .filter(c => !skip.includes(c[1]) && d[c[1]])
    .map(c => `<tr>
<td valign="top" style="padding:12px 16px 12px 0;border-top:1px solid ${BRAND.line};font:12px ${BRAND.mono};color:${BRAND.muted};white-space:nowrap;width:120px">${esc(c[0])}</td>
<td valign="top" style="padding:12px 0;border-top:1px solid ${BRAND.line};font:15px/1.5 ${BRAND.font};color:${BRAND.ink}">${esc(d[c[1]])}</td></tr>`)
    .join("");
}

function notifyOwner(form, d, waUrl) {
  const key = formKeyOf(form), c = copyFor(key, d) || { kicker: form.label, alert: form.label };
  const when = Utilities.formatDate(d.received, "Africa/Lagos", "EEE d MMM yyyy, h:mm a");
  let sheetUrl = "";
  try { sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl() + "#gid=" + sheetFor(form).getSheetId(); } catch (e) {}
  const msg = d.message ? `<tr><td style="padding:8px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="border-left:3px solid ${BRAND.red};padding:4px 0 4px 16px;font:16px/1.6 ${BRAND.font};color:${BRAND.ink}">${esc(d.message)}</td></tr></table></td></tr>` : "";
  const inner = header(c.kicker, d.ref) + `
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:32px 32px 8px">
<div style="font:12px ${BRAND.mono};color:${BRAND.muted}">${esc(c.alert)} · ${esc(when)}</div>
<div style="font:600 34px/1.05 ${BRAND.font};letter-spacing:-1px;color:${BRAND.ink};margin-top:10px">${esc(d.name || d.email)}</div>
${d.org || d.company ? `<div style="font:16px ${BRAND.font};color:${BRAND.muted};margin-top:6px">${esc(d.org || d.company)}</div>` : ""}
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:20px 32px 8px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
${waUrl ? button(waUrl, "WhatsApp", true) : ""}${d.email ? button("mailto:" + d.email + "?subject=" + encodeURIComponent("Re: " + d.ref), "Reply by email", false) : ""}
</tr></table></td></tr>
${msg ? msg.replace('<tr><td style="padding:8px 32px 0">', `<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:16px 32px 0">`) : ""}
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:20px 32px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${detailRows(form, d, ["ref", "received", "status", "wa", "notes", "name", "message", "page"])}
</table></td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:16px 32px 32px;font:13px/1.6 ${BRAND.font};color:${BRAND.muted}">
${sheetUrl ? `<a href="${sheetUrl}" style="color:${BRAND.ink};font-weight:600">Open the ${esc(form.sheet)} tab</a> and move ${esc(d.ref)} along once you've been in touch.` : `Update ${esc(d.ref)} in the ${esc(form.sheet)} tab once you've been in touch.`}
</td></tr>`;
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    subject: `${c.alert} · ${d.name || d.email} · ${d.ref}`,
    htmlBody: shell(`${d.name || d.email}: ${d.message || c.alert}`, inner),
    body: `${c.alert} ${d.ref}\n${d.name}\n${d.email}\n${waUrl ? "WhatsApp: " + waUrl + "\n" : ""}\n${d.message || ""}`,
    replyTo: d.email || CONFIG.NOTIFY_EMAIL,
    name: "mannorr.com"
  });
}

function confirmPerson(form, d) {
  const key = formKeyOf(form), split = key === "learn" && twoPart(d), c = split ? COPY_TWO_PART : copyFor(key, d);
  if (!c) return;
  const steps = c.steps.map((s, i) => `<tr>
<td valign="top" style="padding:12px 14px 12px 0;border-top:1px solid ${BRAND.line};font:12px ${BRAND.mono};color:${BRAND.red};width:28px">0${i + 1}</td>
<td valign="top" style="padding:12px 0;border-top:1px solid ${BRAND.line};font:15px ${BRAND.font};color:${BRAND.ink}">${esc(s)}</td></tr>`).join("");
  const inner = header(c.kicker, d.ref) + `
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:40px 32px 8px">
<div style="font:600 36px/1.05 ${BRAND.font};letter-spacing:-1.2px;color:${BRAND.ink}">Thank you${d.name ? ", " + esc(firstName(d.name)) : ""}.</div>
<div style="font:600 36px/1.05 ${BRAND.font};letter-spacing:-1.2px;color:${BRAND.red}">${esc(c.title)}</div>
<p style="font:16px/1.65 ${BRAND.font};color:#3d3a36;margin:20px 0 0">${esc(c.intro)}</p>
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 4px">
<div style="font:12px ${BRAND.mono};color:${BRAND.red};padding-bottom:10px">// What happens next</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}</table>
</td></tr>
${key === "learn" ? paymentBox(split) : ""}
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 4px">
<div style="font:12px ${BRAND.mono};color:${BRAND.red};padding-bottom:10px">// What you sent</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${detailRows(form, d, ["ref", "received", "status", "wa", "notes", "page", "phone", "source"])}
</table></td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BRAND.grey}" style="background:${BRAND.grey};border-radius:14px"><tr>
<td style="padding:18px 20px;font:13px/1.6 ${BRAND.font};color:${BRAND.muted}">Your reference is <strong style="color:${BRAND.ink};font-family:${BRAND.mono}">${esc(d.ref)}</strong>. Reply to this email any time and it comes straight to me.</td>
</tr></table>
<p style="font:15px/1.6 ${BRAND.font};color:${BRAND.ink};margin:28px 0 0">MANNORR<br><span style="color:${BRAND.muted}">Designer · Preacher · Songwriter</span></p>
</td></tr>`;
  MailApp.sendEmail({
    to: d.email,
    subject: `${c.title.replace(/\.$/, "")} · ${d.ref}`,
    htmlBody: shell(`${c.title} Reference ${d.ref}.`, inner),
    body: `Thank you${d.name ? ", " + firstName(d.name) : ""}. ${c.title}\n\n${c.intro}\n\nWhat happens next:\n${c.steps.map((s, i) => (i + 1) + ". " + s).join("\n")}\n\n${key === "learn" ? paymentText(split) + "\n\n" : ""}Reference: ${d.ref}\n\nMANNORR\nmannorr.com`,
    attachments: split ? [agreementPdf(d)] : [],
    replyTo: CONFIG.NOTIFY_EMAIL,
    name: CONFIG.OWNER_NAME
  });
}

/* True once CLASS.slots students in the Students tab have Status Part 1 paid, Paid, In progress or Completed. */
function classFull() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FORMS.learn.sheet);
  if (!sh || sh.getLastRow() < 2) return false;
  const col = FORMS.learn.columns.findIndex(c => c[1] === "status") + 1;
  const paid = sh.getRange(2, col, sh.getLastRow() - 1, 1).getValues()
    .filter(r => ["Part 1 paid", "Paid", "In progress", "Completed"].indexOf(String(r[0])) > -1).length;
  return paid >= CLASS.slots;
}

/* Payment details for the Design Master Class email. */
function paymentBox(split) {
  const a = classAccount();
  const row = (k, v) => `<tr><td valign="top" style="padding:10px 16px 10px 0;border-top:1px solid ${BRAND.line};font:12px ${BRAND.mono};color:${BRAND.muted};white-space:nowrap;width:120px">${esc(k)}</td>
<td valign="top" style="padding:10px 0;border-top:1px solid ${BRAND.line};font:600 16px/1.4 ${BRAND.font};color:${BRAND.ink}">${esc(v)}</td></tr>`;
  const body = a
    ? row("Bank", CLASS.bank) + row("Account name", a.name) + row("Account number", a.number) +
      (split ? row("Part 1", CLASS.part + " by " + CLASS.part1Due) + row("Part 2", CLASS.part + " by " + CLASS.part2Due) : row("Amount", CLASS.fee)) +
      row("Narration", CLASS.narration)
    : `<tr><td style="padding:12px 0;border-top:1px solid ${BRAND.line};font:15px/1.6 ${BRAND.font};color:${BRAND.ink}">I'll send you the account details on WhatsApp shortly. The fee is ${esc(CLASS.fee)}.</td></tr>`;
  return `<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 4px">
<div style="font:12px ${BRAND.mono};color:${BRAND.red};padding-bottom:10px">// Payment details</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${body}</table></td></tr>`;
}
function paymentText(split) {
  const a = classAccount();
  const amount = split ? `Part 1: ${CLASS.part} by ${CLASS.part1Due}\nPart 2: ${CLASS.part} by ${CLASS.part2Due}` : `Amount: ${CLASS.fee}`;
  return a ? `Payment details\nBank: ${CLASS.bank}\nAccount name: ${a.name}\nAccount number: ${a.number}\n${amount}\nNarration: ${CLASS.narration}`
           : `Payment details: I'll send you the account details on WhatsApp shortly. The fee is ${CLASS.fee}.`;
}

/* ---------- Design Master Class: paying in two parts ---------- */
function twoPart(d) { return /two/i.test(String((d && d.plan) || "")); }

const COPY_TWO_PART = {
  kicker: "Design Master Class",
  title: "You're registered.",
  intro: "Thank you for registering for the Design Master Class: Saturdays at 6 pm WAT, from 6 February to 29 May 2027. You chose to pay in two parts of ₦50,000. Your payment agreement is attached to this email. The class has 20 places, confirmed in the order payments come in.",
  steps: ["Sign the attached payment agreement (print and sign, or sign it on your phone) and reply to this email with the signed copy",
          "Pay the first ₦50,000 by Friday 5 February 2027, before the first class, and reply with your proof of payment",
          "Pay the second ₦50,000 by Sunday 28 February 2027. If it isn't received by then, your place is released"],
  alert: "New class registration (two parts)"
};

// The payment agreement, made as a PDF for each student who chooses two parts.
function agreementPdf(d) {
  const a = classAccount() || { name: "(sent on WhatsApp)", number: "" };
  const today = Utilities.formatDate(new Date(), "Africa/Lagos", "d MMMM yyyy");
  const li = t => `<li style="margin:0 0 9px">${t}</li>`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  @page{size:A4;margin:22mm 20mm}
  body{font-family:Helvetica,Arial,sans-serif;color:#111;font-size:11.5pt;line-height:1.55}
  h1{font-size:22pt;letter-spacing:-.5px;margin:0 0 4px}
  .k{font:9pt monospace;color:#e4291c;letter-spacing:1px;text-transform:uppercase}
  table{border-collapse:collapse;width:100%;margin:10px 0 18px}
  td{border-top:1px solid #ddd;padding:7px 10px 7px 0;vertical-align:top}
  td:first-child{color:#666;width:34%}
  h2{font-size:12pt;margin:20px 0 8px}
  ol{padding-left:18px;margin:0}
  .sig td{border:0;padding:26px 20px 0 0}
  .line{border-top:1px solid #111;padding-top:6px;color:#666;font-size:9.5pt}
  </style></head><body>
  <div class="k">MANNORR · Design Master Class</div>
  <h1>Payment agreement</h1>
  <div style="color:#666">Reference ${esc(d.ref)} · ${today}</div>
  <table>
    <tr><td>Student</td><td>${esc(d.name)}</td></tr>
    <tr><td>Email</td><td>${esc(d.email)}</td></tr>
    <tr><td>Phone</td><td>${esc(d.phone)}</td></tr>
    <tr><td>Class</td><td>Design Master Class · ${esc(CLASS.dates)}</td></tr>
    <tr><td>Total fee</td><td>${esc(CLASS.fee)}, paid in two parts of ${esc(CLASS.part)}</td></tr>
    <tr><td>Part 1</td><td>${esc(CLASS.part)}, due by ${esc(CLASS.part1Due)}, before the first class on ${esc(CLASS.firstClass)}</td></tr>
    <tr><td>Part 2</td><td>${esc(CLASS.part)}, due by ${esc(CLASS.part2Due)}</td></tr>
    <tr><td>Pay to</td><td>${esc(CLASS.bank)} · ${esc(a.name)} · ${esc(a.number)}<br>Narration: DESIGN CLASS + your full name</td></tr>
  </table>
  <h2>Terms</h2>
  <ol>
    ${li("My place in the class is held only once Part 1 is received. Places are limited to " + CLASS.slots + " and are confirmed in the order payments come in.")}
    ${li("I will pay Part 2 by " + esc(CLASS.part2Due) + ". If Part 2 is not received by that date, my place is released without further notice, and I lose access to the live classes, the recordings and the WhatsApp community.")}
    ${li("Payments are not refundable once the class has started, including Part 1 if my place is released for late payment.")}
    ${li("It is my responsibility to pay on time. MANNORR sends automatic email reminders before Part 2 is due, and is not required to follow up in any other way.")}
    ${li("I will send proof of each payment by replying to the registration email.")}
    ${li("The class recordings and materials are for my personal use only. I will not share or sell them.")}
  </ol>
  <h2>Signatures</h2>
  <p style="margin:0">By signing, I agree to pay the fee as set out above and to these terms.</p>
  <table class="sig"><tr>
    <td style="width:50%"><div style="height:34px"></div><div class="line">Student signature</div></td>
    <td><div style="height:34px"></div><div class="line">Date</div></td></tr>
    <tr><td><div style="height:20px">${esc(d.name)}</div><div class="line">Student name</div></td>
    <td><div style="height:20px">MANNORR</div><div class="line">For MANNORR</div></td></tr>
  </table>
  <p style="color:#666;font-size:9.5pt;margin-top:26px">Sign this agreement and send it back by replying to your registration email. A typed reply that says "I agree to the payment agreement for ${esc(d.ref)}" with your full name is also accepted as your signature.</p>
  </body></html>`;
  return Utilities.newBlob(html, "text/html", "agreement.html").getAs("application/pdf")
    .setName("MANNORR Design Class - Payment agreement - " + String(d.name).replace(/[^\w .-]+/g, "").trim() + ".pdf");
}

// Runs every morning (setup creates the trigger). Sends each two-part student who has paid Part 1
// one reminder a week before Part 2 is due, and a last one the day before. No one has to chase anyone.
const CLASS_REMINDER_DATES = ["2027-02-21", "2027-02-27"];
function classReminders() {
  const today = Utilities.formatDate(new Date(), "Africa/Lagos", "yyyy-MM-dd");
  if (CLASS_REMINDER_DATES.indexOf(today) < 0) return;
  const f = FORMS.learn, sh = sheetFor(f), last = sh.getLastRow();
  if (last < 2) return;
  const rows = sh.getRange(2, 1, last - 1, f.columns.length).getValues();
  const props = PropertiesService.getScriptProperties();
  rows.forEach(r => {
    const o = {}; f.columns.forEach((c, j) => { o[c[1]] = r[j]; });
    if (!twoPart(o) || String(o.status) !== "Part 1 paid" || !o.email) return;
    const k = "remind_" + o.ref + "_" + today;
    if (props.getProperty(k)) return;
    const final = today === CLASS_REMINDER_DATES[CLASS_REMINDER_DATES.length - 1];
    const a = classAccount();
    MailApp.sendEmail({
      to: String(o.email),
      subject: (final ? "Last reminder: " : "Reminder: ") + "second payment for the Design Master Class · " + o.ref,
      body: `Hello ${firstName(o.name)},\n\nThis is ${final ? "a last" : "a"} reminder that the second payment of ${CLASS.part} for the Design Master Class is due by ${CLASS.part2Due}.\n\n` +
            (a ? `Bank: ${CLASS.bank}\nAccount name: ${a.name}\nAccount number: ${a.number}\nNarration: ${CLASS.narration}\n\n` : "") +
            `Reply to this email with your proof of payment. As agreed, if the payment isn't received by ${CLASS.part2Due}, your place is released.\n\nReference: ${o.ref}\n\nMANNORR\nmannorr.com`,
      replyTo: CONFIG.NOTIFY_EMAIL,
      name: CONFIG.OWNER_NAME
    });
    props.setProperty(k, "1");
  });
}

/* ---------- helpers ---------- */
function sheetFor(form) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(form.sheet);
  if (!sh) throw new Error("Run setup() first.");
  return sh;
}

function nextRef(form) {
  const props = PropertiesService.getScriptProperties();
  const key = "lastRef_" + form.prefix;
  let n = Number(props.getProperty(key) || 0);
  if (!n) n = Math.max(0, sheetFor(form).getLastRow() - 1);
  n += 1;
  props.setProperty(key, String(n));
  return form.prefix + String(n).padStart(4, "0");
}

// Trim, cap length, and stop spreadsheet formula injection.
function clean(v, max) {
  if (v === undefined || v === null) return "";
  let s = String(v).replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function intlPhone(raw) {
  let d = String(raw).replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0") && d.length === 11) d = CONFIG.DEFAULT_COUNTRY_CODE + d.slice(1);
  if (d.length === 10 && !d.startsWith(CONFIG.DEFAULT_COUNTRY_CODE)) d = CONFIG.DEFAULT_COUNTRY_CODE + d;
  return d;
}

function firstName(n) { return String(n || "").split(" ")[0] || "there"; }

function esc(s) {
  return String(s).replace(/^'/, "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}


/* ---------- optional: send yourself a test from the editor ---------- */
function testStudent() {
  const res = doPost({ parameter: {
    form: "learn", name: "Test Student", email: "test@example.com", phone: "08030000000", city: "Lagos",
    level: "Complete beginner", laptop: "Windows laptop", heard: "Instagram", cohort: "Design Master Class · Feb to May 2027",
    message: "This is a test from the script editor.", page: "editor"
  }});
  console.log(res.getContent());
}

// Sends you the two-part registration email with the agreement PDF attached.
function testStudentTwoPart() {
  const res = doPost({ parameter: {
    form: "learn", name: "Test Student", email: CONFIG.NOTIFY_EMAIL, phone: "08030000001", city: "Lagos",
    level: "Complete beginner", laptop: "Windows laptop", heard: "Instagram", cohort: "Design Master Class · Feb to May 2027",
    plan: "In two parts: ₦50,000 now, ₦50,000 by 28 February", message: "This is a test from the script editor.", page: "editor"
  }});
  console.log(res.getContent());
}

/* =====================================================================
   BOOK SALES: Our Space (digital reader + paperback, paid through Flutterwave payment links)
   Script properties needed (Project Settings → Script properties):
     FLW_SECRET_KEY   your Flutterwave secret key (never put it in the website)
     BOOK_FILE_ID     the Google Drive file ID of the book PDF (keep the file private)
   ===================================================================== */

const BOOK = {
  title: "Our Space",
  subtitle: "Building a Godly Long Distance Relationship",
  currency: "NGN",
  prices: { digital: 7000, paperback: 13000 },   // paperback price includes delivery anywhere in Nigeria
  links: {                                         // Flutterwave payment links (set each link's Redirect URL to https://mannorr.com/thank-you)
    digital: "https://flutterwave.com/pay/qlnbvtyva9gp",
    paperback: "https://flutterwave.com/pay/wmu0epx7tldq"
  },
  readerUrl: "https://mannorr.com/read",
  sheet: "Orders", prefix: "OR-",
  statuses: ["Pending", "Check payment", "Paid", "Shipped", "Delivered", "Failed", "Refunded"],
  columns: [["Reference","ref"],["Created","created"],["Status","status"],["Format","format"],["Name","name"],["Email","email"],
            ["Phone","phone"],["WhatsApp","wa"],["State","state"],["City","city"],["Address","address"],["Book (₦)","price"],
            ["Delivery (₦)","fee"],["Total (₦)","total"],["Payment ref","tx_ref"],["Flutterwave ID","flw_id"],["Paid at","paid"],
            ["Reader code","code"],["Opens","opens"],["Notes","notes"],["Source","source"]]
};
const PAID = ["Paid", "Shipped", "Delivered"];
const NG_STATES = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti",
  "Enugu","FCT Abuja","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo",
  "Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"];

function setupOrders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(BOOK.sheet);
  if (!sh) sh = ss.insertSheet(BOOK.sheet);
  const headers = BOOK.columns.map(c => c[0]);
  sh.getRange(1, 1, 1, headers.length).setValues([headers])
    .setFontWeight("bold").setFontColor("#F2F0EC").setBackground("#111111");
  sh.setFrozenRows(1);
  const sc = headers.indexOf("Status") + 1;
  const rng = sh.getRange(2, sc, sh.getMaxRows() - 1, 1);
  rng.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(BOOK.statuses, true).setAllowInvalid(false).build());
  const colours = { Pending: "#E4E4E4", "Check payment": "#FCEBC4", Paid: "#FAD4CF", Shipped: "#E9DDF4", Delivered: "#D3EBD9", Failed: "#E4E4E4", Refunded: "#E4E4E4" };
  sh.setConditionalFormatRules(Object.keys(colours).map(k =>
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(k).setBackground(colours[k]).setRanges([rng]).build()));
  sh.getRange(2, headers.indexOf("Created") + 1, sh.getMaxRows() - 1, 1).setNumberFormat("dd mmm yyyy, hh:mm");
  sh.getRange(2, headers.indexOf("Paid at") + 1, sh.getMaxRows() - 1, 1).setNumberFormat("dd mmm yyyy, hh:mm");
  // Lets you confirm a payment by hand: set Status to Paid and the buyer gets their book.
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "onOrderEdit"))
    ScriptApp.newTrigger("onOrderEdit").forSpreadsheet(ss).onEdit().create();
}

function ordersSheet() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BOOK.sheet);
  if (!sh) throw new Error("Run setup() first.");
  return sh;
}
function col(name) { return BOOK.columns.findIndex(c => c[1] === name) + 1; }
function rowObj(data, row) { const o = { _row: row }; BOOK.columns.forEach((c, j) => { o[c[1]] = data[j]; }); return o; }
function allOrders() {
  const sh = ordersSheet(), last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, BOOK.columns.length).getValues().map((r, i) => rowObj(r, i + 2));
}

function findOrder(field, value) {
  if (!value) return null;
  const list = allOrders();
  for (let i = list.length - 1; i >= 0; i--) if (String(list[i][field]) === String(value)) return list[i];
  return null;
}
function setCells(row, obj) {
  const sh = ordersSheet();
  Object.keys(obj).forEach(k => { const c = col(k); if (c) sh.getRange(row, c).setValue(obj[k]); });
}

function priceFor(format) {
  return format === "digital" ? { price: BOOK.prices.digital, fee: 0 } : { price: BOOK.prices.paperback, fee: 0 };
}

// Saves the order, then the site sends the buyer to the Flutterwave payment link.
function startOrder(p) {
  const format = p.format === "paperback" ? "paperback" : "digital";
  const d = {
    format: format, name: clean(p.name, 120), email: clean(p.email, 200).toLowerCase(), phone: "",
    state: clean(p.state, 40), city: clean(p.city, 80), address: clean(p.address, 400),
    source: clean(p.source, 300)
  };
  if (!d.name || !d.email) return { ok: false, error: "Please add your name and email." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return { ok: false, error: "Please check your email address." };
  let phone = "";
  if (p.phone) { phone = intlPhone(p.phone); if (phone.length >= 10) d.phone = "'+" + phone; }
  if (format === "paperback") {
    if (NG_STATES.indexOf(d.state) < 0) return { ok: false, error: "Please choose your state." };
    if (!d.city || !d.address || !phone) return { ok: false, error: "Please add your phone number, city and delivery address." };
  }
  const pr = priceFor(format);
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties();
    const n = Number(props.getProperty("lastRef_" + BOOK.prefix) || Math.max(0, ordersSheet().getLastRow() - 1)) + 1;
    props.setProperty("lastRef_" + BOOK.prefix, String(n));
    d.ref = BOOK.prefix + String(n).padStart(4, "0");
    d.tx_ref = ""; d.created = new Date(); d.status = "Pending";
    d.price = pr.price; d.fee = pr.fee; d.total = pr.price + pr.fee;
    d.wa = phone ? `=HYPERLINK("https://wa.me/${phone}","WhatsApp")` : "";
    d.flw_id = ""; d.paid = ""; d.code = ""; d.opens = 0; d.notes = "";
    ordersSheet().appendRow(BOOK.columns.map(c => d[c[1]] === undefined ? "" : d[c[1]]));
  } finally { lock.releaseLock(); }
  return { ok: true, ref: d.ref, amount: d.total, pay_url: BOOK.links[format] };
}

// Asks Flutterwave about one transaction. Returns its details only if it really succeeded in naira.
// Works with either kind of Flutterwave key (Project Settings → Script properties):
//   v4 keys (Live API keys page):  FLW_CLIENT_ID  and  FLW_CLIENT_SECRET
//   older v3 key:                  FLW_SECRET_KEY  (starts with FLWSECK-)
function verifyTransaction(id) {
  if (!id) return null;
  const props = PropertiesService.getScriptProperties();
  const v3 = props.getProperty("FLW_SECRET_KEY");
  if (v3) return v3Verify(id, v3);
  const token = flwToken();
  if (!token) return null;
  return v3Verify(id, token) || v4Verify(id, token);
}

// v4 keys are swapped for a short-lived access token, kept for a few minutes.
function flwToken() {
  const props = PropertiesService.getScriptProperties();
  const cid = props.getProperty("FLW_CLIENT_ID"), sec = props.getProperty("FLW_CLIENT_SECRET");
  if (!cid || !sec) return null;
  const cache = CacheService.getScriptCache(), hit = cache.get("flw_token");
  if (hit) return hit;
  const res = UrlFetchApp.fetch("https://idp.flutterwave.com/realms/flutterwave/protocol/openid-connect/token", {
    method: "post", muteHttpExceptions: true,
    payload: { client_id: cid.trim(), client_secret: sec.trim(), grant_type: "client_credentials" }
  });
  const j = JSON.parse(res.getContentText() || "{}");
  if (!j.access_token) { console.log("Flutterwave token failed: " + res.getResponseCode() + " " + res.getContentText().slice(0, 200)); return null; }
  cache.put("flw_token", j.access_token, Math.max(60, Math.min(21600, Number(j.expires_in || 600) - 60)));
  return j.access_token;
}

function v3Verify(id, bearer) {
  const res = UrlFetchApp.fetch("https://api.flutterwave.com/v3/transactions/" + encodeURIComponent(id) + "/verify",
    { headers: { Authorization: "Bearer " + bearer }, muteHttpExceptions: true });
  let j = {}; try { j = JSON.parse(res.getContentText() || "{}"); } catch (e) {}
  console.log("v3 verify " + id + ": " + res.getResponseCode() + " " + (j.message || ""));
  const t = j && j.data;
  if (j.status !== "success" || !t || t.status !== "successful" || t.currency !== BOOK.currency) return null;
  return t;
}

function v4Verify(id, token) {
  const bases = ["https://f4bexperience.flutterwave.com", "https://api.flutterwave.cloud/f4bexperience"];
  for (let i = 0; i < bases.length; i++) {
    let res; try { res = UrlFetchApp.fetch(bases[i] + "/charges/" + encodeURIComponent(id), { headers: { Authorization: "Bearer " + token }, muteHttpExceptions: true }); } catch (e) { continue; }
    let j = {}; try { j = JSON.parse(res.getContentText() || "{}"); } catch (e) {}
    console.log("v4 verify " + id + " @ " + bases[i] + ": " + res.getResponseCode() + " " + (j.message || ""));
    const d = j && j.data;
    if (!d) continue;
    const amount = typeof d.amount === "object" && d.amount ? d.amount.value : d.amount;
    if (String(d.status).toLowerCase() !== "succeeded" || d.currency !== BOOK.currency) return null;
    const c = typeof d.customer === "object" && d.customer ? d.customer : {};
    return { id: d.id, tx_ref: d.reference || "", amount: Number(amount), currency: d.currency, customer: { email: c.email || "", name: c.name || "", phone_number: c.phone || "" } };
  }
  return null;
}

// Run this from the editor to check your keys: put a real Flutterwave transaction ID below, choose testPayment, click Run, then open the log.
function testPayment() {
  const TRANSACTION_ID = "PASTE_A_TRANSACTION_ID_HERE";
  const t = verifyTransaction(TRANSACTION_ID);
  console.log(t ? "✅ Keys work. Confirmed " + naira(t.amount) + " from " + ((t.customer && t.customer.email) || "the customer") + "."
                : "❌ Not confirmed. Check the keys in Script properties and the transaction ID, and see the lines above.");
}

// Marks an order paid, gives digital buyers their reading code, and sends the emails.
function markPaid(o, t) {
  const code = o.format === "digital" ? (o.code || Utilities.getUuid().replace(/-/g, "")) : "";
  const upd = { status: "Paid", paid: new Date(), code: code };
  if (t) { upd.flw_id = t.id; upd.tx_ref = t.tx_ref || ""; }
  setCells(o._row, upd);
  Object.assign(o, upd);
  try { orderEmails(o); } catch (err) { console.error("order email", err); }
  return { ok: true, ref: o.ref, format: o.format, code: code };
}

// Called by the thank-you page after Flutterwave sends the buyer back, and by the webhook. Safe to call twice.
//   ref:  our order reference (OR-0001), when the buyer comes back in the same browser
//   id:   Flutterwave transaction_id
function confirmOrder(ref, id, status) {
  if (status && status !== "successful" && status !== "completed") return { ok: false, cancelled: true, error: "The payment wasn't completed." };
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const used = id ? findOrder("flw_id", id) : null;
    if (used) return PAID.indexOf(used.status) > -1 ? { ok: true, ref: used.ref, format: used.format, code: used.code } : { ok: false, pending: true, ref: used.ref };
    let o = ref ? findOrder("ref", ref) : null;
    if (o && PAID.indexOf(o.status) > -1) return { ok: true, ref: o.ref, format: o.format, code: o.code };

    const t = verifyTransaction(id);
    if (t) {
      const email = String((t.customer && t.customer.email) || "").toLowerCase(), amount = Number(t.amount);
      if (!o) {   // buyer came back on another device, or this is the webhook: match by email and amount
        const open = allOrders().filter(x => (x.status === "Pending" || x.status === "Check payment") && x.email === email && Number(x.total) === amount);
        o = open.length ? open[open.length - 1] : null;
      }
      if (!o) {   // paid, but we have no order on file (e.g. paid straight from the link): tell the owner
        notifyUnmatched(t);
        return { ok: false, pending: true, error: "We received your payment and will email you shortly." };
      }
      if (amount < Number(o.total)) return { ok: false, pending: true, ref: o.ref, error: "The amount paid doesn't match this order." };
      return markPaid(o, t);
    }

    // No secret key set (or Flutterwave didn't confirm yet): flag it for a manual check.
    if (o && id && o.status === "Pending") {
      setCells(o._row, { status: "Check payment", flw_id: id, notes: "Returned from Flutterwave " + new Date().toLocaleString() });
      Object.assign(o, { status: "Check payment", flw_id: id });
      try { checkPaymentEmail(o); } catch (err) { console.error("check email", err); }
    }
    return { ok: false, pending: true, ref: o ? o.ref : "" };
  } finally { lock.releaseLock(); }
}

// Installable trigger (created by setup): when you set an order's Status to Paid by hand, the buyer gets their book.
function onOrderEdit(e) {
  const r = e && e.range;
  if (!r || r.getSheet().getName() !== BOOK.sheet || r.getColumn() !== col("status") || r.getRow() < 2 || r.getNumRows() > 1) return;
  if (String(e.value) !== "Paid") return;
  const row = r.getRow(), o = rowObj(ordersSheet().getRange(row, 1, 1, BOOK.columns.length).getValues()[0], row);
  if (o.paid) return;   // already handled
  markPaid(o, null);
}

function checkPaymentEmail(o) {
  const url = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const inner = header("Check a payment", o.ref) + `
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:32px">
<div style="font:600 30px/1.1 ${BRAND.font};letter-spacing:-1px;color:${BRAND.ink}">${esc(o.name)} says they paid ${esc(naira(o.total))}.</div>
<p style="font:15px/1.6 ${BRAND.font};color:#3d3a36;margin:16px 0 0">Find Flutterwave transaction <strong>${esc(String(o.flw_id))}</strong> in your Flutterwave dashboard. If it's there, set the Status of ${esc(o.ref)} to <strong>Paid</strong> in the Orders tab and the buyer gets ${o.format === "digital" ? "their reading link" : "their confirmation"} straight away.</p>
<p style="font:13px/1.6 ${BRAND.font};color:${BRAND.muted};margin:14px 0 0">Add your Flutterwave keys in Apps Script (Script properties) and this check happens automatically.</p>
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:0 32px 32px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${button(url, "Open the Orders tab", true)}</tr></table></td></tr>`;
  MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, subject: `Check payment · ${o.name} · ${naira(o.total)} · ${o.ref}`,
    htmlBody: shell("Confirm a book payment", inner), body: `${o.ref}: ${o.name} (${o.email}) returned from Flutterwave, transaction ${o.flw_id}. Set Status to Paid once you've seen it.`, name: "mannorr.com" });
}

function notifyUnmatched(t) {
  const c = t.customer || {};
  MailApp.sendEmail({ to: CONFIG.NOTIFY_EMAIL, subject: `Book payment with no order · ${naira(t.amount)} · ${c.email || ""}`,
    body: `A payment came in through a book payment link but didn't match an order on the site.\n\nName: ${c.name || ""}\nEmail: ${c.email || ""}\nPhone: ${c.phone_number || ""}\nAmount: ${naira(t.amount)}\nFlutterwave ID: ${t.id}\n\nAdd a row in the Orders tab for them (Format, Name, Email, Total) and set Status to Paid to send the book.`,
    name: "mannorr.com" });
}

// The reader asks for the book with a code. Returns the PDF only for paid digital orders.
function readBook(code, mode) {
  code = String(code || "").replace(/[^a-f0-9]/gi, "");
  if (code.length < 20) return { ok: false, error: "This reading link isn't valid." };
  const o = findOrder("code", code);
  if (!o || PAID.indexOf(o.status) < 0) return { ok: false, error: "This reading link isn't valid." };
  // The swipe reader: hand over the key that unlocks the book text on the site (set BOOK_TEXT_KEY in Script properties).
  const textKey = PropertiesService.getScriptProperties().getProperty("BOOK_TEXT_KEY");
  if (mode === "text" && textKey) {
    setCells(o._row, { opens: Number(o.opens || 0) + 1 });
    return { ok: true, name: firstName(o.name), email: o.email, key: textKey.trim() };
  }
  const raw = String(PropertiesService.getScriptProperties().getProperty("BOOK_FILE_ID") || ""), m = raw.match(/[-\w]{25,}/), id = m ? m[0] : "";
  if (!id) return { ok: false, error: "The book isn't available yet. Please try again later." };
  setCells(o._row, { opens: Number(o.opens || 0) + 1 });
  const blob = DriveApp.getFileById(id).getBlob();
  return { ok: true, name: firstName(o.name), email: o.email, data: Utilities.base64Encode(blob.getBytes()) };
}

// "Lost your link?" on the reader page. Always answers the same way so it can't be used to check emails.
function resendReading(email) {
  const answer = { ok: true, message: "If that email bought the digital edition, a fresh reading link is on its way." };
  if (!email) return answer;
  const cache = CacheService.getScriptCache(), k = "resend_" + Utilities.base64EncodeWebSafe(email);
  if (cache.get(k)) return answer;
  cache.put(k, "1", 600);
  const sh = ordersSheet(), last = sh.getLastRow();
  if (last < 2) return answer;
  const rows = sh.getRange(2, 1, last - 1, BOOK.columns.length).getValues();
  for (let i = rows.length - 1; i >= 0; i--) {
    const o = {}; BOOK.columns.forEach((c, j) => { o[c[1]] = rows[i][j]; });
    if (o.email === email && o.format === "digital" && o.code && ["Paid", "Shipped", "Delivered"].indexOf(o.status) > -1) {
      sendBookEmail(o, true);
      break;
    }
  }
  return answer;
}

function naira(n) { return "₦" + Number(n || 0).toLocaleString("en-NG"); }

function pairRows(pairs) {
  return pairs.filter(p => p[1]).map(p => `<tr>
<td valign="top" style="padding:12px 16px 12px 0;border-top:1px solid ${BRAND.line};font:12px ${BRAND.mono};color:${BRAND.muted};white-space:nowrap;width:120px">${esc(p[0])}</td>
<td valign="top" style="padding:12px 0;border-top:1px solid ${BRAND.line};font:15px/1.5 ${BRAND.font};color:${BRAND.ink}">${esc(p[1])}</td></tr>`).join("");
}

function orderEmails(o) {
  sendBookEmail(o, false);
  const isPaper = o.format === "paperback";
  const phone = String(o.phone || "").replace(/^'/, "").replace(/\D/g, "");
  const wa = phone ? `https://wa.me/${phone}?text=${encodeURIComponent("Hello " + firstName(o.name) + ", this is MANNORR. Thank you for ordering Our Space (" + o.ref + ").")}` : "";
  const inner = header(isPaper ? "Paperback order" : "E-book sale", o.ref) + `
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:32px 32px 8px">
<div style="font:12px ${BRAND.mono};color:${BRAND.muted}">Our Space · ${isPaper ? "Paperback to deliver" : "Digital edition"} · paid ${esc(naira(o.total))}</div>
<div style="font:600 34px/1.05 ${BRAND.font};letter-spacing:-1px;color:${BRAND.ink};margin-top:10px">${esc(o.name)}</div>
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:20px 32px 8px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
${wa ? button(wa, "WhatsApp", true) : ""}${button("mailto:" + o.email + "?subject=" + encodeURIComponent("Your Our Space order " + o.ref), "Email buyer", false)}
</tr></table></td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:20px 32px 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${pairRows([["Email", o.email], ["Phone", String(o.phone || "").replace(/^'/, "")], ["Deliver to", isPaper ? [o.address, o.city, o.state].filter(Boolean).join(", ") : ""],
  ["Book", naira(o.price)], ["Delivery", isPaper ? "Included" : ""], ["Total paid", naira(o.total)], ["Flutterwave ID", String(o.flw_id || "Confirmed by hand")]])}
</table>
<p style="font:13px/1.6 ${BRAND.font};color:${BRAND.muted};margin:20px 0 0">${isPaper ? "Ship it, then set the Status of " + esc(o.ref) + " to Shipped in the Orders tab." : "The buyer has been sent their reading link."}</p>
</td></tr>`;
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    subject: `${isPaper ? "Paperback order" : "E-book sale"} · ${o.name} · ${naira(o.total)} · ${o.ref}`,
    htmlBody: shell(`${o.name} bought Our Space (${isPaper ? "paperback" : "digital"})`, inner),
    body: `${o.ref} ${o.name} ${o.email} ${naira(o.total)} ${isPaper ? [o.address, o.city, o.state].join(", ") : "digital"}`,
    replyTo: o.email, name: "mannorr.com"
  });
}

function sendBookEmail(o, isResend) {
  const isPaper = o.format === "paperback";
  const link = BOOK.readerUrl + "?code=" + o.code;
  const steps = isPaper
    ? ["We pack your copy", "We send it to the address below", "You'll get a message when it's on its way"]
    : ["Tap Start reading below", "Read on any phone, tablet or computer", "Keep this email: your link opens the book any time"];
  const stepRows = steps.map((s, i) => `<tr>
<td valign="top" style="padding:12px 14px 12px 0;border-top:1px solid ${BRAND.line};font:12px ${BRAND.mono};color:${BRAND.red};width:28px">0${i + 1}</td>
<td valign="top" style="padding:12px 0;border-top:1px solid ${BRAND.line};font:15px ${BRAND.font};color:${BRAND.ink}">${esc(s)}</td></tr>`).join("");
  const inner = header("Our Space", o.ref) + `
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:40px 32px 8px">
<div style="font:600 36px/1.05 ${BRAND.font};letter-spacing:-1.2px;color:${BRAND.ink}">${isResend ? "Here's your book" : "Thank you, " + esc(firstName(o.name)) + "."}</div>
<div style="font:600 36px/1.05 ${BRAND.font};letter-spacing:-1.2px;color:${BRAND.red}">${isPaper ? "Your copy is on its way." : "Your book is ready to read."}</div>
<p style="font:16px/1.65 ${BRAND.font};color:#3d3a36;margin:20px 0 0">${isPaper
    ? "Thank you for ordering Our Space: Building a Godly Long Distance Relationship. I pray it strengthens your relationship and keeps Christ at the centre of it."
    : "Thank you for getting Our Space: Building a Godly Long Distance Relationship. I pray it strengthens your relationship and keeps Christ at the centre of it."}</p>
</td></tr>
${isPaper ? "" : `<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:24px 32px 0"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${button(link, "Start reading →", false)}</tr></table>
<p style="font:12px/1.6 ${BRAND.font};color:${BRAND.muted};margin:8px 0 0">This link is yours. Please don't share it.</p></td></tr>`}
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 4px">
<div style="font:12px ${BRAND.mono};color:${BRAND.red};padding-bottom:10px">// What happens next</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${stepRows}</table></td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 4px">
<div style="font:12px ${BRAND.mono};color:${BRAND.red};padding-bottom:10px">// Your order</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${pairRows([["Book", "Our Space · " + (isPaper ? "Paperback" : "Digital edition")], ["Deliver to", isPaper ? [o.address, o.city, o.state].filter(Boolean).join(", ") : ""],
  ["Book price", naira(o.price)], ["Delivery", isPaper ? "Included" : ""], ["Total paid", naira(o.total)]])}
</table></td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BRAND.grey}" style="background:${BRAND.grey};border-radius:14px"><tr>
<td style="padding:18px 20px;font:13px/1.6 ${BRAND.font};color:${BRAND.muted}">Your order reference is <strong style="color:${BRAND.ink};font-family:${BRAND.mono}">${esc(o.ref)}</strong>. Reply to this email any time and it comes straight to me.</td>
</tr></table>
<p style="font:15px/1.6 ${BRAND.font};color:${BRAND.ink};margin:28px 0 0">MANNORR<br><span style="color:${BRAND.muted}">Author, Our Space</span></p>
</td></tr>`;
  MailApp.sendEmail({
    to: o.email,
    subject: isPaper ? `Your Our Space order is confirmed · ${o.ref}` : `Your copy of Our Space · ${o.ref}`,
    htmlBody: shell(isPaper ? "Your paperback is on its way." : "Your book is ready to read.", inner),
    body: isPaper ? `Thank you, ${firstName(o.name)}. Your Our Space paperback order ${o.ref} is confirmed and will be delivered to ${[o.address, o.city, o.state].join(", ")}.`
                  : `Thank you, ${firstName(o.name)}. Start reading Our Space here: ${link}\n\nReference: ${o.ref}`,
    replyTo: CONFIG.NOTIFY_EMAIL, name: CONFIG.OWNER_NAME
  });
}


/* =====================================================================
   PROPOSALS: an automatic, tailored proposal PDF for every design enquiry
   1. The Work With Me form sends the one service the client chose (one proposal per service).
   2. The row is saved with Proposal = "Queued" and a private token.
   3. sendProposals() runs a few seconds later: it asks mannorr.com/api/pdf
      to print mannorr.com/proposal for that token, then emails the PDF to the
      client (copy to you) and sets Status to "Proposal sent".
   4. The client approves by replying to the email. Set Status to "Approved".
   Packages, prices and wording live in packages-data.js on the website.
   ===================================================================== */

const PROPOSALS = {
  services: ["strategy", "brand", "visual", "growth"],
  names: { strategy: "Brand strategy", brand: "Brand identity", visual: "Graphic & visual design", growth: "Business development" },
  pdfUrl: "https://mannorr.com/api/pdf",
  viewUrl: "https://mannorr.com/proposal",
  maxTries: 3
};

function designSheet() { return sheetFor(FORMS.design); }
function designCol(field) { return FORMS.design.columns.findIndex(c => c[1] === field) + 1; }
function designRows() {
  const sh = designSheet(), last = sh.getLastRow(), cols = FORMS.design.columns;
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, cols.length).getValues().map((r, i) => {
    const o = { _row: i + 2 }; cols.forEach((c, j) => { o[c[1]] = r[j]; }); return o;
  });
}
function setDesign(row, obj) {
  const sh = designSheet();
  Object.keys(obj).forEach(k => { const c = designCol(k); if (c) sh.getRange(row, c).setValue(obj[k]); });
}
function unq(v) { return String(v == null ? "" : v).replace(/^'/, ""); }

// Called by mannorr.com/proposal and /api/pdf with the private token. Returns only what the proposal shows.
function proposalData(t) {
  t = String(t || "");
  if (!/^[a-f0-9]{32}$/.test(t)) return { ok: false, error: "Not found." };
  const o = designRows().reverse().find(r => String(r.token) === t);
  if (!o) return { ok: false, error: "Not found." };
  return { ok: true, proposal: {
    ref: unq(o.ref), name: unq(o.name), company: unq(o.company), services: unq(o.services).split(",").filter(Boolean),
    country: unq(o.country), stage: unq(o.stage), budget: unq(o.budget), timeline: unq(o.timeline), message: unq(o.message),
    date: o.received instanceof Date ? o.received.toISOString() : new Date().toISOString()
  }};
}

// Runs sendProposals in a few seconds, outside the form request, so the visitor never waits on the PDF.
function queueProposals(delayMs) {
  const pending = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "sendProposals");
  if (!pending) ScriptApp.newTrigger("sendProposals").timeBased().after(delayMs || 5000).create();
}

function sendProposals() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === "sendProposals").forEach(t => ScriptApp.deleteTrigger(t));
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(5000)) { queueProposals(60000); return; }
  let retry = false;
  try {
    designRows().filter(r => /^(Queued|Retry \d+)$/.test(String(r.proposal))).forEach(o => {
      try {
        const pdf = fetchProposalPdf(o.token, o.company || o.name);
        proposalEmail(o, pdf);
        proposalCopy(o, pdf);
        setDesign(o._row, { proposal: "Sent " + Utilities.formatDate(new Date(), "Africa/Lagos", "d MMM yyyy, h:mm a"), status: "Proposal sent" });
      } catch (err) {
        console.error("proposal " + o.ref, err);
        const tries = Number((/Retry (\d+)/.exec(String(o.proposal)) || [0, 0])[1]) + 1;
        if (tries >= PROPOSALS.maxTries) { setDesign(o._row, { proposal: "Failed" }); proposalFailed(o, err); }
        else { setDesign(o._row, { proposal: "Retry " + tries }); retry = true; }
      }
    });
  } finally { lock.releaseLock(); }
  if (retry) queueProposals(120000);
}

function fetchProposalPdf(token, who) {
  const r = UrlFetchApp.fetch(PROPOSALS.pdfUrl + "?t=" + encodeURIComponent(token), { muteHttpExceptions: true, followRedirects: true });
  const type = String(r.getHeaders()["Content-Type"] || r.getHeaders()["content-type"] || "");
  if (r.getResponseCode() !== 200 || !/pdf/.test(type)) throw new Error("PDF " + r.getResponseCode() + ": " + r.getContentText().slice(0, 200));
  const name = "MANNORR Proposal - " + unq(who || "Client").replace(/[^\w &.-]+/g, "").trim() + ".pdf";
  return r.getBlob().setName(name).setContentType("application/pdf");
}

function serviceNames(o) { return unq(o.services).split(",").filter(Boolean).map(k => PROPOSALS.names[k] || k); }
function listText(a) { return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : (a[0] || ""); }

function proposalEmail(o, pdf) {
  const first = firstName(unq(o.name)), ref = unq(o.ref), brand = unq(o.company) || "your brand";
  const what = listText(serviceNames(o)).toLowerCase();
  const view = PROPOSALS.viewUrl + "?t=" + o.token;
  const approve = "mailto:" + CONFIG.NOTIFY_EMAIL + "?subject=" + encodeURIComponent("Approved: proposal " + ref) +
    "&body=" + encodeURIComponent("Hi MANNORR,\n\nI'd like to go ahead with this package: \n\nA good time for a short call: \n\nThanks,\n" + unq(o.name));
  const steps = ["Open the PDF attached to this email", "Choose a package and reply to approve it", "We go into the specifics on a short call, then I send the deposit invoice"]
    .map((s, i) => `<tr><td valign="top" style="padding:12px 14px 12px 0;border-top:1px solid ${BRAND.line};font:12px ${BRAND.mono};color:${BRAND.red};width:28px">0${i + 1}</td>
<td valign="top" style="padding:12px 0;border-top:1px solid ${BRAND.line};font:15px ${BRAND.font};color:${BRAND.ink}">${esc(s)}</td></tr>`).join("");
  const inner = header("Your proposal", ref) + `
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:40px 32px 8px">
<div style="font:600 36px/1.05 ${BRAND.font};letter-spacing:-1.2px;color:${BRAND.ink}">Hello ${esc(first)}.</div>
<div style="font:600 36px/1.05 ${BRAND.font};letter-spacing:-1.2px;color:${BRAND.red}">Your proposal is attached.</div>
<p style="font:16px/1.65 ${BRAND.font};color:#3d3a36;margin:20px 0 0">Thank you for telling me about ${esc(brand)}. I've put together a ${esc(what)} proposal for you, with three packages, the timeline and the terms. I've marked the package I'd recommend based on what you told me.</p>
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:24px 32px 4px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
${button(approve, "Approve by email", false)}${button(view, "View it online", true)}
</tr></table></td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:24px 32px 4px">
<div style="font:12px ${BRAND.mono};color:${BRAND.red};padding-bottom:10px">// What happens next</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}</table>
</td></tr>
<tr><td bgcolor="#ffffff" style="background:#ffffff;padding:28px 32px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BRAND.grey}" style="background:${BRAND.grey};border-radius:14px"><tr>
<td style="padding:18px 20px;font:13px/1.6 ${BRAND.font};color:${BRAND.muted}">To approve, just reply to this email with the package you choose. Questions first? Reply with them, and we can talk before you decide. Your reference is <strong style="color:${BRAND.ink};font-family:${BRAND.mono}">${esc(ref)}</strong>.</td>
</tr></table>
<p style="font:15px/1.6 ${BRAND.font};color:${BRAND.ink};margin:28px 0 0">MANNORR<br><span style="color:${BRAND.muted}">Brand strategy and design</span></p>
</td></tr>`;
  MailApp.sendEmail({
    to: unq(o.email),
    subject: `Your proposal from MANNORR · ${brand} · ${ref}`,
    htmlBody: shell(`Your ${what} proposal is attached. Reply to approve.`, inner),
    body: `Hello ${first}.\n\nYour ${what} proposal for ${brand} is attached, with three packages, the timeline and the terms.\n\nTo approve, reply to this email with the package you choose. Questions first? Reply with them.\n\nView it online: ${view}\n\nReference: ${ref}\n\nMANNORR\nmannorr.com`,
    attachments: [pdf],
    replyTo: CONFIG.NOTIFY_EMAIL,
    name: CONFIG.OWNER_NAME
  });
}

// Your copy, so you see exactly what the client received.
function proposalCopy(o, pdf) {
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    subject: `Proposal sent · ${unq(o.name)} · ${unq(o.company) || ""} · ${unq(o.ref)}`,
    body: `The proposal went to ${unq(o.email)} (${listText(serviceNames(o))}; ${unq(o.stage)}; ${unq(o.country)}; budget ${unq(o.budget)}).\n\nWhen they reply to approve, set ${unq(o.ref)} to "Approved" in the Design tab.\n\nOnline: ${PROPOSALS.viewUrl}?t=${o.token}`,
    attachments: [pdf],
    replyTo: unq(o.email),
    name: "mannorr.com"
  });
}

function proposalFailed(o, err) {
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    subject: `Proposal not sent · ${unq(o.name)} · ${unq(o.ref)}`,
    body: `The proposal for ${unq(o.name)} (${unq(o.email)}) could not be made after ${PROPOSALS.maxTries} tries.\n\nError: ${err}\n\nYou can open it here and save it as a PDF yourself: ${PROPOSALS.viewUrl}?t=${o.token}\nOr set the Proposal cell back to "Queued" and run sendProposals.`,
    name: "mannorr.com"
  });
}

// Send a proposal again (for example after changing prices): resendProposal("DE-0012")
function resendProposal(ref) {
  const o = designRows().find(r => unq(r.ref) === ref);
  if (!o) throw new Error("No enquiry " + ref);
  if (!o.token) setDesign(o._row, { token: Utilities.getUuid().replace(/-/g, "") });
  setDesign(o._row, { proposal: "Queued" });
  sendProposals();
}

// Test the whole flow from the editor: makes a test enquiry and emails the proposal to you.
function testProposal() {
  const res = doPost({ parameter: {
    form: "design", proposal: "1", name: "Test Client", email: CONFIG.NOTIFY_EMAIL, company: "Kiln Coffee Co.",
    services: "brand", project: "Brand identity", stage: "A rebrand of an existing brand", country: "Nigeria", budget: "Not sure yet",
    timeline: "In 1 to 2 months", message: "This is a test from the script editor.", page: "editor"
  }});
  console.log(res.getContent());
  sendProposals();
}
