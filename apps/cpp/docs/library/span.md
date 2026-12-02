# std::span: borrow contiguous elements

A span is a pointer and a count describing someone else’s contiguous elements.

## `<span>` {#header-span}

Include `#include <span>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::span<T>` | Dynamic-size view; no ownership or allocation. |
| `std::span<T,N>` | Fixed-extent view, with N in its type. |
| `span::subspan` | Borrow a portion; offset and count must describe an in-range subrange. |
| `span::first` | Borrow a prefix, subject to count <= size(). |
| `std::as_bytes` | View object representations as const bytes; as_writable_bytes requires non-const elements. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [span.cpp]
#include <array>
#include <cassert>
#include <span>
void increment(std::span<int> values) { for (int& n : values) ++n; }
int main() {
    std::array values{1, 2, 3};
    increment(std::span{values}.subspan(1));
    assert(values[0] == 1 && values[2] == 4);
}
```

## Use it another way

```cpp [span-const.cpp]
#include <cassert>
#include <span>
#include <vector>
int total(std::span<const int> values) {
    int result = 0;
    for (int n : values) result += n;
    return result;
}
int main() {
    const std::vector<int> values{3, 4};
    assert(total(values) == 7);
}
```

## Contracts, cost, and pitfalls

The owner must outlive every use of the span, and must not reallocate its storage meanwhile. A `const span<int>` still permits modifying int elements; `span<const int>` does not. C++20/23 indexing is unchecked. Construction and slicing are O(1). Never return a span into a local array or vector. Use a container as the owner and a span for a function parameter.

## See also

[array](/library/array) · [vector](/library/vector) · [lifetimes](/language/object-model) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
