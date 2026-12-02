# Standard concepts

Standard concepts name common type and operation requirements for generic interfaces.

## `<concepts>` {#header-concepts}

Include `#include <concepts>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::same_as` | Exact type identity constraint. |
| `std::convertible_to` | Implicit and explicit conversion syntax plus semantic equality requirements. |
| `std::integral` | Integral-type constraint; signed_integral and unsigned_integral refine it. |
| `std::floating_point` | Floating-point type constraint. |
| `std::regular` | Copyability, default initialization, equality, and regular-value semantics. |
| `std::invocable` | Whether a callable can be invoked with given arguments. |
| `std::predicate` | Callable returning a boolean-testable result with additional semantic requirements. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [standard-concepts.cpp]
#include <cassert>
#include <concepts>
template<std::floating_point T>
T midpoint(T a, T b) { return a / 2 + b / 2; }
int main() { assert(midpoint(2.0, 4.0) == 3.0); }
```

## Use it another way

```cpp [callable-concept.cpp]
#include <cassert>
#include <concepts>
#include <functional>
template<class F> requires std::invocable<F, int>
auto call(F f) { return std::invoke(f, 4); }
int main() { assert(call([](int n) { return n * 2; }) == 8); }
```

## Contracts, cost, and pitfalls

A compiler checks syntactic constraints; semantic promises such as equality preservation still belong to the programmer. `unsigned_integral<bool>` is true: bool is an unsigned integral type under the trait-based definition. std::regular does not mean thread-safe or cheap to copy. Prefer the narrowest honest requirements used by an implementation.

## See also

[language concepts](/language/concepts) · [type traits](/library/type_traits) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
