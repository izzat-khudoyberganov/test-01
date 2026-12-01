// Natijani yuborish: Telegram bot va Google Sheets.
// Manzillar .env dan olinadi. Qaysi biri yozilmagan bo'lsa, o'sha yo'nalish o'chiq.
// DIQQAT: VITE_ qiymatlari brauzer kodiga qo'shiladi — tokenni saytga
// kirgan har kim ko'ra oladi. Shu ish uchun alohida bot ishlating.
import { grade } from "./grade.js";

const TG_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const TG_CHAT = import.meta.env.VITE_TELEGRAM_CHAT_ID;
const SHEETS_URL = import.meta.env.VITE_SHEETS_URL;

/** Yoqilgan yo'nalishlar: "tg" — Telegram, "sheet" — Google Sheets */
export const TARGETS = [TG_TOKEN && TG_CHAT && "tg", SHEETS_URL && "sheet"].filter(Boolean);

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

export function buildMessage(item) {
  return (
    `<b>${esc(item.name)}</b>\n` +
    `${item.cls}-sinf\n` +
    `${item.topicId}-mavzu: ${item.total} dan ${item.correct} to'g'ri (${item.percent}%)\n` +
    `<i>${esc(item.topicTitle)}</i>\n` +
    `Baho: ${grade(item.percent).label} · ${item.attempt}-urinish` +
    (item.minutes ? ` · ${item.minutes} daqiqa` : "")
  );
}

async function sendTelegram(item) {
  // Oddiy forma ko'rinishida (CORS preflight bo'lmasligi uchun)
  const body = new URLSearchParams({ chat_id: TG_CHAT, text: buildMessage(item), parse_mode: "HTML" });
  const res = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.description || "HTTP " + res.status);
}

async function sendSheet(item) {
  const fields = ["uid", "name", "cls", "topicId", "correct", "total", "attempt", "minutes", "finishedAt"];
  const body = new URLSearchParams();
  fields.forEach((k) => body.append(k, item[k] == null ? "" : String(item[k])));
  try {
    const res = await fetch(SHEETS_URL, { method: "POST", body });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Sheets xatosi");
  } catch (e) {
    // Google Apps Script ba'zan javobni o'qishga ruxsat bermaydi (CORS).
    // Bunday holda «ko'r» rejimda qayta yuboramiz — takroriy qator UID orqali yozilmaydi.
    if (e instanceof TypeError) {
      await fetch(SHEETS_URL, { method: "POST", body, mode: "no-cors" });
      return;
    }
    throw e;
  }
}

/** Bitta natijani bitta yo'nalishga yuboradi. Xato bo'lsa — throw. */
export function deliver(item, target) {
  if (target === "tg") return sendTelegram(item);
  if (target === "sheet") return sendSheet(item);
  return Promise.resolve();
}

/** Mavzu holatidan yuboriladigan natija obyektini yasaydi. */
export function makeItem(profile, topic, s) {
  const total = topic.questions.length;
  const correct = s.answers.reduce((n, a, i) => n + (a === topic.questions[i].answer ? 1 : 0), 0);
  return {
    uid: `${topic.id}-${s.finishedAt}`,
    name: profile.name,
    cls: profile.cls,
    topicId: topic.id,
    topicTitle: topic.title,
    correct,
    total,
    percent: Math.round((correct / total) * 100),
    attempt: s.attempt || 1,
    minutes: s.startedAt ? Math.max(1, Math.round((s.finishedAt - s.startedAt) / 60000)) : null,
    finishedAt: new Date(s.finishedAt).toISOString(),
  };
}
