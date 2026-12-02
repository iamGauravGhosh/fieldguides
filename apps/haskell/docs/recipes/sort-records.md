# Sort records in more than one useful order

Give fields names and state the ordering policy explicitly. sortBy is stable: records equal under the comparison keep their original relative order.

```haskell [SortRecords.hs]
module Main where

import Data.List (sortBy)
import Data.Ord (comparing)

data Person = Person { name :: String, age :: Int }
  deriving (Eq, Show)

people :: [Person]
people = [Person "Ada" 36, Person "Grace" 85, Person "Alan" 41]

main :: IO ()
main = do
  print (map name (sortBy (comparing age) people))
  print (map name (sortBy (flip (comparing age)) people))
  print (map name (sortBy (comparing (\p -> (age p, name p))) people))
```

Expected output:

```text
["Ada","Alan","Grace"]
["Grace","Alan","Ada"]
["Ada","Alan","Grace"]
```

The first sorts ascending by age; `flip` reverses the comparison for descending age. The tuple key orders by age first and then name. The names are lexicographically compared by Char ordering, not locale-specific collation.

For expensive keys, modern Data.List.sortOn caches the keys rather than recalculating them during comparisons. For a simple small key, comparing is clear. Sorting needs finite input and approximately O(n log n) comparisons; it cannot stream the first result without examining the input.

Do not derive Ord merely because the type can: derived record order follows constructor fields, which may not match a domain rule. Test ties, empty input, and records with identical fields.
