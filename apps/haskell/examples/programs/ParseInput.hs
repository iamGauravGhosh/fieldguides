module Main where

import Text.Read (readMaybe)

parseCount :: String -> Either String Integer
parseCount input = case readMaybe input of
  Nothing -> Left "Enter a whole number."
  Just n
    | n <= 0 -> Left "Count must be positive."
    | n > 1000 -> Left "Count must be at most 1000."
    | otherwise -> Right n

main :: IO ()
main = do
  putStrLn "How many?"
  input <- getLine
  case parseCount input of
    Left problem -> putStrLn problem
    Right n -> putStrLn ("Accepted " ++ show n)
