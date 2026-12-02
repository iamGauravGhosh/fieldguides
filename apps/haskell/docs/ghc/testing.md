# Test behavior, including the boundaries

Pure functions make small tests straightforward. Start with concrete cases and expected results; test errors and empty input as deliberately as success.

```haskell [Tests.hs]
module Main where

import Control.Monad (unless)
import System.Exit (exitFailure)
import Text.Read (readMaybe)

check :: String -> Bool -> IO ()
check label ok = unless ok $ do
  putStrLn ("FAIL: " ++ label)
  exitFailure

main :: IO ()
main = do
  check "valid" ((readMaybe "42" :: Maybe Int) == Just 42)
  check "invalid" ((readMaybe "oops" :: Maybe Int) == Nothing)
  check "empty" ((readMaybe "" :: Maybe Int) == Nothing)
  check "trailing garbage" ((readMaybe "42x" :: Maybe Int) == Nothing)
  putStrLn "All checks passed"
```

Output is `All checks passed`; a failed condition exits unsuccessfully. A real application should test its own parser, not only the library function used here to demonstrate the harness.

## Properties and integration

A property states a relationship, such as `reverse (reverse xs) == xs` for finite lists. QuickCheck and Hedgehog are separate packages that generate inputs and shrink failures. A property can be wrong or too weak; combine it with explicit edge cases.

For IO, test observable behavior in a temporary directory and close resources. Keep pure parsing separate from file operations so most cases do not need real files. Golden tests compare expected output, but avoid asserting unstable details such as exception wording or machine-specific paths.

Compiler warnings and `-fno-code` find syntax/type errors. They do not execute code, establish resource safety, or prove expected output. CI should compile and execute representative examples across supported GHC versions.
