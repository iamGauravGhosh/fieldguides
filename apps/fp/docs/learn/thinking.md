# A functional way of thinking

Start with a question: **what value should this computation produce?** Then describe the transformations that produce it. This helps you separate the calculation from the machinery that reads input or displays a result.

## Name the steps

Suppose the input is `[1, 2, 3, 4, 5, 6]`, and you need the sum of the squares of the even numbers.

1. Keep even numbers: `[2, 4, 6]`.
2. Square each one: `[4, 16, 36]`.
3. Add them, starting at zero: `56`.

These are **filter**, **map**, and **fold**. Naming them exposes the purpose of the computation. A loop can implement exactly the same contract; C’s worked example does so without modifying its input.

## Draw a boundary

A useful program often has three parts: read input, calculate a value, display or store it. Keep the middle part independent of files, clocks, networks, and terminal output when practical. That makes it possible to test the calculation with ordinary values.

For an order total, pass the prices and tax rate to the calculation. Read the current tax rate from configuration at the boundary. If the rate changes, the function’s explicit input changes too.

## Ask better questions

- Does this function modify anything the caller can observe?
- Are the conditions for a valid input stated?
- Can this return an empty or failed result?
- Does the next step accept the previous step’s output?
- What does copying or traversing this data cost?

Functional design helps answer these questions. It does not make every expression safe, every algorithm fast, or every program easier to read. A clear name and a short loop can be the best implementation.

Continue with [pure functions](/concepts/purity), or explore the [same pipeline in five languages](/concepts/collections).
