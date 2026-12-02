# Parse and validate input

Parsing asks “is this a value of this type?” Validation asks “is it allowed here?” Keep them separate so the error message explains what went wrong.

```haskell [ParseInput.hs]
module Main where

import Text.Read (readMaybe)

parseCount :: String -> Either String Integer
parseCount input = case readMaybe input of
  Nothing -> Left "Enter a whole number."
  Just n
    | n <= 0 -> Left "Count must be positive."
    | n > 1000 -> Left "Count must be at most 1000."
    | otherwise -> Right n

main :: IO ()
main = do
  putStrLn "How many?"
  input <- getLine
  case parseCount input of
    Left problem -> putStrLn problem
    Right n -> putStrLn ("Accepted " ++ show n)
```

## Try different inputs

| Input | Result after the prompt |
| --- | --- |
| `12` | `Accepted 12` |
| `0` | `Count must be positive.` |
| `1001` | `Count must be at most 1000.` |
| `twelve` or `12x` | `Enter a whole number.` |
| Empty line | `Enter a whole number.` |

Run with `runghc ParseInput.hs`. Integer avoids fixed-width conversion overflow while validating. For a type such as Word8, parse a larger Integer first and check bounds before narrowing. Read syntax is Haskell syntax: it may accept more lexical forms than your external protocol allows.

## Three useful variations

For an optional result use `readMaybe input :: Maybe Integer`. For a list, use `traverse readMaybe ["1","2"] :: Maybe [Integer]`, giving Just [1,2]; one malformed item gives Nothing. For dependent validation, use Either's `do` notation so each step can return a useful Left.

A retrying interface can call an input action again after Left. Bound retries or design cancellation for a real CLI, and handle EOF with IO error handling rather than retrying forever. Avoid `read`/`readLn` for unchecked input.
