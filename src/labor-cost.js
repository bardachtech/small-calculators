// Restaurant labor cost percentage
// Live calculator: https://tools.bardach-technologies.com/tool/restaurant-labor-cost-percentage-calculator
// Input: one object with these fields (the live page's default values): {"sales": 28000, "wages": 6400, "salaries": 2000, "burden": 12, "target": 30, "hours": 400}
// Returns an object of results, or null when an input is out of range.

export function laborCost(v) {
  if (!(v.sales > 0 && v.wages >= 0 && v.salaries >= 0 && v.burden >= 0 && v.burden <= 100 &&
        v.target > 0 && v.target <= 100 && v.hours >= 0)) return null;
  var pay = v.wages + v.salaries, burden = pay * v.burden / 100, total = pay + burden, budget = v.sales * v.target / 100;
  return { total_pay: pay, burden: burden, total_labor: total, labor_pct: total / v.sales * 100,
           budget: budget, over: total - budget, splh: v.hours > 0 ? v.sales / v.hours : null };
}
