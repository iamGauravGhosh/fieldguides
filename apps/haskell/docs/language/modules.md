# Modules, exports, and abstraction

A module names a set of declarations and controls which ones callers can use. Imports bring names into scope; they do not copy source text.

```haskell
module User (User, makeUser, userName) where

newtype User = User { userName :: String }
  deriving (Eq, Show)

makeUser :: String -> Maybe User
makeUser "" = Nothing
makeUser name = Just (User name)
```

This module fragment exports the type `User` without its constructor. Callers must use `makeUser`, which rejects empty names. Exporting `User(..)` would expose the constructor and permit bypassing that check.

## Import styles

```haskell
import Data.List (sort, intercalate)
import qualified Data.Map.Strict as Map
import Prelude hiding (lookup)
```

These are import fragments; `Data.Map.Strict` comes from `containers`. `Map.lookup key table` makes the origin clear and avoids clashes. `hiding` imports everything except the named items. Use explicit imports for a stable small interface; use a qualified import for a large API.

A module implicitly imports Prelude unless an explicit Prelude import or extension changes that behavior. Instances are imported with their modules even if the instance methods are not explicitly named in an import list. Export lists should include types mentioned in your public signatures, either directly or through other public modules.

Module names are hierarchical, e.g. `Guide.User`; paths under a source root use `Guide/User.hs`. Cabal distinguishes public library modules, private modules, and executable modules. See [multiple modules](../learn/multiple-modules).
