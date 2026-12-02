# Time points, durations, and calendars

A duration measures elapsed units; a time_point locates an instant relative to a clock.

## `<chrono>` {#header-chrono}

Include `#include <chrono>` directly when using its declarations. Introduced in C++11.

## `<ratio>` {#header-ratio}

Include `#include <ratio>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::chrono::duration` | Count paired with a compile-time tick period. |
| `std::chrono::duration_cast` | Explicit conversion between duration units; integral conversions truncate. |
| `std::chrono::steady_clock` | Monotonic clock suitable for measuring intervals. |
| `std::chrono::system_clock` | Wall-clock time that can be adjusted; use for civil timestamps. |
| `std::chrono::year_month_day` | Civil calendar value; check ok() before treating fields as a valid date. |
| `std::chrono::sys_days` | Day-resolution system-clock time point. |
| `std::chrono::zoned_time` | Time point associated with a time zone; requires library/time-zone data support. |
| `std::ratio` | Compile-time rational numbers used to express periods. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [duration.cpp]
#include <cassert>
#include <chrono>
int main() {
    using namespace std::chrono_literals;
    const auto elapsed = 2s + 500ms;
    assert(std::chrono::duration_cast<std::chrono::milliseconds>(elapsed).count() == 2500);
    assert(std::chrono::duration_cast<std::chrono::seconds>(elapsed).count() == 2);
}
```

## Use it another way

```cpp [calendar.cpp]
#include <cassert>
#include <chrono>
int main() {
    using namespace std::chrono;
    const year_month_day date = year{2024}/February/29;
    assert(date.ok());
    const sys_days day{date};
    const year_month_day next{day + days{1}};
    assert(next == year{2024}/March/1);
}
```

## Contracts, cost, and pitfalls

Never subtract time points from unrelated clocks. steady_clock is for elapsed time; system_clock can jump. Check for duration overflow before converting extreme counts. Civil months/years do not all have the same number of days. Time zones and UTC/leap-second facilities depend on libstdc++ support and installed data; do not assume -std=c++20 alone supplies them. Benchmarks require repeated measurements and control of optimizer effects.

## See also

[thread sleeps](/library/thread) · [formatting](/library/format) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
