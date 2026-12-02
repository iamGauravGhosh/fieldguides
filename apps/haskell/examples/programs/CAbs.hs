{-# LANGUAGE ForeignFunctionInterface #-}
module Main where

import Foreign.C.Types (CInt(..))

foreign import ccall unsafe "stdlib.h abs" c_abs :: CInt -> CInt

main :: IO ()
main = print (c_abs (-7))
