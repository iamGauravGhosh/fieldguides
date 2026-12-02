# Operator overloading

An overloaded operator lets a user-defined type support familiar expression syntax.

## How it works

At least one operand must have class or enum type. You cannot change an operator’s precedence, arity, or associativity, or invent a new operator token. Some operators must be members. Overloaded `&&` and `||` do not provide the built-in short-circuit behavior. C++20 defaulted comparisons let the compiler compare members in order.

## Try it

```cpp [operators-class.cpp]
#include <cassert>
#include <compare>
struct Point {
    int x, y;
    auto operator<=>(const Point&) const = default;
};
Point operator+(Point left, Point right) {
    return {left.x + right.x, left.y + right.y};
}
int main() {
    const Point p = Point{1, 2} + Point{3, 4};
    assert((p == Point{4, 6}));
    assert((Point{1, 9} < Point{2, 0}));
}
```

The default comparison is lexicographic: x first, then y. The extra parentheses protect commas from the assert macro.

## Another way to use it

```cpp [stream-operator.cpp]
#include <cassert>
#include <ostream>
#include <sstream>
struct Label { int id; };
std::ostream& operator<<(std::ostream& out, const Label& label) {
    return out << "#" << label.id;
}
int main() {
    std::ostringstream out;
    out << Label{42} << '!';
    assert(out.str() == "#42!");
}
```

## Best practices and pitfalls

Preserve conventional meaning. Addition should not secretly write files. Return a stream reference to allow chaining. `operator[]` should document bounds and reference lifetimes. Understand strong, weak, and partial ordering before writing generic comparisons; floating point NaN can be unordered. See [compare](/library/compare).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
