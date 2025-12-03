# Decision Evaluate Kata

A small TDD-driven decision engine built in Node.js as an interview preparation
exercise. The service takes applicant attributes (age, income, and history)
and returns an approval decision and score.

## Function

```js
const { evaluateDecision } = require("./services/evaluateDecision");

evaluateDecision({
  age: 30,
  income: 50000,
  history: [100, 200, 300],
});
// -> { decision: "approve", score: 600 }


Rules

Input must include age, income, and history[]

If age < 18 → reject

If income < 20,000 → review

If history total < 0 → reject

Otherwise → approve

Always returns:

{ decision: "approve" | "review" | "reject", score: number }

Tech

Node.js (CommonJS)

Jest for unit testing

Pure functions (no external dependencies)

Project Structure
decision-evaluate-kata/
  services/
    evaluateDecision.js
  test/
    testEvaluateDecision.js
  package.json
  .gitignore
  README.md

Commands

Install:

npm install


Run tests:

npm test


This kata is designed to demonstrate clean business rules, defensive validation,
and TDD for interview scenarios.