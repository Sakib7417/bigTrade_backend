// Capital deduction schedule on principal withdrawal (from the official plan):
//   before 150 days  → 10% flat
//   after 150 days   → 0%
// The deduction is taken OUT of the requested amount, not added on top:
// request $500 early → principal cut $500, penalty $50, payout covers the rest.
export const CAPITAL_DEDUCTION_BRACKETS = [
  { maxDays: 150, percent: 10 },
];

const MS_DAY = 24 * 60 * 60 * 1000;

export function capitalDeductionPercent(startedAt, now = new Date()) {
  const ageDays = Math.floor((now.getTime() - new Date(startedAt).getTime()) / MS_DAY);
  for (const b of CAPITAL_DEDUCTION_BRACKETS) {
    if (ageDays < b.maxDays) return b.percent;
  }
  return 0;
}
