function evaluateDecision({ age, income, history }) {
   if (
  typeof age !== 'number' ||
  typeof income !== 'number' ||
  !Array.isArray(history) ||
  !history.every(n => typeof n === 'number')
) {
  throw new Error("Invalid input types");
}
    // FIXED: Correct accumulation
   const total = history.reduce((sum, n) => sum 
   + n, 0);

   if (age < 18) return { decision: "reject", score: total };
   if (income < 20000) return { decision: "review", score: total };
    if (total < 0) return { decision: "reject", score: total };

    return { decision: "approve", score: total };
}
module.exports = {evaluateDecision};