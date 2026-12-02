# Beyond the Report: common GHC packages

These packages solve common practical problems, but they are not all Haskell 2010's standard library or part of base. Declare each package you directly import in the relevant Cabal component.

| Need | Package and modules | Practical guidance |
| --- | --- | --- |
| Packed Unicode text | `text`: Data.Text, Data.Text.IO | Choose an encoding at byte boundaries; code points are not grapheme clusters. |
| Packed bytes | `bytestring`: Data.ByteString | Use binary APIs for binary formats, not String text IO. |
| Key/value tables and sets | `containers`: Data.Map.Strict, Data.Set | Use qualified imports; map lookups return Maybe. |
| Filesystem operations | `directory`, `filepath` | Join paths with filepath; attempt operations and handle errors instead of assuming a prior check makes them safe. |
| Time and dates | `time`: Data.Time | Distinguish UTC instants, local time, and calendar durations. |
| Arrays | `array`: Data.Array | Report-standard module, separate modern package. |
| Strict evaluation | `deepseq`: Control.DeepSeq | NFData can force nested structure; apply only where evaluated results are required. |
| Managed concurrency | `async`, `stm` | Structure worker lifetime and transaction boundaries. |
| Property tests | `QuickCheck`, `hedgehog` | Generate inputs, shrink failures, and pair properties with concrete boundary cases. |

## A map fragment

```haskell
import qualified Data.Map.Strict as Map

ages :: Map.Map String Int
ages = Map.fromList [("Ada",36),("Grace",85)]

adaAge :: Maybe Int
adaAge = Map.lookup "Ada" ages
```

`adaAge` is Just 36. This fragment needs `containers` in build-depends; it is not a base-only example. fromList keeps the last value for repeated keys, unlike association-list lookup which finds the first. Strict Map forces stored values to WHNF, not full normal form.

Start with the standard library when it fits. Add a package to solve a demonstrated need, and consult its version-matched Haddock for the full API. The curated references in this Fieldguide do not claim exhaustive coverage of these packages.
