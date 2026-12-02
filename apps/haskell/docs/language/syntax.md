# Syntax, names, and layout

A Haskell source file contains declarations. Values and functions usually begin with lowercase letters; types, classes, and data constructors begin with uppercase letters. Names are case-sensitive. A trailing apostrophe is part of a name: `foldl'` and `foldl` are different functions.

## Application and indentation

```haskell
square :: Integer -> Integer
square n = n * n

message :: Integer -> String
message n =
  let result = square n
      label = "Squared: "
  in label ++ show result
```

This is a declaration fragment. `message 5` is `"Squared: 25"`. Function application uses spaces and binds more tightly than an infix operator: `square 2 + 1` is `5`; `square (2 + 1)` is `9`.

After `where`, `let`, `do`, and `of`, the first declaration or statement establishes a layout column. Siblings line up. A line indented further continues the preceding item. Use spaces consistently; tabs make visual alignment misleading. Explicit `{ ... ; ... }` syntax exists but is rarely clearer.

## Comments and literals

`--` starts a line comment when it is not part of a longer symbolic operator. `{- ... -}` is a nestable block comment. `{-# ... #-}` is a pragma, such as `{-# LANGUAGE Haskell2010 #-}`.

Characters use single quotes (`'a'`), strings double quotes (`"hi"`). Escapes include `\n`, `\t`, `\\`, and `\"`. Negative literals involve negation; use parentheses in calls such as `abs (-3)`. Lists use `[1, 2]`, tuples `(1, True)`, and unit `()`.

## Local bindings

Use `let ... in ...` inside an expression and `where` after a function equation. Local bindings are recursive and can refer to each other. `=` defines a binding; `==` compares values. A name shadows an outer binding rather than changing it. Literate Haskell `.lhs` is supported; in Bird style, code lines start with `>`.

Next: [operators](./operators), [functions](./functions).
