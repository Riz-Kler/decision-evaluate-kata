const { evaluateDecision } = require("../services/evaluateDecision");

describe("evaluateDecision", () => {
  test("should approve for valid inputs with high income and positive history", () => {
    const result = evaluateDecision({ age: 30, income: 50000, history: [100, 200, 300] });
    expect(result).toEqual({ decision: "approve", score: 600 });
  });

    test("should reject for age under 18", () => { 
    const result = evaluateDecision({ age: 16, income: 30000, history: [100, 200, 300] });
    expect(result).toEqual({ decision: "reject", score: 600 });
  });
    test("should review for income under 20000", () => {
    const result = evaluateDecision({ age: 25, income: 15000, history: [100, 200, 300] });
    expect(result).toEqual({ decision: "review", score: 600 });
  });

    test("should reject for negative history total", () => {
    const result = evaluateDecision({ age: 25, income: 30000, history: [-100, -200, -300] });
    expect(result).toEqual({ decision: "reject", score: -600 });
  });
});
