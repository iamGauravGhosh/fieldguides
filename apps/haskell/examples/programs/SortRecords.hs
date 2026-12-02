module Main where

import Data.List (sortBy)
import Data.Ord (comparing)

data Person = Person { name :: String, age :: Int }
  deriving (Eq, Show)

people :: [Person]
people = [Person "Ada" 36, Person "Grace" 85, Person "Alan" 41]

main :: IO ()
main = do
  print (map name (sortBy (comparing age) people))
  print (map name (sortBy (flip (comparing age)) people))
  print (map name (sortBy (comparing (\p -> (age p, name p))) people))
