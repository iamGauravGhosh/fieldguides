# `<wctype.h>` — Wide classification

**Available since C95.** Classify and case-convert wide character values using locale-aware operations.

## Named character classes

```c [wide-class.c]
#include <stdio.h>
#include <wctype.h>

int main(void)
{
    wctype_t digits = wctype("digit");
    if (digits == 0) return 1;
    printf("digit=%d lower=%d\n", iswctype(L'7', digits) != 0,
           towlower(L'A') == L'a');
    return 0;
}
```

Output in the initial C locale: `digit=1 lower=1`. Use `<ctype.h>` for bytes and `<wctype.h>` for wide values; the two domains are not interchangeable.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `iswalnum`, `iswalpha`, `iswcntrl`, `iswdigit`, `iswgraph`, `iswlower`, `iswprint`, `iswpunct`, `iswspace`, `iswupper`, `iswxdigit` | C95 | Wide counterparts of byte character-class predicates. |
| `iswblank` | C99 | Classify wide blank characters. |
| `towlower`, `towupper` | C95 | Convert one wide character to lower/uppercase when possible. |
| `wctype`, `iswctype`, `wctype_t` | C95 | Look up a named class and test membership. |
| `wctrans`, `towctrans`, `wctrans_t` | C95 | Look up and apply a named wide-character transformation. |
| `WEOF`, `wint_t` | C95 | Wide input sentinel and the type that can hold it. |

### `iswalnum`, `iswalpha`, `iswcntrl`, `iswdigit`, `iswgraph`, `iswlower`, `iswprint`, `iswpunct`, `iswspace`, `iswupper`, `iswxdigit` {#ref-iswalnum}

Wide counterparts of byte character-class predicates. Accept a valid wide character value or WEOF and return zero/nonzero. Do not apply the unsigned-char cast rule from ctype to a wide value; use the correct wide-character domain.

### `iswblank` {#ref-iswblank}

Classify wide blank characters. Returns nonzero for the class selected by the current locale, zero otherwise. Newlines belong to whitespace but not ordinary blanks.

### `towlower`, `towupper` {#ref-towlower}

Convert one wide character to lower/uppercase when possible. Return the transformed or unchanged value. A single-character mapping cannot implement all Unicode case-folding or language-specific multi-character expansions.

### `wctype`, `iswctype`, `wctype_t` {#ref-wctype}

Look up a named class and test membership. wctype returns a descriptor or zero for an unsupported name; iswctype returns zero/nonzero for a valid descriptor. Standard names include alpha, digit, space, and their documented siblings; blank is added with C99. Descriptors depend on LC_CTYPE and should be reacquired after locale changes.

### `wctrans`, `towctrans`, `wctrans_t` {#ref-wctrans}

Look up and apply a named wide-character transformation. wctrans returns a descriptor or zero; standard names include tolower and toupper. Use a valid descriptor with towctrans. Do not assume descriptors are portable across locales or implementations.

### `WEOF`, `wint_t` {#ref-weof}

Wide input sentinel and the type that can hold it. Do not store a wide input result in wchar_t before comparing with WEOF. Header definitions supplement the wide I/O facilities in wchar.h.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
