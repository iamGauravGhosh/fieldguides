# Summarize a file without leaking a handle

Read lines within the lifetime of the file handle. This version counts lines and words, and forces updated numeric totals before recursing.

```haskell [FileSummary.hs]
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
```

Create `sample.txt` containing:

```text
hello haskell
one more line
```

Running the program prints `2 lines, 5 words`. An empty file prints `0 lines, 0 words`. A final unterminated nonempty line still counts as a line. Missing/unreadable files produce a diagnostic and unsuccessful exit.

## Why this shape?

`withFile` closes the handle when the callback ends, including exceptions. `tryIOError` encloses consumption, so read errors during the loop are covered. Totals use Integer; the per-line length first uses Int. Space use is bounded by the largest line plus the totals, not the whole file, but an extremely long line still needs memory.

`hIsEOF` then `hGetLine` is suitable here for a regular file, not a synchronization protocol for concurrently changing streams. `words` defines whitespace-separated words, not language-aware word segmentation. Text decoding follows handle encoding defaults; for a file format specify the encoding or use an appropriate text/bytes library.
