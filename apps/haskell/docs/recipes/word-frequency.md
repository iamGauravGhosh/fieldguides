# Count word occurrences with standard list tools

This small recipe uses only base and a sort/group pipeline. It is appropriate for modest input and shows how several pure steps compose.

```haskell [WordFrequency.hs]
module Main where

import Data.Char (toLower)
import Data.List (group, sort)

frequencies :: String -> [(String, Int)]
frequencies text = map countGroup (group (sort (words (map toLower text))))
  where
    countGroup [] = ("", 0)
    countGroup xs@(word:_) = (word, length xs)

main :: IO ()
main = print (frequencies "Haskell is fun Haskell is clear")
```

Expected output:

```text
[("clear",1),("fun",1),("haskell",2),("is",2)]
```

Empty input returns `[]`. Sorting places equal words next to each other; group only merges adjacent equals. The empty pattern is handled explicitly even though group produces nonempty groups, so the helper remains total if reused.

This policy keeps punctuation: `"fun!"` and `"fun"` differ. Char-based toLower is not full Unicode case folding. Decide whether case, punctuation, normalization, and locale should affect word identity.

For a larger streaming counter, use `Data.Map.Strict` from the separate containers package with insertWith (+). A strict map avoids leaving each count as a long chain of additions, but does not deeply force every nested value. The [ecosystem guide](/library/ecosystem) explains package choices without calling them all standard.
