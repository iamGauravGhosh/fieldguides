# Haskell library reference

Choose a module by purpose, then read its operation families, examples, and failure cases. Use [the symbol browser](./symbols) when you already know a name, or [the numeric reference](./numbers) for numeric class methods.

**Report modules** means the module appears in Haskell 2010. Current GHC may supply more exports or more general signatures. **Modern base** marks additional modules used in everyday GHC programs. [Other packages](./ecosystem) are documented separately.

<HaskellExplorer modules />

## A useful starting set

| You want to… | Read |
| --- | --- |
| Transform, filter, or combine lists | [Prelude](./prelude), [Data.List](./data-list) |
| Handle missing values or errors | [Data.Maybe](./data-maybe), [Data.Either](./data-either), [Text.Read](./text-read) |
| Classify or change characters | [Data.Char](./data-char) |
| Compute with bounded or exact numbers | [Numbers](./numbers), [Data.Int](./data-int), [Data.Word](./data-word), [Data.Ratio](./data-ratio) |
| Use indexed immutable storage | [Data.Array](./data-array), [Data.Ix](./data-ix) |
| Read files and arguments | [System.IO](./system-io), [System.Environment](./system-environment) |
| Sequence or traverse computations | [Control.Monad](./control-monad), [Traversable](./data-traversable) |
| Call a C library safely | [FFI language guide](/language/ffi), [Foreign](./foreign) |

The Report inventory is included in every standard module guide, including historical names. Not every historical export remains available from the same modern module; consult the version notes before copying it into new code.
