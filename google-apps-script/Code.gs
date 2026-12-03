/**
 * UX/UI test natijalarini Google Sheets'ga yig'ish.
 *
 * Varaqlar:
 *   Urinishlar  — har bir topshirilgan test (bitta qator = bitta urinish)
 *   Monitoring  — har bir o'quvchi × mavzu: oxirgi natija, eng yaxshi natija, urinishlar soni
 *   Sinflar     — 8 va 9-sinflar bo'yicha har bir mavzuning umumiy ko'rsatkichlari
 *
 * O'rnatish: README.md → «Google Sheets» bo'limi.
 */

const SHEET_RAW = "Urinishlar";
const SHEET_MON = "Monitoring";
const SHEET_CLS = "Sinflar";

const TOPICS = {
  1: "UX va UI nima?",
  2: "UX/UI tamoyillari va dizayn jarayoni",
  3: "Foydalanuvchi tadqiqoti va persona",
  4: "Ssenariy, User Flow va CJM",
  5: "Wireframe va Balsamiq",
  6: "Axure RP va kulrang ierarxiya",
};
const TOPIC_IDS = Object.keys(TOPICS).map(Number);
const CLASSES = [8, 9];
const TOTAL = 50;
const PASS = 71; // shu foizdan yuqori — «o'zlashtirgan»

const RAW_HEAD = ["Sana", "Ism Familiya", "Sinf", "Mavzu №", "Mavzu", "To'g'ri", "Jami",
                  "Foiz", "Baho", "Urinish", "Daqiqa", "UID"];

// ---------------------------------------------------------------- qabul qilish

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const row = parseAttempt_((e && e.parameter) || {});
    if (!row) return json_({ ok: false, error: "Ma'lumot noto'g'ri" });

    const sh = rawSheet_();
    if (row.uid && sh.getLastRow() > 1) {
      const dup = sh.getRange(2, 12, sh.getLastRow() - 1, 1)
        .createTextFinder(row.uid).matchEntireCell(true).findNext();
      if (dup) return json_({ ok: true, duplicate: true });
    }
    sh.appendRow([row.date, row.name, row.cls, row.topicId, TOPICS[row.topicId], row.correct,
                  row.total, row.percent / 100, gradeOf_(row.percent), row.attempt, row.minutes, row.uid]);
    rebuild();
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, info: "UX/UI test natijalari qabul qilinmoqda" });
}

function parseAttempt_(p) {
  let name = String(p.name || "").replace(/\s+/g, " ").trim().slice(0, 60);
  if (/^[=+\-@]/.test(name)) name = "'" + name; // formulaga aylanib qolmasin
  const cls = Number(p.cls);
  const topicId = Number(p.topicId);
  const total = Number(p.total);
  const correct = Number(p.correct);
  if (name.length < 3 || CLASSES.indexOf(cls) < 0 || !TOPICS[topicId] || total !== TOTAL ||
      !Number.isInteger(correct) || correct < 0 || correct > total) return null;
  const d = p.finishedAt ? new Date(p.finishedAt) : new Date();
  return {
    date: isNaN(d.getTime()) ? new Date() : d,
    name, cls, topicId, total, correct,
    percent: Math.round((correct / total) * 100),
    attempt: Math.max(1, Math.min(99, Number(p.attempt) || 1)),
    minutes: Number(p.minutes) || "",
    uid: String(p.uid || "").slice(0, 40),
  };
}

// ---------------------------------------------------------------- hisob-kitob

function gradeOf_(p) {
  if (p >= 86) return 5;
  if (p >= 71) return 4;
  if (p >= 56) return 3;
  return 2;
}

function levelOf_(p) {
  if (p === null) return "—";
  if (p >= 86) return "A'lo";
  if (p >= 71) return "Yaxshi";
  if (p >= 56) return "Qoniqarli";
  return "Past";
}

/** Urinishlar qatorlaridan (RAW_HEAD tartibida) o'quvchilar bo'yicha jamlama. */
function aggregate_(rows) {
  const students = {};
  rows.forEach((r) => {
    const name = String(r[1]).trim();
    const cls = Number(r[2]);
    const tid = Number(r[3]);
    const pct = Math.round(Number(r[7]) * 100);
    const date = r[0] instanceof Date ? r[0] : new Date(r[0]);
    if (!name || !TOPICS[tid] || isNaN(pct)) return;
    const key = name.toLowerCase() + "|" + cls;
    const st = students[key] || (students[key] = { name, cls, last: null, topics: {} });
    const t = st.topics[tid] || (st.topics[tid] = { attempts: 0, best: -1, last: null, lastDate: null });
    t.attempts++;
    t.best = Math.max(t.best, pct);
    if (!t.lastDate || date >= t.lastDate) { t.last = pct; t.lastDate = date; }
    if (!st.last || date > st.last) st.last = date;
  });
  return Object.keys(students).map((k) => students[k])
    .sort((a, b) => a.cls - b.cls || a.name.localeCompare(b.name));
}

function monitoringTable_(students) {
  const head = ["Ism Familiya", "Sinf"];
  TOPIC_IDS.forEach((id) => head.push(id + "-mavzu: eng yaxshi", id + "-mavzu: oxirgi", id + "-mavzu: urinish"));
  head.push("Topshirgan mavzular", "O'rtacha (eng yaxshi)", "Daraja", "Oxirgi faollik");

  const body = students.map((s) => {
    const row = [s.name, s.cls];
    const bests = [];
    TOPIC_IDS.forEach((id) => {
      const t = s.topics[id];
      if (t) { row.push(t.best / 100, t.last / 100, t.attempts); bests.push(t.best); }
      else row.push("", "", 0);
    });
    const avg = bests.length ? Math.round(bests.reduce((a, b) => a + b, 0) / bests.length) : null;
    row.push(bests.length + " / " + TOPIC_IDS.length, avg === null ? "" : avg / 100, levelOf_(avg), s.last || "");
    return row;
  });
  return [head].concat(body);
}

function classesTable_(students) {
  const head = ["Sinf", "Mavzu", "Topshirgan o'quvchilar", "O'rtacha natija (eng yaxshi)",
                "O'zlashtirgan (≥" + PASS + "%)", "O'zlashtirish ulushi", "Urinishlar jami"];
  const body = [];
  CLASSES.forEach((c) => {
    TOPIC_IDS.forEach((id) => {
      const list = students.filter((s) => s.cls === c && s.topics[id]).map((s) => s.topics[id]);
      const n = list.length;
      const avg = n ? list.reduce((a, t) => a + t.best, 0) / n : null;
      const passed = list.filter((t) => t.best >= PASS).length;
      body.push([c + "-sinf", id + ". " + TOPICS[id], n,
                 avg === null ? "" : Math.round(avg) / 100, passed,
                 n ? passed / n : "", list.reduce((a, t) => a + t.attempts, 0)]);
    });
  });
  return [head].concat(body);
}

// ---------------------------------------------------------------- varaqlarni yozish

/** Monitoring va Sinflar varaqlarini Urinishlar asosida qayta hisoblaydi. */
function rebuild() {
  const raw = rawSheet_();
  const n = raw.getLastRow() - 1;
  const rows = n > 0 ? raw.getRange(2, 1, n, RAW_HEAD.length).getValues() : [];
  const students = aggregate_(rows);

  // Monitoring
  const mon = sheet_(SHEET_MON);
  const mt = monitoringTable_(students);
  writeTable_(mon, mt);
  const cols = mt[0].length;
  if (mt.length > 1) {
    const r = mt.length - 1;
    TOPIC_IDS.forEach((_, i) => {
      mon.getRange(2, 3 + i * 3, r, 2).setNumberFormat("0%");
      mon.getRange(2, 5 + i * 3, r, 1).setNumberFormat("0");
    });
    mon.getRange(2, cols - 2, r, 1).setNumberFormat("0%");
    mon.getRange(2, cols, r, 1).setNumberFormat("dd.mm.yyyy hh:mm");
    const pctRanges = TOPIC_IDS.map((_, i) => mon.getRange(2, 3 + i * 3, r, 2));
    pctRanges.push(mon.getRange(2, cols - 2, r, 1));
    mon.setConditionalFormatRules([gradient_(pctRanges)]);
  } else {
    mon.clearConditionalFormatRules();
  }
  mon.setFrozenColumns(2);

  // Sinflar
  const cl = sheet_(SHEET_CLS);
  const ct = classesTable_(students);
  writeTable_(cl, ct);
  if (ct.length > 1) {
    const r = ct.length - 1;
    cl.getRange(2, 4, r, 1).setNumberFormat("0%");
    cl.getRange(2, 6, r, 1).setNumberFormat("0%");
    cl.setConditionalFormatRules([gradient_([cl.getRange(2, 4, r, 1), cl.getRange(2, 6, r, 1)])]);
  }
}

function writeTable_(sh, table) {
  sh.clear();
  sh.getRange(1, 1, table.length, table[0].length).setValues(table);
  sh.getRange(1, 1, 1, table[0].length).setFontWeight("bold").setBackground("#eef2f7").setWrap(true);
  sh.setFrozenRows(1);
  sh.autoResizeColumns(1, table[0].length);
}

function gradient_(ranges) {
  return SpreadsheetApp.newConditionalFormatRule()
    .setGradientMinpointWithValue("#f4c7c3", SpreadsheetApp.InterpolationType.NUMBER, "0.4")
    .setGradientMidpointWithValue("#fce8b2", SpreadsheetApp.InterpolationType.NUMBER, "0.6")
    .setGradientMaxpointWithValue("#b7e1cd", SpreadsheetApp.InterpolationType.NUMBER, "0.9")
    .setRanges(ranges)
    .build();
}

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function rawSheet_() {
  const sh = sheet_(SHEET_RAW);
  if (sh.getLastRow() === 0) {
    sh.appendRow(RAW_HEAD);
    sh.getRange(1, 1, 1, RAW_HEAD.length).setFontWeight("bold").setBackground("#eef2f7");
    sh.setFrozenRows(1);
    sh.getRange("A:A").setNumberFormat("dd.mm.yyyy hh:mm");
    sh.getRange("H:H").setNumberFormat("0%");
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------------------------------------------------------------- menyu va o'rnatish

/** Birinchi marta qo'lda ishga tushiring: varaqlarni yaratadi. */
function setup() {
  rawSheet_();
  rebuild();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const def = ss.getSheetByName("Sheet1") || ss.getSheetByName("Лист1") || ss.getSheetByName("Varaq1");
  if (def && ss.getSheets().length > 1 && def.getLastRow() === 0) ss.deleteSheet(def);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Monitoring")
    .addItem("Qayta hisoblash", "rebuild")
    .addToUi();
}
