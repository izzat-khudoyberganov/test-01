export default function Header({ showBack, onBack, theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        <div className="brand">
          <svg className="brand__logo" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M3 25 L11 9 L16 18" fill="none" stroke="#6ea8fe" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 25 L21 9 L29 23" fill="none" stroke="#4fd1c5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="brand__title">Bilimni mustahkamlaymiz</div>
            <div className="brand__sub">INTERAKTIV TEST</div>
          </div>
        </div>
        <div className="topbar__actions">
          {showBack && (
            <button className="link-btn" type="button" onClick={onBack}>‹ Mavzularga qaytish</button>
          )}
          <button className="icon-btn" type="button" onClick={onToggleTheme}
                  title="Rang rejimini almashtirish" aria-label="Rang rejimini almashtirish">
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </div>
    </header>
  );
}
