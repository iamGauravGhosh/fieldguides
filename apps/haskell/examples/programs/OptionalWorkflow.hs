module Main where

users :: [(Int, String)]
users = [(1, "Ada"), (2, "Grace")]

emails :: [(String, String)]
emails = [("Ada", "ada@example.test")]

emailFor :: Int -> Maybe String
emailFor userId = do
  userName <- lookup userId users
  lookup userName emails

main :: IO ()
main = do
  print (emailFor 1)
  print (emailFor 2)
  print (emailFor 99)
  print ((,) <$> lookup 1 users <*> lookup 2 users)
