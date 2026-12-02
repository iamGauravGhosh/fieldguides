module Main where

import Data.Char (toLower)
import Data.List (group, sort)

frequencies :: String -> [(String, Int)]
frequencies text = map countGroup (group (sort (words (map toLower text))))
  where
    countGroup [] = ("", 0)
    countGroup xs@(word:_) = (word, length xs)

main :: IO ()
main = print (frequencies "Haskell is fun Haskell is clear")
