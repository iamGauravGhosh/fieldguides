# Operators and conversions

Operators combine values into expressions. Conversions adapt a value from one type to another.

## How it works

Arithmetic uses promotions and usual arithmetic conversions before calculating. Mixed signed/unsigned arithmetic can turn a negative number into a large positive one. `&&` and `||` short-circuit; bitwise `&` and `|` do not. Parentheses make intent clear when precedence is subtle. Assignment has lower precedence than comparisons. `sizeof` and `alignof` query storage properties without measuring a running operation.

## Try it

```cpp [operators.cpp]
#include <cassert>
#include <utility>
int main() {
    const int numerator = 5, denominator = 2;
    assert(numerator / denominator == 2);
    assert(static_cast<double>(numerator) / denominator == 2.5);
    const int negative = -1;
    const unsigned positive = 1;
    assert(std::cmp_less(negative, positive));
    const unsigned flags = 0b0101u;
    assert((flags & 0b0001u) != 0);
}
```

Convert before dividing to preserve the fractional result. `std::cmp_less` compares integer values without the usual signedness trap.

## Another way to use it

```cpp [conversions.cpp]
#include <cassert>
#include <cstddef>
#include <type_traits>
struct Packet { char tag; int size; };
int main() {
    const double distance = 3.9;
    const int whole = static_cast<int>(distance);
    static_assert(sizeof(Packet) >= sizeof(char) + sizeof(int));
    static_assert(alignof(Packet) >= alignof(int));
    static_assert(std::is_standard_layout_v<Packet>);
    assert(whole == 3);
}
```

## Best practices and pitfalls

Use `static_cast` for intentional numeric or checked-by-design conversions, `dynamic_cast` for runtime-checked polymorphic casts, `const_cast` only for carefully justified qualification changes, and `reinterpret_cast` only with object-model knowledge. A cast does not check numeric range or make invalid aliasing safe. Never modify an originally const object through `const_cast`. See [bit](/library/bit).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
