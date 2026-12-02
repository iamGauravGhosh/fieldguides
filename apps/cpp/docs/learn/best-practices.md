# Best practices

Good defaults make programs easier to understand and harder to misuse. These are practical choices, not substitutes for understanding a function’s contract.

## Everyday defaults

- Initialize every object. Use `const` when a value will not change.
- Prefer `std::string`, `std::vector`, and `std::array` to manual buffers.
- Tie resources to objects: streams for files, lock guards for locks, smart pointers for dynamic ownership.
- Keep functions small and name what they do. Return a value rather than modifying an unrelated global.
- Include the header that declares each name you use. Avoid `<bits/stdc++.h>` in reusable examples.
- Keep `using namespace std;` out of headers; qualified names are clearer for learners.
- Check external input, stream state, index boundaries, and numeric overflow.
- Treat warnings as information. Fix causes rather than adding casts until a warning disappears.

## Make invalid states difficult to express

```cpp [invariant.cpp]
#include <cassert>
#include <stdexcept>

class Percentage {
    int value_;
public:
    explicit Percentage(int value) : value_(value) {
        if (value < 0 || value > 100) {
            throw std::invalid_argument("percentage outside 0..100");
        }
    }
    int value() const noexcept { return value_; }
};
int main() {
    const Percentage progress{75};
    assert(progress.value() == 75);
}
```

The constructor checks the invariant, the rule that every valid object must satisfy. Private data prevents callers from silently breaking it. `explicit` prevents accidental implicit conversion from an integer.

## Measure before optimizing

Use algorithms with suitable complexity before micro-optimizing syntax. Reserve vector space when a useful upper bound is known; do not call `reserve(size()+1)` on every insertion. Avoid `std::endl` unless you need to flush the stream. Use `std::move` to express an intentional transfer, not on every return value.

Run [warnings and sanitizers](/gcc/tooling). An assertion checks a programmer assumption and may disappear in release builds; it is not input validation. Read the [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines) as design advice, not language law.
