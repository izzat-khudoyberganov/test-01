export const LETTERS = ["A", "B", "C", "D"];

export function grade(percent) {
  if (percent >= 86) return { label: "5 (a'lo)", color: "var(--good)" };
  if (percent >= 71) return { label: "4 (yaxshi)", color: "var(--accent)" };
  if (percent >= 56) return { label: "3 (qoniqarli)", color: "#e6b450" };
  return { label: "2 (qoniqarsiz)", color: "var(--bad)" };
}
