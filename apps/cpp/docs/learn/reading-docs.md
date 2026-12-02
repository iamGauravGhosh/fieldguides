# Read a reference page

A function is a named operation. Its signature tells you what it accepts and what it returns.

## Decode a signature

For `std::vector<int>`, the call `values.push_back(7)` appends an integer. `values` is the object; `push_back` is its member function; `7` is an argument. A return type of `void` means the function does not return a value. A template parameter such as `T` stands for a type chosen by the caller.

| Term | What to ask |
| --- | --- |
| Header | Which `#include` do I need? |
| Since | Which `-std=` edition introduced this facility? |
| Preconditions | What must already be true before the call? |
| Result | What value is returned or state changed? |
| Complexity | How does the work grow as the input grows? |
| Invalidation | Do old pointers, references, or iterators still work? |
| Exception | How can the call report failure? |

## Two ways to access an element

```cpp [access.cpp]
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    const std::vector<int> values{10, 20};
    std::cout << values[0] << '\n'; // index must be in range
    try {
        std::cout << values.at(5) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "No element at index 5\n";
    }
}
```

Expected output:

```text
10
No element at index 5
```

Indexes start at zero. Both forms select an element; `.at()` checks the index and throws on failure. `operator[]` in C++20 does not check it. The [vector guide](/library/vector) explains allocation, cost, and invalidation.

## Reading examples

Named `cpp` blocks are complete translation units unless a page explicitly presents a multi-file project. Commented-out incorrect lines illustrate mistakes and must stay commented. Output blocks show observations; assertions check values without printing. C++23 library examples state their feature macro so an unavailable implementation is distinguishable from an error in your program.
