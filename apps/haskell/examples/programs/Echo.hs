module Main where

main :: IO ()
main = do
  putStrLn "Say something:"
  line <- getLine
  let loud = map emphasize line
  putStrLn loud
  where
    emphasize 'a' = 'A'
    emphasize c = c
