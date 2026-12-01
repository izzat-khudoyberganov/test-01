export default function Sidebar({ profile, topic, topicsCount, onEdit }) {
  return (
    <aside className="side">
      <div className="eyebrow">O'ZINGIZNI SINAB KO'RING</div>
      {topic ? (
        <>
          <h1 className="side__title">{topic.id}-mavzu testi</h1>
          <div className="side__meta">{topic.questions.length} ta savol · taxminan 30 daqiqa</div>
          <div className="tags">
            <span className="tag">{profile ? profile.cls : "8–9"}-sinf</span>
            <span className="tag">{topic.title}</span>
            <span className="tag">{topic.questions.length} ta savol</span>
          </div>
        </>
      ) : (
        <>
          <h1 className="side__title">UX/UI dizayn testlari</h1>
          <div className="side__meta">{topicsCount} ta mavzu · har birida 50 ta savol</div>
          <div className="tags">
            <span className="tag">8–9-sinf</span>
            <span className="tag">UX/UI dizayn</span>
          </div>
        </>
      )}
      <hr className="side__hr" />
      <p className="side__text">Har bir savolda bitta to'g'ri javobni tanlang. Javobdan so'ng izohni o'qing.</p>
      <p className="side__text">
        <kbd>1</kbd>–<kbd>4</kbd> javob tanlash<br /><kbd>Enter</kbd> davom etish
      </p>
      <p className="side__text">Natijangiz o'qituvchiga yuboriladi.</p>
      {profile && (
        <div className="side__student">
          <div className="side__label">O'quvchi</div>
          <div className="side__name">{profile.name}</div>
          <div className="side__cls muted small">{profile.cls}-sinf</div>
          <button className="link-btn link-btn--small" type="button" onClick={onEdit}>Ma'lumotni o'zgartirish</button>
        </div>
      )}
    </aside>
  );
}
