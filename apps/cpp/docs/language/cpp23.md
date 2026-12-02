# C++23 language tools

C++23 adds ways to express conversions, object parameters, and compile-time branches more directly. Use these only when your compiler implements the specific feature.

## Explicit object parameters

An explicit object parameter spells out the receiver, including its type deduction and cv/reference behavior. It appears first and cannot be combined with a static or virtual member function. Such members do not have an implicit `this` pointer.

```cpp [explicit-object.cpp]
// std: c++23
// requires: __cpp_explicit_this_parameter >= 202110L
#include <cassert>
struct Box {
    int value = 7;
    int get(this const Box& self) { return self.value; }
};
int main() { const Box box; assert(box.get() == 7); }
```

A forwarding `this auto&& self` can reduce duplicated overloads, but preserving reference categories is an advanced interface design task.

## Branch on constant evaluation

```cpp [if-consteval.cpp]
// std: c++23
// requires: __cpp_if_consteval >= 202106L
#include <cassert>
constexpr int adjusted(int n) {
    if consteval { return n + 1; }
    else { return n; }
}
int main() {
    static_assert(adjusted(3) == 4);
    int runtime = 3;
    assert(adjusted(runtime) == 3);
}
```

Unlike `if constexpr(std::is_constant_evaluated())`, this tests the intended evaluation context without making the condition itself an always-constant template decision.

## Other important syntax

`auto(value)` (or `auto{value}`) materializes a decayed copy. Multidimensional `operator[]` can accept multiple indexes, enabling `matrix[row, column]` in mdspan. Call and subscript operators can be static; this is separate from ordinary named static member functions. `uz`/`z` literal suffixes express size-related integer types. New preprocessing branches include `#elifdef` and `#elifndef`.

These changes are individual features: a compiler advertising a C++23 mode may not implement all of them. Feature macros on complete examples make that distinction visible in checks. See [g++ support](/gcc/standards), [mdspan](/library/mdspan), and [constexpr](/language/constexpr).
