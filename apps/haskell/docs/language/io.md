# IO and do notation

`IO a` is an action which can interact with the outside world and produce an `a`. Pure code can build an action; the runtime executes the action selected by `main`.

```haskell [Echo.hs]
module Main where

main :: IO ()
main = do
  putStrLn "Say something:"
  line <- getLine
  let loud = map emphasize line
  putStrLn loud
  where
    emphasize 'a' = 'A'
    emphasize c = c
```

Entering `haskell` prints `hAskell` after the prompt. `<-` extracts an action's result within the sequence. `let` names a pure expression and has no `in` inside a `do` block. The final statement must be an action.

## Return a value from an action

`pure 3 :: IO Int` is an action yielding `3`. It does not print it. `return` is an older spelling of the same idea in monadic code; it does not exit early like a return statement in C. `>>` sequences actions while ignoring the first result; `>>=` passes that result to the next function.

`do` works for other monads too; it is notation for sequencing, not syntax that automatically means IO. For lists it combines choices; for `Maybe` it stops at `Nothing`.

## Avoid leaking effects into pure APIs

Use `String -> Either Error Value` to parse, then an IO function to read and display. You cannot generally turn `IO a` into a pure `a`. Avoid `unsafePerformIO` as a way around this boundary.

Use `traverse` or `mapM` to run an action for each element and collect results; `traverse_` or `mapM_` when results are irrelevant. EOF, file permissions, and malformed encodings can produce exceptions; [System.IO](../library/system-io) explains resource handling.
