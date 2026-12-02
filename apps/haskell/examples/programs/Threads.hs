module Main where

import Control.Concurrent (forkIO, newEmptyMVar, putMVar, takeMVar)

main :: IO ()
main = do
  result <- newEmptyMVar
  _ <- forkIO (putMVar result (sum [1..100] :: Integer))
  total <- takeMVar result
  print total
