# `<time.h>` — Dates & time

**Available since C90.** Work with calendar time, broken-down dates, elapsed processor time, and formatted time strings.

## Format the current UTC date

```c [date.c]
#include <stdio.h>
#include <time.h>

int main(void)
{
    time_t now = time(NULL);
    if (now == (time_t)-1) return 1;
    struct tm *utc = gmtime(&now);
    if (!utc) return 1;
    char text[64];
    if (strftime(text, sizeof text, "%Y-%m-%d %H:%M:%S UTC", utc) == 0) return 1;
    puts(text);
    return 0;
}
```

Output changes with the current time. Formatting in UTC avoids local DST ambiguity. Standard C99 has no portable monotonic clock or sleep API; POSIX `clock_gettime` and `nanosleep` are separate interfaces, not GCC language features.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `time`, `difftime`, `time_t` | C90 | Obtain calendar time and compute a difference in seconds. |
| `clock`, `clock_t`, `CLOCKS_PER_SEC` | C90 | Measure processor time used by the program. |
| `gmtime`, `localtime`, `tm` | C90 | Convert calendar time to UTC or local broken-down fields. |
| `mktime` | C90 | Convert and normalize local broken-down time. |
| `asctime`, `ctime` | C90 | Produce fixed-layout human-readable time strings. |
| `strftime` | C90 | Format a struct tm into caller storage. |
| `timespec_get`, `timespec`, `TIME_UTC` | C11 | Obtain a time point at a supported base with nanosecond fields. |
| `timespec_getres`, `gmtime_r`, `localtime_r` | C23 | Query a time base's resolution or convert into caller-owned broken-down storage. |
| `size_t`, `NULL` | C90 | Shared size and null-pointer definitions. |

### `time`, `difftime`, `time_t` {#ref-time}

Obtain calendar time and compute a difference in seconds. time returns `(time_t)-1` when unavailable; it optionally stores the same result through a non-NULL pointer. time_t's representation is unspecified: do not assume it is an integer Unix timestamp. difftime gives the elapsed difference as double rather than relying on time_t subtraction.

### `clock`, `clock_t`, `CLOCKS_PER_SEC` {#ref-clock}

Measure processor time used by the program. clock returns `(clock_t)-1` when unavailable. Divide a representable difference by CLOCKS_PER_SEC to obtain seconds. This is CPU time, not necessarily wall time, and wraparound/range limits matter for long runs.

### `gmtime`, `localtime`, `tm` {#ref-gmtime}

Convert calendar time to UTC or local broken-down fields. Return a pointer to shared implementation storage, or NULL on failure. Copy the struct if you need it to survive later calls. tm_year counts years since 1900; tm_mon is 0–11. These traditional interfaces complicate concurrent use.

### `mktime` {#ref-mktime}

Convert and normalize local broken-down time. Returns a time_t or `(time_t)-1` if not representable, and may normalize/update fields. Set tm_isdst to -1 to request DST determination when constructing a local date. Ambiguous/nonexistent local times require a deliberate application policy.

### `asctime`, `ctime` {#ref-asctime}

Produce fixed-layout human-readable time strings. Return borrowed storage and include a newline on successful formatting. They are poor choices for robust formatting and are deprecated in C23. Prefer strftime with explicit storage and format.

### `strftime` {#ref-strftime}

Format a struct tm into caller storage. Returns characters stored excluding the terminator; zero means insufficient space or another case where no characters were produced, so interpret with the format in mind. Locale affects names. C99 adds several specifiers including `%F` and `%T`; ISO C99 does not standardize `%z` identically on every older implementation.

### `timespec_get`, `timespec`, `TIME_UTC` {#ref-timespec-get}

Obtain a time point at a supported base with nanosecond fields. timespec_get returns the requested base on success or zero on failure. TIME_UTC is calendar-based, not guaranteed monotonic; do not use it to assume elapsed durations cannot go backward.

### `timespec_getres`, `gmtime_r`, `localtime_r` {#ref-timespec-getres}

Query a time base's resolution or convert into caller-owned broken-down storage. timespec_getres returns the base on success/zero on failure. gmtime_r/localtime_r return the supplied struct pointer or NULL. These conversion names existed in POSIX before becoming ISO C23 facilities; availability still depends on the library and feature settings.

### `size_t`, `NULL` {#ref-size-t}

Shared size and null-pointer definitions. Check formatting capacities in bytes for strftime. For wide formatted time, use wcsftime in wchar.h.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
