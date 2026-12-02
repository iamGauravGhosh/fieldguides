module Main where

import Guide.Stats (average)

main :: IO ()
main = do
  print (average [10, 20, 30])
  print (average [])
