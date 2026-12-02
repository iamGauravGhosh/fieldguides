# Exceptions and resource safety

Expected invalid input usually belongs in `Maybe` or `Either`. Exceptions handle failures such as opening a missing file. Modern `Control.Exception` also supports cleanup and asynchronous exceptions.

```haskell [MissingFile.hs]
module Main where

import System.IO (IOMode(ReadMode), withFile, hGetLine)
import System.IO.Error (tryIOError)

main :: IO ()
main = do
  result <- tryIOError (withFile "missing.txt" ReadMode hGetLine)
  case result of
    Left _ -> putStrLn "Could not read the first line"
    Right line -> putStrLn line
```

When the file is absent, output is `Could not read the first line`. `tryIOError` catches IO errors, including end-of-file. It does not catch every possible exception. A real application should retain useful error context when reporting a failure.

## Lazy results can fail later

Catching `readFile path` alone does not necessarily catch errors encountered while its lazy result is consumed. Consume inside the handler/resource scope or use a strict API. `evaluate` forces WHNF in IO; use deep evaluation when the full nested value must be forced, with awareness of cost.

## Acquire, use, release

`bracket acquire release use` guarantees release when use exits normally or through an exception, assuming acquisition succeeds. `withFile` is the standard file-specific pattern. `finally` runs cleanup regardless of success; `onException` runs cleanup only on failure.

Avoid catching `SomeException` just to continue: that can swallow cancellation. Catch a specific exception type at an appropriate boundary. Concurrent code must consider asynchronous exceptions; masking and interruptible operations require deliberate design. See [concurrency](./concurrency).
