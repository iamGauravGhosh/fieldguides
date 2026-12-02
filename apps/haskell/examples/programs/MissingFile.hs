module Main where

import System.IO (IOMode(ReadMode), withFile, hGetLine)
import System.IO.Error (tryIOError)

main :: IO ()
main = do
  result <- tryIOError (withFile "missing.txt" ReadMode hGetLine)
  case result of
    Left _ -> putStrLn "Could not read the first line"
    Right line -> putStrLn line
