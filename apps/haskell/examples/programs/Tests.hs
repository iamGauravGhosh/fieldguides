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
