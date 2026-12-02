# Exercises and solutions

Try each problem in the language you know best, then compare another implementation. Start with the [complete examples](/examples/) and change one behavior at a time.

## Keep the odd numbers instead

Change the collection pipeline to sum the squares of odd numbers from `[1, 2, 3, 4, 5, 6]`. Predict the result before running it. What should an empty input produce?

::: details Show the reasoning
Select `[1, 3, 5]`, square to `[1, 9, 25]`, and sum to **35**. Empty input still produces **0**. Change the predicate, keeping the mapping and fold unchanged. In the lab, disable even filtering to compare the unfiltered total, then make the odd predicate change in your local source.
:::

## Refactor a hidden dependency

A function `priceAfterDiscount(price)` reads a global discount rate and prints the result. Make its calculation pure. Which operations remain outside it?

::: details Show the reasoning
Accept both the price and rate as arguments, and return the discounted price. The caller reads configuration and prints. Define the rate’s units, valid range, and rounding rule. For a 2,000-cent price and a 500-basis-point discount, the discount is 100 cents and the result is **1,900 cents**.
:::

## Reverse a composition

The composition example doubles a value and then adds three. Reverse the functions for input five. Why is the answer different?

::: details Show the reasoning
The original is `(5 * 2) + 3 = 13`. The reversed version is `(5 + 3) * 2 = 16`. Composition preserves a specified order; purity does not imply commutativity.
:::

## Preserve an old value

Move the point `(3, 4)` by five along x, then move the new point by two. Keep all three versions. Which x values should you see?

::: details Show the reasoning
The x values are **3, 8, 10**. Each call takes a value and returns the next value. When records contain shared nested objects, check whether an update accidentally mutates something an older version still references.
:::

## Treat zero as a valid answer

Run the division example with numerator zero and denominator two, then with denominator zero. How should the caller distinguish the outcomes?

::: details Show the reasoning
The first is a successful **0**; the second is **no result**. Use an explicit status, optional value, `Maybe`, `is None`, or a tagged union. A truthiness check alone loses the distinction in Python and JavaScript.
:::

## Trace a recursive call

Trace the gcd example for `(21, 14)`, and explain why it terminates. Rewrite it as a loop if your language supports mutation.

::: details Show the reasoning
The pairs are `(21, 14)`, `(14, 7)`, and `(7, 0)`, so the result is **7**. For nonnegative inputs and positive b, the remainder is smaller than b. A loop keeps replacing the pair with `(b, a % b)` until b is zero. Make the replacement simultaneous or save the old values first.
:::

## A small project

Summarize a collection of transactions: keep accepted transactions, convert each amount to integer cents, then compute the total. Keep parsing and printing at the boundary. Specify empty input, rejected transactions, invalid amounts, rounding, and overflow behavior. Add a few hand-calculated cases before optimizing the traversal.
