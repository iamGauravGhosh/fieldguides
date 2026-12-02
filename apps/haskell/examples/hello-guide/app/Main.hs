module Main where

import Guide.Greeting (greeting)

main :: IO ()
main = putStrLn (greeting "Ada")
