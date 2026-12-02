# Construction, destruction, copy, and move

Copying creates an independent value. Moving lets a destination take resources that a source no longer needs.

## How it works

The special member functions are default constructor, destructor, copy/move constructors, and copy/move assignment. `= default` requests the compiler’s operation; `= delete` forbids an operation. The rule of zero says to use members that already manage resources, so your own class needs no custom cleanup or copy/move code. A user-declared destructor affects implicit move generation.

## Try it

```cpp [rule-of-zero.cpp]
#include <cassert>
#include <string>
#include <utility>
#include <vector>
struct Notebook { std::vector<std::string> notes; };
int main() {
    Notebook original{{"Read", "Try"}};
    Notebook copy = original;
    copy.notes[0] = "Changed";
    Notebook moved = std::move(original);
    assert(copy.notes[0] == "Changed");
    assert(moved.notes[0] == "Read");
    original.notes.clear(); // valid; do not assume its previous contents
}
```

`std::move` is a cast that enables move selection; it does not itself move anything. Many moved-from standard-library objects remain valid but have unspecified values.

## Another way to use it

```cpp [move-only.cpp]
#include <cassert>
#include <memory>
#include <utility>
class Number {
    std::unique_ptr<int> value_;
public:
    explicit Number(int value) : value_(std::make_unique<int>(value)) {}
    Number(Number&&) noexcept = default;
    Number& operator=(Number&&) noexcept = default;
    Number(const Number&) = delete;
    Number& operator=(const Number&) = delete;
    int value() const { return *value_; } // requires a non-moved-from object
};
int main() {
    Number a{42};
    Number b = std::move(a);
    assert(b.value() == 42);
}
```

## Best practices and pitfalls

If you manage a raw resource directly, consider all five cleanup/copy/move operations. Do not throw from destructors. Mark move operations `noexcept` when they truly cannot throw, helping containers choose efficient relocation. Return local values normally: `return result;`, which allows elision and implicit move. See [memory](/library/memory).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
