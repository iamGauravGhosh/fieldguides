# Combine optional lookups

Use Maybe to express a lookup which might not find a value. Distinguish independent inputs from steps that depend on earlier results.

```haskell [OptionalWorkflow.hs]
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
```

Expected output:

```text
Just "ada@example.test"
Nothing
Nothing
Just ("Ada","Grace")
```

The email lookup needs the user name from the first lookup, so `do` expresses the dependency. The last line looks up two independent users, so Applicative combination is sufficient. `fmap length (emailFor 1)` transforms only the present email.

Both missing user and missing email become Nothing here. If callers need the difference, return `Either LookupError String` with distinct constructors. Association-list lookup is linear and returns the first duplicate key; a map is better when lookup size or uniqueness matters.
