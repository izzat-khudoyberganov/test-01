import { useState } from "react";
import { grade, LETTERS } from "../lib/grade.js";
import { countCorrect } from "../lib/storage.js";
import { TARGETS } from "../lib/submit.js";

export default function Result({ topic, state, profile, onBack, onRetry }) {
  const [showReview, setShowReview] = useState(false);
  const total = topic.questions.length;
  const correct = countCorrect(topic, state);
  const percent = Math.round((correct / total) * 100);
  const g = grade(percent);
  const wrong = total - correct;
  const mins = state.startedAt && state.finishedAt
    ? Math.max(1, Math.round((state.finishedAt - state.startedAt) / 60000)) : null;
  const d = new Date(state.finishedAt || Date.now());
  const when = d.toLocaleDateString("uz-UZ") + " " + d.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });

  return (
    <div>
      <article className="card result">
        <div className="eyebrow eyebrow--dot">{topic.id}-MAVZU · {topic.title.toUpperCase()}</div>
        <div className="result__who">{profile.name} · {profile.cls}-sinf</div>
        <div className="result__main">
          <div className="ring" style={{ "--p": percent }}><span>{percent}%</span></div>
          <div>
            <div className="result__score">{total} dan {correct} to'g'ri</div>
            <div className="result__grade">Baho: <b style={{ color: g.color }}>{g.label}</b></div>
            <div className="muted small">{mins ? `${mins} daqiqa · ` : ""}{state.attempt}-urinish · {when}</div>
            <div className={"send-status " + (state.sent ? "ok" : "wait")}>
              {TARGETS.length === 0
                ? "Natija shu brauzerda saqlandi"
                : state.sent ? "✓ Natija o'qituvchiga yuborildi" : "⏳ Natija o'qituvchiga yuborilmoqda..."}
            </div>
          </div>
        </div>
        <div className="result__actions">
          <button className="btn btn--primary" type="button" onClick={onBack}>Mavzularga qaytish</button>
          <button className="btn" type="button" disabled={wrong === 0} onClick={() => setShowReview((v) => !v)}>
            {wrong === 0 ? "Xato yo'q 🎉" : `Xatolarni ko'rish (${wrong})`}
          </button>
          <button className="btn" type="button" onClick={onRetry}>Qayta topshirish</button>
        </div>
      </article>

      {showReview && (
        <div className="review">
          {topic.questions.map((q, i) => {
            const a = state.answers[i];
            if (a === q.answer) return null;
            return (
              <div className="review__item" key={i}>
                <div className="review__q">{i + 1}. {q.q}</div>
                <div className="review__line">
                  Sizning javobingiz:{" "}
                  <span className="bad">{a === null ? "javob berilmagan" : `${LETTERS[a]}) ${q.options[a]}`}</span>
                </div>
                <div className="review__line">
                  To'g'ri javob: <span className="good">{LETTERS[q.answer]}) {q.options[q.answer]}</span>
                </div>
                <div className="review__exp">{q.explain}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
