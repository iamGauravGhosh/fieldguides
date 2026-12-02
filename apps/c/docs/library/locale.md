# `<locale.h>` — Locales

**Available since C90.** Select conventions for character classes, numeric formatting, monetary data, and text collation.

## Opt into the user's environment

```c [locale.c]
#include <locale.h>
#include <stdio.h>

int main(void)
{
    if (setlocale(LC_ALL, "") == NULL) {
        fputs("Requested locale unavailable; keeping C locale\n", stderr);
    }
    const struct lconv *conventions = localeconv();
    printf("decimal separator: %s\n", conventions->decimal_point);
    return 0;
}
```

Typical English-locale output is `decimal separator: .`; other locales differ. Locale changes are global in ISO C99 and can affect unrelated parsing/formatting. Machine-readable formats should specify and preserve their own conventions. Concurrent locale changes require platform-specific care.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `setlocale`, `LC_ALL`, `LC_COLLATE`, `LC_CTYPE`, `LC_MONETARY`, `LC_NUMERIC`, `LC_TIME` | C90 | Query or change a locale category. |
| `localeconv`, `lconv` | C90 | Read numeric and monetary formatting conventions. |

### `setlocale`, `LC_ALL`, `LC_COLLATE`, `LC_CTYPE`, `LC_MONETARY`, `LC_NUMERIC`, `LC_TIME` {#ref-setlocale}

Query or change a locale category. setlocale returns a pointer to implementation-managed descriptive storage, or NULL if the request fails. Passing NULL queries without changing. Passing an empty string requests the implementation's environment-selected locale. The initial locale is C. Locale names beyond C are not universally portable.

### `localeconv`, `lconv` {#ref-localeconv}

Read numeric and monetary formatting conventions. localeconv returns a pointer to a struct lconv; do not modify/free it. Fields include decimal_point, thousands_sep, grouping, currency_symbol, monetary separators/signs, and digit-placement indicators. CHAR_MAX can mark unavailable numeric fields.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
