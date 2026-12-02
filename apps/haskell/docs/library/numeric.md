# Numeric

Show and read numbers in selected bases or floating formats.

**Scope:** Haskell 2010. **Package:** `base`.

Many renderers return ShowS: a function receiving the text suffix. Apply `""` to obtain the finished string. Readers return candidate values plus unconsumed input.

## Import and explore

```haskell
import Numeric
```

This is an import fragment. In GHCi use `:browse Numeric` to see your installed version. Examples below assume this import and Prelude.

## showInt, showIntAtBase, showOct, showHex {#entry-1}

```haskell
showHex :: (Integral a, Show a) => a -> ShowS
```

Format nonnegative integers in decimal, octal, hexadecimal, or a supplied base.

For example, `showHex (255 :: Int) ""` gives `"ff"`.

Negative inputs are not accepted by these unsigned formatters; choose a sign policy explicitly. A showIntAtBase digit function must cover every digit in a base greater than one.

## readInt, readDec, readOct, readHex, readSigned {#entry-2}

```haskell
readHex :: (Eq a, Num a) => ReadS a
```

Parse a numeric prefix; readSigned adds optional sign handling around a reader.

For example, `readHex "ff!" :: [(Int,String)]` gives `[(255,"!")]`.

Check the remainder for whole-input validation. No parse is an empty candidate list.

## showEFloat, showFFloat, showGFloat, showFloat, showSigned {#entry-3}

```haskell
showFFloat :: RealFloat a => Maybe Int -> a -> ShowS
```

Render exponential, fixed, or selected floating notation; optionally specify precision.

For example, `showFFloat (Just 2) (3.5 :: Double) ""` gives `"3.50"`.

Formatting rounds display text; it does not make binary floating arithmetic exact.

## readFloat, lexDigits, floatToDigits {#entry-4}

```haskell
floatToDigits :: RealFloat a => Integer -> a -> ([Int],Int)
```

Parse/lex floating digits or inspect a radix-based digit representation.

For example, `lexDigits "123x"` gives `[("123","x")]`.

These are lower-level representation helpers. Prefer readMaybe for complete application input and explicit formats for protocols.

## Historical fromRat {#from-rat}

The Report includes `fromRat :: RealFloat a => Rational -> a` to convert an exact ratio to floating representation. Modern code normally uses the Fractional method `fromRational`, with a result annotation such as `fromRational (1 % 2) :: Double`, producing `0.5` after importing Data.Ratio. Converting to floating can round and is not reversible in general. Inspect installed Haddock before using historical exports.

## Usage and best practices

Pair a formatter with a specified external format rather than assuming every Show output is a stable protocol. All reader examples must account for leftover characters. Modern Numeric has additional operations; use version-matched Haddock for their exact contracts.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`floatToDigits` · `fromRat` · `lexDigits` · `readDec` · `readFloat` · `readHex` · `readInt` · `readOct` · `readSigned` · `showEFloat` · `showFFloat` · `showFloat` · `showGFloat` · `showHex` · `showInt` · `showIntAtBase` · `showOct` · `showSigned`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch38.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
