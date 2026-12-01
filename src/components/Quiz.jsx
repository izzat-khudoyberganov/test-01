import { useEffect } from "react";
import { LETTERS } from "../lib/grade.js";
import { countAnswered } from "../lib/storage.js";

export default function Quiz({ topic, state, onChoose, onGo, onFinish }) {
  const total = topic.questions.length;
  const i = state.current;
  const q = topic.questions[i];
  const chosen = state.answers[i];
  const done = chosen !== null;
  const answered = countAnswered(state);
  const isLast = i === total - 1;

  const next = () => {
    if (!done) return;
    if (!isLast) return onGo(i + 1);
    const left = state.answers.indexOf(null);
    if (left !== -1) {
      const n = state.answers.filter((a) => a === null).length;
      if (window.confirm(`${n} ta savolga javob berilmagan. Ularga qaytasizmi?\n\nOK — qaytish, Bekor qilish — testni yakunlash.`)) {
        return onGo(left);
      }
    }
    onFinish();
  };

  // klaviatura: 1–4 javob, Enter/→ keyingi, ← oldingi
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && e.target.tagName === "INPUT") return;
      if (["1", "2", "3", "4"].includes(e.key)) onChoose(Number(e.key) - 1);
      else if (e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") onGo(i - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <div>
      <div className="progress-head">
        <span className="progress-head__count">Savol {i + 1} / {total}</span>
        <span className="muted small">{answered} ta javob berildi</span>
      </div>
      <div className="progress"><div className="progress__bar" style={{ width: (answered / total) * 100 + "%" }} /></div>

      <article className="card">
        <div className="eyebrow eyebrow--dot">BILIMINGIZNI TEKSHIRING</div>
        <h2 className="q-title">{q.q}</h2>
        <div className="options" role="list">
          {q.options.map((text, k) => {
            let cls = "option";
            if (done) cls += k === q.answer ? " is-correct" : k === chosen ? " is-wrong" : " is-dim";
            return (
              <button key={k} type="button" role="listitem" className={cls} disabled={done} onClick={() => onChoose(k)}>
                <span className="option__key">{LETTERS[k]}</span>
                <span>{text}</span>
              </button>
            );
          })}
        </div>
        {done && (
          <div className={"explain " + (chosen === q.answer ? "good" : "bad")}>
            <div className="explain__head">
              {chosen === q.answer ? "✓ To'g'ri!" : `✗ Noto'g'ri. To'g'ri javob: ${LETTERS[q.answer]}`}
            </div>
            <div className="explain__text">{q.explain}</div>
          </div>
        )}
      </article>

      <div className="dots" aria-label="Savollar xaritasi">
        {state.answers.map((a, d) => {
          let cls = "dot";
          if (a !== null) cls += a === topic.questions[d].answer ? " good" : " bad";
          if (d === i) cls += " current";
          return <button key={d} type="button" className={cls} title={`Savol ${d + 1}`}
                         aria-label={`Savol ${d + 1}`} onClick={() => onGo(d)} />;
        })}
      </div>
      <p className="muted small hint">Shoshilmang. Muhimi — javobning sababini tushunish.</p>

      <footer className="bottombar">
        <div className="wrap bottombar__inner">
          <span className="muted small bottombar__text">Har bir savol — bilimingizni mustahkamlash uchun bir qadam.</span>
          <div className="bottombar__btns">
            <button className="btn" type="button" disabled={i === 0} onClick={() => onGo(i - 1)}>Oldingi</button>
            <button className="btn btn--primary" type="button" disabled={!done} onClick={next}>
              {isLast ? "Natijani ko'rish" : "Keyingi savol"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
