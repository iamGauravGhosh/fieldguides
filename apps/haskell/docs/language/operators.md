# Operators and precedence

Operators are functions written between operands. Put an operator in parentheses to use it as a normal function; put an ordinary two-argument function in backticks to use it infix.

```text [GHCi transcript]
ghci> (+) 3 4
7
ghci> 17 `div` 5
3
ghci> map (10 -) [1, 2, 3]
[9,8,7]
ghci> map (/ 2) [2, 4, 6]
[1.0,2.0,3.0]
```

`(10 -)` subtracts from ten. `(- 10)` is parsed as negation, not a subtraction section; use `subtract 10` to subtract ten from an argument.

## Common families

| Operators | Meaning | Pitfall |
| --- | --- | --- |
| `+ - * /` | Arithmetic | `/` needs `Fractional`; `div` or `quot` handles integers. |
| `^ ^^ **` | Powers | Integral nonnegative exponent / integral exponent / floating exponent. |
| `== /= < <= > >=` | Equality and ordering | NaN does not behave like ordinary ordered numbers. |
| `&& || not` | Boolean logic | `&&` and `||` short circuit. |
| `: ++` | Prepend one item / join lists | `:` needs one item on the left; `++` needs a list. |
| `. $` | Function composition / low precedence application | `f . g` is a function; `f $ x` is a result. |
| `<$> <*> >>= >>` | Map, apply, sequence | The context determines what the operation does. |

## Fixity

Application binds most tightly. `.` has precedence 9; `*` 7; `+` 6; `:` and `++` 5; comparisons 4; `&&` 3; `||` 2; `>>=` 1; `$` 0. A custom operator can declare `infixl`, `infixr`, or `infix` followed by precedence 0–9. Undeclared operators default to `infixl 9`.

Prefer parentheses where readers might hesitate. `print $ sum $ map (* 2) [1,2,3]` prints `12`; `print (sum (map (* 2) [1,2,3]))` makes the same structure visible to a novice.
