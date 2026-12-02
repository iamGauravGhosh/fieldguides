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
