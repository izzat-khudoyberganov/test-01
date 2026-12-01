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

// ---------------------------------------------------------------- aralashtirish

function randInt(n) {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const x = new Uint32Array(1);
    crypto.getRandomValues(x);
    return x[0] % n;
  }
  return Math.floor(Math.random() * n);
}

/** 0..n-1 sonlarining tasodifiy tartibi (Fisher–Yates). */
export function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const identity = (n) => Array.from({ length: n }, (_, i) => i);

/**
 * Yangi urinish uchun tartib:
 *   order — qaysi savol nechanchi bo'lib chiqadi (asl savol indekslari)
 *   opt   — har bir asl savol uchun variantlar tartibi
 */
export function newOrder(topic, shuffleQuestions, shuffleOptions) {
  const n = topic.questions.length;
  return {
    order: shuffleQuestions ? shuffled(n) : identity(n),
    opt: topic.questions.map((q) => (shuffleOptions ? shuffled(q.options.length) : identity(q.options.length))),
  };
}

/**
 * O'quvchiga ko'rsatiladigan ko'rinish: savollar va variantlar urinish tartibida,
 * to'g'ri javob indeksi ham shunga moslangan. Tartib saqlanmagan (eski) urinishlar o'zgarmaydi.
 */
export function arrange(topic, s) {
  if (topic.arranged) return topic; // allaqachon aralashtirilgan — qayta qilinmaydi
  if (!s || !Array.isArray(s.order) || s.order.length !== topic.questions.length) return topic;
  return {
    ...topic,
    arranged: true,
    questions: s.order.map((qi) => {
      const q = topic.questions[qi];
      const oo = (s.opt && s.opt[qi]) || identity(q.options.length);
      return { ...q, options: oo.map((k) => q.options[k]), answer: oo.indexOf(q.answer) };
    }),
  };
}

export const countCorrect = (topic, s) => {
  const t = arrange(topic, s);
  return s.answers.reduce((n, a, i) => n + (a === t.questions[i].answer ? 1 : 0), 0);
};

export const countAnswered = (s) => s.answers.filter((a) => a !== null).length;

export function loadTheme() {
  try { return localStorage.getItem(THEME_KEY) || "dark"; } catch { return "dark"; }
}
export function saveTheme(t) {
  try { localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ }
}
