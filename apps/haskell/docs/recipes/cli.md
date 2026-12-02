# A small command-line program

Validate the argument shape first, then parse its payload, then compute. Report usage failures to stderr with a nonzero status.

```haskell [Cli.hs]
module Main where

import System.Environment (getArgs)
import System.Exit (exitFailure)
import System.IO (hPutStrLn, stderr)
import Text.Read (readMaybe)

main :: IO ()
main = do
  args <- getArgs
  case args of
    [input] -> case readMaybe input :: Maybe Integer of
      Just n | n >= 0 && n <= 1000000 -> print (n * n)
      _ -> failUsage "Expected a whole number from 0 to 1000000."
    _ -> failUsage "Usage: square NUMBER"
  where
    failUsage message = do
      hPutStrLn stderr message
      exitFailure
```

After compiling as `square`, `./square 12` prints `144` and succeeds. `./square` writes `Usage: square NUMBER` to stderr and exits unsuccessfully. `./square -2` rejects the value. `./square 12 extra` rejects the argument shape.

The range limit is an application policy, not an Integer limitation. Shell quoting is applied before getArgs: `./square "12 13"` supplies one string which fails parsing, not two arguments.

For a larger tool, use an argument-parser package for options, subcommands, and generated help. Keep pure business functions separate from process exits so other callers can reuse them.
