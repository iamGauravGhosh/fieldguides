# std::mdspan: multidimensional borrowing

An mdspan maps multidimensional indexes onto storage owned elsewhere.

## `<mdspan>` {#header-mdspan}

Include `#include <mdspan>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::mdspan` | View parameterized by element type, extents, layout mapping, and accessor. |
| `std::extents` | Mix static extents and dynamic_extent dimensions in a type. |
| `std::dextents` | Alias for a chosen rank with all dimensions dynamic. |
| `std::layout_right` | Rightmost index varies fastest; common row-major layout. |
| `std::layout_left` | Leftmost index varies fastest; common column-major layout. |
| `std::layout_stride` | Explicit strided layout subject to mapping preconditions. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [mdspan.cpp]
// std: c++23
// requires: __cpp_lib_mdspan >= 202207L
#include <array>
#include <cassert>
#include <cstddef>
#include <mdspan>
int main() {
    std::array<int, 6> data{1, 2, 3, 4, 5, 6};
    std::mdspan<int, std::extents<std::size_t, 2, 3>> matrix{data.data()};
    assert((matrix[1, 2] == 6));
    matrix[0, 1] = 9;
    assert(data[1] == 9);
}
```

## Use it another way

```cpp [mdspan-dynamic.cpp]
// std: c++23
// requires: __cpp_lib_mdspan >= 202207L
#include <cassert>
#include <cstddef>
#include <mdspan>
#include <vector>
int main() {
    std::vector<double> data(6, 1.0);
    std::mdspan<double, std::dextents<std::size_t, 2>> matrix{data.data(), 2, 3};
    assert(matrix.extent(0) == 2 && matrix.extent(1) == 3);
    matrix[1, 0] = 2.0;
    assert(data[3] == 2.0);
}
```

## Contracts, cost, and pitfalls

Mdspan neither allocates nor owns. Storage must be large enough for the mapping’s required span size and remain valid. Indexes must be within every dimension; C++23 access is not a bounds-checking API. A row count and column count alone do not validate the backing buffer. Different layouts change interpretation without moving data. GNU support depends on the installed libstdc++; ordinary span/vector indexing is a portable fallback for older toolchains.

## See also

[span](/library/span) · [vector](/library/vector) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
