module Main where

import Control.Monad (unless)
import Guide.Greeting (greeting)
import System.Exit (exitFailure)

main :: IO ()
main = do
  unless (greeting "Ada" == "Hello, Ada!") exitFailure
  unless (greeting "" == "Hello, stranger!") exitFailure
  putStrLn "Greeting tests passed"
