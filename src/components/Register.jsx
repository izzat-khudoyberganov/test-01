import { useState } from "react";

const CLASSES = ["8", "9"];

export default function Register({ initial, onSubmit }) {
  const [name, setName] = useState(initial?.name || "");
  const [cls, setCls] = useState(initial?.cls || null);
  const [error, setError] = useState("");

  const submit = () => {
    const clean = name.replace(/\s+/g, " ").trim();
    const parts = clean.split(" ").filter((w) => w.length >= 2);
    if (parts.length < 2) return setError("Iltimos, ismingiz va familiyangizni to'liq yozing.");
    if (!CLASSES.includes(cls)) return setError("Iltimos, sinfingizni tanlang: 8 yoki 9.");
    setError("");
    onSubmit({ name: clean, cls });
  };

  return (
    <div className="card start">
      <div className="eyebrow eyebrow--dot">XUSH KELIBSIZ</div>
      <h2 className="q-title">Testni boshlashdan oldin o'zingizni tanishtiring</h2>
      <p className="muted">
        Ism-familiyangiz va sinfingiz natija bilan birga o'qituvchiga yuboriladi. Iltimos, to'g'ri yozing.
      </p>
      <label className="field">
        <span>Ism va familiya</span>
        <input
          type="text" maxLength={60} autoComplete="name" placeholder="Masalan: Izzat Xudoyberganov"
          value={name} onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
      </label>
      <div className="field">
        <span>Sinf</span>
        <div className="chips" role="radiogroup" aria-label="Sinf">
          {CLASSES.map((c) => (
            <button key={c} type="button" role="radio" aria-checked={cls === c}
                    className={"chip" + (cls === c ? " is-active" : "")} onClick={() => setCls(c)}>
              {c}-sinf
            </button>
          ))}
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <button className="btn btn--primary" type="button" onClick={submit}>Davom etish</button>
    </div>
  );
}
