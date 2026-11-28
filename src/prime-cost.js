// Restaurant prime cost (food, beverage and labor)
// Live calculator: https://tools.bardach-technologies.com/tool/restaurant-prime-cost-calculator
// Input: one object with these fields (the live page's default values): {"sales": 85000, "food": 24650, "bev": 4350, "labor": 26000, "target": 62}
// Returns an object of results, or null when an input is out of range.

export function primeCost(v) {
  if (!(v.sales > 0 && v.food >= 0 && v.bev >= 0 && v.labor >= 0 && v.target > 0 && v.target <= 100)) return null;
  var cogs = v.food + v.bev, prime = cogs + v.labor, budget = v.sales * v.target / 100;
  return { cogs: cogs, prime: prime, prime_pct: prime / v.sales * 100, cogs_pct: cogs / v.sales * 100,
           labor_pct: v.labor / v.sales * 100, left: v.sales - prime, budget: budget, over: prime - budget };
}
