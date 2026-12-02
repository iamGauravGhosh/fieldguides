# Bits and fixed-size bit sets

Use unsigned bit operations and explicit bit sets when you mean flags or object representation.

## `<bit>` {#header-bit}

Include `#include <bit>` directly when using its declarations. Introduced in C++20.

## `<bitset>` {#header-bitset}

Include `#include <bitset>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::popcount` | Count set bits of an unsigned integer. |
| `std::countl_zero` | Count leading zero bits, including all bits for zero. |
| `std::rotl / std::rotr` | Rotate unsigned bits instead of shifting them out. |
| `std::has_single_bit` | Test whether an unsigned value is a power of two. |
| `std::bit_cast` | Copy representation between suitable equally sized trivially copyable types. |
| `std::byteswap` | Reverse integer byte order for supported integral types. |
| `std::endian` | Describe native byte order; do not assume every target is little-endian. |
| `std::bitset<N>` | Fixed compile-time number of bits with test/set/reset and bitwise operations. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [bits.cpp]
#include <bit>
#include <cassert>
int main() {
    const unsigned mask = 0b1011u;
    assert(std::popcount(mask) == 3);
    assert(std::has_single_bit(8u));
    assert(std::rotl(1u, 1) == 2u);
}
```

## Use it another way

```cpp [bitset.cpp]
#include <bitset>
#include <cassert>
int main() {
    std::bitset<8> flags;
    flags.set(2).set(5);
    assert(flags.test(2) && flags.count() == 2);
    flags.flip(2);
    assert(!flags.test(2) && flags.to_ulong() == 32);
}
```

## Contracts, cost, and pitfalls

Built-in shifts require a nonnegative count smaller than the promoted type’s bit width. Prefer unsigned integers for bit arithmetic. Bitset test(pos) checks bounds and throws; unchecked indexing still needs a valid position. to_ulong/to_ullong can throw overflow_error when bits do not fit. A bitset size is in its type; use other structures for runtime sizes. bit_cast is not serialization and does not normalize padding, endianness, or floating-point representation.

## See also

[object model](/language/object-model) · [limits](/library/limits) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
