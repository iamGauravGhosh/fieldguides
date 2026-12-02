module Main where

import System.IO (Handle, IOMode(ReadMode), hGetLine, hIsEOF, withFile)
import System.IO.Error (tryIOError)
import System.Exit (exitFailure)

summarize :: Handle -> IO (Integer, Integer)
summarize handle = go 0 0
  where
    go lineCount wordCount = do
      done <- hIsEOF handle
      if done
        then pure (lineCount, wordCount)
        else do
          line <- hGetLine handle
          let nextLines = lineCount + 1
              nextWords = wordCount + toInteger (length (words line))
          nextLines `seq` nextWords `seq` go nextLines nextWords

main :: IO ()
main = do
  result <- tryIOError (withFile "sample.txt" ReadMode summarize)
  case result of
    Left problem -> do
      putStrLn ("Cannot summarize: " ++ show problem)
      exitFailure
    Right (lineCount, wordCount) ->
      putStrLn (show lineCount ++ " lines, " ++ show wordCount ++ " words")
