const { evaluateDecision } = require("../services/evaluateDecision");

describe("evaluateDecision", () => {
  // ---------- Happy path: approve ----------
  test("approves when age >= 18, income >= 20000 and total history >= 0", () => {
    const result = evaluateDecision({
      age: 30,
      income: 50000,
      history: [100, 200, 300],
    });

    expect(result).toEqual({
      decision: "approve",
      score: 600,
    });
  });

  // ---------- Age rule ----------
  test("rejects when age is under 18, regardless of income or history", () => {
    const result = evaluateDecision({
      age: 17,
      income: 100000,
      history: [1000, 2000, 3000],
    });

    expect(result).toEqual({
      decision: "reject",
      score: 6000,
    });
  });

  test("age exactly 18 is allowed (age boundary check)", () => {
    const result = evaluateDecision({
      age: 18,
      income: 25000,
      history: [0],
    });

    expect(result).toEqual({
      decision: "approve",
      score: 0,
    });
  });

  // ---------- Income rule ----------
  test("reviews when income is below 20000 and age is >= 18", () => {
    const result = evaluateDecision({
      age: 25,
      income: 19999,
      history: [100, 100],
    });

    expect(result).toEqual({
      decision: "review",
      score: 200,
    });
  });

  test("income exactly 20000 is not a review (boundary check)", () => {
    const result = evaluateDecision({
      age: 25,
      income: 20000,
      history: [50, 50],
    });

    expect(result).toEqual({
      decision: "approve",
      score: 100,
    });
  });

  // ---------- History rule ----------
  test("rejects when history total is negative, even if age and income are fine", () => {
    const result = evaluateDecision({
      age: 40,
      income: 60000,
      history: [100, -500],
    });

    expect(result).toEqual({
      decision: "reject",
      score: -400,
    });
  });

  test("zero total history is still acceptable (not negative)", () => {
    const result = evaluateDecision({
      age: 40,
      income: 60000,
      history: [100, -100],
    });

    expect(result).toEqual({
      decision: "approve",
      score: 0,
    });
  });

  // ---------- Rule precedence ----------
  test("age rule takes precedence over income and history", () => {
    const result = evaluateDecision({
      age: 16, // under 18 => reject
      income: 50000, // good
      history: [1000, 1000], // very positive
    });

    expect(result.decision).toBe("reject");
  });

  test("income rule takes precedence over history but after age check", () => {
    const result = evaluateDecision({
      age: 30, // ok
      income: 10000, // low => review
      history: [-1000, 2000], // positive total
    });

    expect(result).toEqual({
      decision: "review",
      score: 1000,
    });
  });

  // ---------- Input validation: types ----------
  test("throws when age is not a number", () => {
    expect(() =>
      evaluateDecision({
        age: "30",
        income: 30000,
        history: [100],
      }),
    ).toThrow("Invalid input types");
  });

  test("throws when income is not a number", () => {
    expect(() =>
      evaluateDecision({
        age: 30,
        income: "30000",
        history: [100],
      }),
    ).toThrow("Invalid input types");
  });

  test("throws when history is not an array", () => {
    expect(() =>
      evaluateDecision({
        age: 30,
        income: 30000,
        history: 123, // not an array
      }),
    ).toThrow("Invalid input types");
  });

  test("throws when history contains non-number entries", () => {
    expect(() =>
      evaluateDecision({
        age: 30,
        income: 30000,
        history: [100, "oops", 200],
      }),
    ).toThrow("Invalid input types");
  });

  // ---------- Edge cases ----------
  test("handles an empty history array (score should be 0, still evaluated by rules)", () => {
    const result = evaluateDecision({
      age: 30,
      income: 30000,
      history: [],
    });

    // total = 0, age >= 18, income >= 20000, total not negative -> approve
    expect(result).toEqual({
      decision: "approve",
      score: 0,
    });
  });

  test("handles large positive and negative values in history", () => {
    const result = evaluateDecision({
      age: 35,
      income: 50000,
      history: [1000000, -500000, 10],
    });

    expect(result).toEqual({
      decision: "approve",
      score: 500010,
    });
  });
});
