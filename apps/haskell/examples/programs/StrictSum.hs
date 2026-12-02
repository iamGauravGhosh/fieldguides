{-# LANGUAGE BangPatterns #-}
module Main where

strictSum :: [Integer] -> Integer
strictSum = go 0
  where
    go !total [] = total
    go !total (x:xs) = go (total + x) xs

main :: IO ()
main = print (strictSum [1..100])
