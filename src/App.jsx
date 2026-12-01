import { useEffect, useRef, useState } from "react";
import TOPICS from "./data/topics.js";
import {
  loadDb, saveDb, loadTheme, saveTheme,
  emptyTopicState, getTopicState, newOrder, arrange,
} from "./lib/storage.js";
import { SHUFFLE_QUESTIONS, SHUFFLE_OPTIONS } from "./config.js";
import { TARGETS, deliver, makeItem } from "./lib/submit.js";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Register from "./components/Register.jsx";
import TopicList from "./components/TopicList.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";

export default function App() {
  const [db, setDb] = useState(loadDb);
  const [view, setView] = useState(() => (loadDb().profile ? "topics" : "register"));
  const [topicId, setTopicId] = useState(null);
  const [theme, setTheme] = useState(loadTheme);
  const [retryTick, setRetryTick] = useState(0);

  const topic = TOPICS.find((t) => t.id === topicId) || null;
  const tstate = topic ? getTopicState(db, topic) : null;
  // o'quvchiga ko'rinadigan (aralashtirilgan) savollar
  const shown = topic ? arrange(topic, tstate) : null;
  const order = (t) => newOrder(t, SHUFFLE_QUESTIONS, SHUFFLE_OPTIONS);

  // --- saqlash ---
  useEffect(() => { saveDb(db); }, [db]);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveTheme(theme);
  }, [theme]);
  useEffect(() => { window.scrollTo(0, 0); }, [view, topicId]);

  // --- bitta mavzu holatini yangilash ---
  const updateTopic = (id, fn) =>
    setDb((d) => {
      const t = TOPICS.find((x) => x.id === id);
      return { ...d, topics: { ...d.topics, [id]: fn(getTopicState(d, t)) } };
    });

  // --- harakatlar ---
  const register = (profile) => {
    setDb((d) => ({ ...d, profile }));
    setView("topics");
  };

  const openTopic = (t) => {
    setTopicId(t.id);
    const s = getTopicState(db, t);
    if (s.finished) { setView("result"); return; }
    if (!s.startedAt) {
      updateTopic(t.id, (x) => ({ ...x, startedAt: Date.now(), attempt: (x.attempt || 0) + 1, ...order(t) }));
    }
    setView("quiz");
  };

  const backToTopics = () => { setTopicId(null); setView("topics"); };

  const choose = (k) =>
    updateTopic(topic.id, (s) => {
      if (s.answers[s.current] !== null) return s;
      const answers = s.answers.slice();
      answers[s.current] = k;
      return { ...s, answers };
    });

  const go = (i) => {
    if (i < 0 || i >= topic.questions.length) return;
    updateTopic(topic.id, (s) => ({ ...s, current: i }));
  };

  const finish = () => {
    const t = topic;
    setDb((d) => {
      const s = { ...getTopicState(d, t), finished: true, finishedAt: Date.now(), sent: false, sheetSent: false };
      const item = { ...makeItem(d.profile, t, s), pending: ["tg", "sheet"] };
      return { ...d, topics: { ...d.topics, [t.id]: s }, outbox: [...d.outbox, item] };
    });
    setView("result");
  };

  const retry = () => {
    if (!window.confirm("Bu mavzu testini qaytadan topshirasizmi? Yangi natija ham o'qituvchiga yuboriladi.")) return;
    const t = topic;
    setDb((d) => {
      const prev = getTopicState(d, t).attempt || 1;
      const fresh = { ...emptyTopicState(t.questions.length, prev + 1), startedAt: Date.now(), ...order(t) };
      return { ...d, topics: { ...d.topics, [t.id]: fresh } };
    });
    setView("quiz");
  };

  // --- Sheets yangi ulangan bo'lsa: avval yechilgan testlarni ham jadvalga yuborish ---
  useEffect(() => {
    if (!TARGETS.includes("sheet")) return;
    setDb((d) => {
      if (!d.profile) return d;
      const add = [];
      TOPICS.forEach((t) => {
        const s = d.topics[t.id];
        if (!s || !s.finished || !s.finishedAt || s.sheetSent) return;
        const item = makeItem(d.profile, t, s);
        if (!d.outbox.some((o) => o.uid === item.uid)) add.push({ ...item, pending: ["sheet"] });
      });
      return add.length ? { ...d, outbox: [...d.outbox, ...add] } : d;
    });
  }, []);

  // --- natijalarni navbat bilan yuborish (internet yoki xizmat ishlamasa — 30 soniyadan keyin qayta) ---
  const flushing = useRef(false);
  useEffect(() => {
    if (flushing.current || db.outbox.length === 0 || TARGETS.length === 0) return;
    const item = db.outbox[0];
    const pending = (item.pending || ["tg", "sheet"]).filter((t) => TARGETS.includes(t));
    flushing.current = true;
    let timer;
    Promise.allSettled(pending.map((t) => deliver(item, t))).then((rs) => {
      flushing.current = false;
      const ok = pending.filter((_, i) => rs[i].status === "fulfilled");
      const left = pending.filter((_, i) => rs[i].status !== "fulfilled");
      if (ok.length === 0 && left.length > 0) {
        timer = setTimeout(() => setRetryTick((x) => x + 1), 30000);
        return;
      }
      setDb((d) => {
        const ts = d.topics[item.topicId];
        const same = ts && `${item.topicId}-${ts.finishedAt}` === item.uid;
        const topics = same
          ? { ...d.topics, [item.topicId]: { ...ts,
              sent: ts.sent || left.length === 0,
              sheetSent: ts.sheetSent || ok.includes("sheet") } }
          : d.topics;
        const outbox = left.length === 0
          ? d.outbox.filter((o) => o.uid !== item.uid)
          : d.outbox.map((o) => (o.uid === item.uid ? { ...o, pending: left } : o));
        return { ...d, topics, outbox };
      });
      if (left.length > 0) timer = setTimeout(() => setRetryTick((x) => x + 1), 30000);
    });
    return () => clearTimeout(timer);
  }, [db.outbox, retryTick]);

  return (
    <>
      <Header
        showBack={view === "quiz" || view === "result"}
        onBack={backToTopics}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <main className="wrap layout">
        <Sidebar
          profile={db.profile}
          topic={view === "quiz" || view === "result" ? topic : null}
          topicsCount={TOPICS.length}
          onEdit={() => setView("register")}
        />
        <section className="content">
          {view === "register" && <Register initial={db.profile} onSubmit={register} />}
          {view === "topics" && <TopicList topics={TOPICS} db={db} onOpen={openTopic} />}
          {view === "quiz" && topic && (
            <Quiz topic={shown} state={tstate} onChoose={choose} onGo={go} onFinish={finish} />
          )}
          {view === "result" && topic && (
            <Result topic={shown} state={tstate} profile={db.profile} onBack={backToTopics} onRetry={retry} />
          )}
        </section>
      </main>
    </>
  );
}
