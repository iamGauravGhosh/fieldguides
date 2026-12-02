# `<ctype.h>` — Character handling

**Available since C90.** Classify and change individual byte character values according to the current locale.

## Normalize text safely

```c [characters.c]
#include <ctype.h>
#include <stdio.h>

int main(void)
{
    char text[] = "Hello C99!";
    unsigned digits = 0;
    for (char *p = text; *p; ++p) {
        unsigned char byte = (unsigned char)*p;
        if (isdigit(byte)) ++digits;
        *p = (char)tolower(byte);
    }
    printf("%s (%u digits)\n", text, digits);
    return 0;
}
```

Output in the initial `C` locale: `hello c99! (2 digits)`. For input from `fgetc`, keep the result as `int` and test EOF before converting. For stored `char` values, convert to `unsigned char` before classification.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `isalnum`, `isalpha`, `iscntrl`, `isdigit`, `isgraph`, `islower`, `isprint`, `ispunct`, `isspace`, `isupper`, `isxdigit` | C90 | Test whether a byte is in a character class. |
| `isblank` | C99 | Test for a blank character such as space or horizontal tab. |
| `tolower`, `toupper` | C90 | Convert a byte to its lower/uppercase equivalent if one exists. |

### `isalnum`, `isalpha`, `iscntrl`, `isdigit`, `isgraph`, `islower`, `isprint`, `ispunct`, `isspace`, `isupper`, `isxdigit` {#ref-isalnum}

Test whether a byte is in a character class. Return nonzero for true and zero for false; nonzero need not equal 1. The argument must be EOF or a value representable as unsigned char. A negative signed char promoted to int can violate the contract.

### `isblank` {#ref-isblank}

Test for a blank character such as space or horizontal tab. Uses the same unsigned-char-or-EOF argument rule and nonzero/zero result convention. Do not confuse blanks with all whitespace: newlines are whitespace but not ordinary blanks.

### `tolower`, `toupper` {#ref-tolower}

Convert a byte to its lower/uppercase equivalent if one exists. Return the converted value or the original value. Use an unsigned-char conversion for possibly signed char input. These functions do not perform full Unicode case mapping and may be locale-dependent.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
