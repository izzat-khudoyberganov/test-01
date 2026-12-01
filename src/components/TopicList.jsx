import { getTopicState, countCorrect, countAnswered } from "../lib/storage.js";

export default function TopicList({ topics, db, onOpen }) {
  const doneCount = topics.filter((t) => getTopicState(db, t).finished).length;

  return (
    <div>
      <div className="progress-head">
        <span className="progress-head__count">Mavzular</span>
        <span className="muted small">{doneCount} / {topics.length} ta mavzu yakunlangan</span>
      </div>

      <div className="topic-list">
        {topics.map((t) => {
          const s = getTopicState(db, t);
          const total = t.questions.length;
          const answered = countAnswered(s);
          let status;
          if (s.finished) {
            status = (
              <>
                <span className="pill pill--done">Yakunlangan</span>
                <div className="topic-card__score">{total} dan {countCorrect(t, s)} to'g'ri</div>
              </>
            );
          } else if (answered > 0) {
            status = (
              <>
                <span className="pill pill--progress">Davom ettirish</span>
                <div className="topic-card__score muted">{answered} / {total}</div>
              </>
            );
          } else {
            status = <span className="pill">Boshlash ›</span>;
          }

          return (
            <button key={t.id} type="button" className="topic-card" onClick={() => onOpen(t)}>
              <div className="topic-card__num">{t.id}</div>
              <div className="topic-card__body">
                <div className="topic-card__label">{t.id}-MAVZU · {total} TA SAVOL</div>
                <div className="topic-card__title">{t.title}</div>
                <div className="topic-card__desc">{t.desc}</div>
                {!s.finished && answered > 0 && (
                  <div className="topic-card__bar"><div style={{ width: (answered / total) * 100 + "%" }} /></div>
                )}
              </div>
              <div className="topic-card__status">{status}</div>
            </button>
          );
        })}
      </div>
      <p className="muted small hint">
        Mavzu ustiga bosing — test ochiladi. Boshlangan testni keyinroq davom ettirishingiz mumkin.
      </p>
    </div>
  );
}
