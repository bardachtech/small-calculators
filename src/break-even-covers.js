// Restaurant break-even covers per day
// Live calculator: https://tools.bardach-technologies.com/tool/restaurant-break-even-covers-calculator
// Input: one object with these fields (the live page's default values): {"fixed": 42000, "check": 32, "varpct": 38, "days": 26, "covers": 120}
// Returns an object of results, or null when an input is out of range.

export function breakEvenCovers(v) {
  if (!(v.fixed >= 0 && v.check > 0 && v.varpct >= 0 && v.varpct < 100 && v.days > 0 && v.days <= 31 && v.covers >= 0)) return null;
  var contribution = v.check * (1 - v.varpct / 100), be_month = v.fixed / contribution, be_day = be_month / v.days;
  return { contribution: contribution, be_month: be_month, be_day: be_day, be_sales: v.fixed / (1 - v.varpct / 100),
           profit: v.covers * v.days * contribution - v.fixed, margin_day: v.covers - be_day };
}
