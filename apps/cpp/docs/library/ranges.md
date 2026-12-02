# Ranges, views, and pipelines

Ranges expose a beginning and end. Views compose lightweight transformations, often evaluated only during iteration.

## `<ranges>` {#header-ranges}

Include `#include <ranges>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::ranges::range` | Concept for an object with a valid begin/end interface. |
| `std::views::filter` | Lazy selection using a predicate; does not create a new container. |
| `std::views::transform` | Lazy mapping through a callable. |
| `std::views::iota` | Generate increasing values; bound or limit unbounded ranges before exhaustive use. |
| `std::views::take` | Keep up to a requested number of elements. |
| `std::views::drop` | Skip a prefix. |
| `std::views::split` | Produce subranges separated by a delimiter. |
| `std::ranges::to` | Materialize a range into a chosen container. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [ranges.cpp]
#include <cassert>
#include <ranges>
#include <vector>
int main() {
    const std::vector<int> source{1, 2, 3, 4};
    auto result = source | std::views::filter([](int n) { return n % 2 == 0; })
                         | std::views::transform([](int n) { return n * n; });
    std::vector<int> materialized;
    for (int n : result) materialized.push_back(n);
    assert((materialized == std::vector<int>{4, 16}));
}
```

## Use it another way

```cpp [iota.cpp]
#include <cassert>
#include <ranges>
int main() {
    int total = 0;
    for (int value : std::views::iota(1) | std::views::take(4)) total += value;
    assert(total == 10);
}
```

## Contracts, cost, and pitfalls

A view is not a cached answer. Predicates/transforms can run repeatedly; keep them free of surprising side effects. Ownership depends on the specific view and source. Lvalue container pipelines commonly borrow the container; both it and captured references must remain valid. Filter views do not necessarily support random access or const iteration. Mutating elements so a filter predicate changes can violate requirements. Iterator-returning algorithms on temporary non-borrowed ranges may return ranges::dangling.

## See also

[algorithms](/library/algorithm) · [span](/library/span) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
