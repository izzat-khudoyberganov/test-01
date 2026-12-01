const KEY = "uxui-tests-v2";
const THEME_KEY = "uxui-test-theme";

export function loadDb() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === "object" && s.topics) return { ...s, outbox: s.outbox || [] };
  } catch {
    /* bo'sh holatdan boshlaymiz */
  }
  return { profile: null, topics: {}, outbox: [] };
}

export function saveDb(db) {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignore */ }
}

export function emptyTopicState(n, attempt = 0) {
  return { answers: Array(n).fill(null), current: 0, startedAt: null, finishedAt: null,
           finished: false, attempt, sent: false, sheetSent: false };
}

export function getTopicState(db, topic) {
  const s = db.topics[topic.id];
  if (!s || !Array.isArray(s.answers) || s.answers.length !== topic.questions.length) {
    return emptyTopicState(topic.questions.length, (s && s.attempt) || 0);
  }
  return s;
}

export const countCorrect = (topic, s) =>
  s.answers.reduce((n, a, i) => n + (a === topic.questions[i].answer ? 1 : 0), 0);

export const countAnswered = (s) => s.answers.filter((a) => a !== null).length;

export function loadTheme() {
  try { return localStorage.getItem(THEME_KEY) || "dark"; } catch { return "dark"; }
}
export function saveTheme(t) {
  try { localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ }
}
