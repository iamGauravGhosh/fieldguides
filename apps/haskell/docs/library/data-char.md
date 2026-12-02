# Data.Char

Classify Unicode characters, convert case, and convert between code points and characters.

**Scope:** Haskell 2010. **Package:** `base`.

A Char is a code point, not an encoded byte and not necessarily a complete visible grapheme. String is a list of Char. Character classification is not a complete text normalization or identifier policy.

## Import and explore

```haskell
import Data.Char
```

This is an import fragment. In GHCi use `:browse Data.Char` to see your installed version. Examples below assume this import and Prelude.

## isAlpha, isAlphaNum, isLetter, isMark, isNumber {#entry-1}

```haskell
isAlpha, isAlphaNum, isLetter, isMark, isNumber :: Char -> Bool
```

Recognize Unicode letters, letters/numbers, combining marks, and number categories.

For example, `isAlpha 'λ'` gives `True`.

A character classified as a number is not necessarily an ASCII digit accepted by digitToInt.

## isDigit, isOctDigit, isHexDigit {#entry-2}

```haskell
isDigit, isOctDigit, isHexDigit :: Char -> Bool
```

Test ASCII decimal, octal, or hexadecimal digit syntax.

For example, `isHexDigit 'f'` gives `True`.

isDigit accepts ASCII 0–9; use Unicode categories for broader numeric classification.

## isSpace, isControl, isPrint, isPunctuation, isSymbol, isSeparator {#entry-3}

```haskell
isSpace, isControl, isPrint :: Char -> Bool
```

Test whitespace, controls, printable code points, and general Unicode category families.

For example, `isSpace '\n'` gives `True`.

Whitespace and separator categories are not identical; newline is whitespace but a control character.

## isLower, isUpper, isAscii, isLatin1, isAsciiUpper, isAsciiLower {#entry-4}

```haskell
isLower, isUpper, isAscii, isLatin1 :: Char -> Bool
```

Test case properties and code-point ranges.

For example, `isAscii 'λ'` gives `False`.

Locale and whole-text case folding require more than a Char predicate.

## toLower, toUpper, toTitle {#entry-5}

```haskell
toLower, toUpper, toTitle :: Char -> Char
```

Perform one-code-point case conversion.

For example, `map toUpper "hello"` gives `"HELLO"`.

A Char-to-Char function cannot express case mappings that expand to multiple code points.

## ord, chr {#entry-6}

```haskell
ord :: Char -> Int; chr :: Int -> Char
```

Convert a code point to an integer or back.

For example, `ord 'A'` gives `65`.

chr is partial outside the supported Char range. It does not encode UTF-8 bytes.

## digitToInt, intToDigit {#entry-7}

```haskell
digitToInt :: Char -> Int; intToDigit :: Int -> Char
```

Convert ASCII hexadecimal digits and values 0–15.

For example, `digitToInt 'F'` gives `15`.

digitToInt fails outside ASCII hex syntax; intToDigit fails outside 0–15.

## GeneralCategory, generalCategory {#entry-8}

```haskell
generalCategory :: Char -> GeneralCategory
```

Return a detailed Unicode category such as UppercaseLetter, NonSpacingMark, or DecimalNumber.

For example, `generalCategory 'A'` gives `UppercaseLetter`.

Category assignments follow the Unicode data version in your base library.

## showLitChar, lexLitChar, readLitChar {#entry-9}

```haskell
showLitChar :: Char -> ShowS; readLitChar :: ReadS Char
```

Render or parse escaped Haskell character syntax; lexLitChar identifies a literal fragment.

For example, `showLitChar '\n' ""` gives `"\\n"`.

These are syntax helpers, not general string escaping for JSON, HTML, or shell commands.

## Usage and best practices

Use ASCII-specific predicates for an ASCII protocol and Unicode-aware tools for human text. Do not sanitize untrusted input by assuming every numeric or printable character is suitable in the destination format.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Char` · `ClosePunctuation` · `ConnectorPunctuation` · `Control` · `CurrencySymbol` · `DashPunctuation` · `DecimalNumber` · `EnclosingMark` · `FinalQuote` · `Format` · `GeneralCategory` · `InitialQuote` · `LetterNumber` · `LineSeparator` · `LowercaseLetter` · `MathSymbol` · `ModifierLetter` · `ModifierSymbol` · `NonSpacingMark` · `NotAssigned` · `OpenPunctuation` · `OtherLetter` · `OtherNumber` · `OtherPunctuation` · `OtherSymbol` · `ParagraphSeparator` · `PrivateUse` · `Space` · `SpacingCombiningMark` · `String` · `Surrogate` · `TitlecaseLetter` · `UppercaseLetter` · `chr` · `digitToInt` · `generalCategory` · `intToDigit` · `isAlpha` · `isAlphaNum` · `isAscii` · `isAsciiLower` · `isAsciiUpper` · `isControl` · `isDigit` · `isHexDigit` · `isLatin1` · `isLetter` · `isLower` · `isMark` · `isNumber` · `isOctDigit` · `isPrint` · `isPunctuation` · `isSeparator` · `isSpace` · `isSymbol` · `isUpper` · `lexLitChar` · `ord` · `readLitChar` · `showLitChar` · `toLower` · `toTitle` · `toUpper`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch16.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
