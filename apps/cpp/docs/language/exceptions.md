# Exceptions and noexcept

An exception reports a failure by transferring control to a matching handler while automatic objects are cleaned up.

## How it works

`throw` creates an exception; `try` marks protected code; `catch` handles matching exception types. Catch exceptions by const reference. Cleanup of fully constructed local objects during propagation is stack unwinding. `noexcept` promises an exception will not escape; breaking the promise calls `std::terminate`. It does not mean the function cannot encounter an error internally.

## Try it

```cpp [exceptions.cpp]
#include <cassert>
#include <stdexcept>
int divide(int a, int b) {
    if (b == 0) throw std::invalid_argument("zero divisor");
    return a / b; // callers must also avoid INT_MIN / -1
}
int main() {
    try {
        (void)divide(4, 0);
        assert(false);
    } catch (const std::invalid_argument& error) {
        assert(error.what()[0] != '\0');
    }
}
```

The function reports an invalid divisor before performing the operation. Other failures, such as numeric overflow, need their own preconditions.

## Another way to use it

```cpp [exception-safety.cpp]
#include <cassert>
#include <string>
#include <utility>
#include <vector>
void replace(std::vector<std::string>& target) {
    std::vector<std::string> prepared{"new", "values"};
    target.swap(prepared);
}
int main() {
    std::vector<std::string> values{"old"};
    replace(values);
    assert(values.size() == 2 && values[0] == "new");
}
```

## Best practices and pitfalls

Prepare-then-commit can provide the strong guarantee: on failure, observable state is unchanged. The basic guarantee preserves invariants without promising unchanged values. Destructors should not let exceptions escape. Use optional for absence and expected (C++23) for a result carrying an error value. See [exception](/library/exception) and [expected](/library/expected).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
