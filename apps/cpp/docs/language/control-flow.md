# Decisions and loops

Control flow chooses which statements execute and how often.

## How it works

Use `if` for conditions, `switch` for discrete integer/enum choices, `for` when iteration has a clear progression, and `while` when a condition controls repetition. A `do` loop executes once before checking. `break` exits the nearest loop or switch; `continue` starts the next loop iteration. An initializer in an `if` or `switch` (C++17) keeps a temporary name local to that statement.

## Try it

```cpp [flow.cpp]
#include <cassert>
#include <map>
#include <string>
int main() {
    const std::map<std::string, int> stock{{"pens", 3}};
    int quantity = 0;
    if (const auto found = stock.find("pens"); found != stock.end()) {
        quantity = found->second;
    }
    int total = 0;
    for (int i = 0; i < quantity; ++i) total += 2;
    assert(total == 6);
}
```

The iterator `found` exists in both branches and disappears after the `if`. Check it before reading the element.

## Another way to use it

```cpp [switch.cpp]
#include <cassert>
enum class Command { stop, start, resume };
int main() {
    const Command command = Command::resume;
    int actions = 0;
    switch (command) {
    case Command::resume:
        ++actions;
        [[fallthrough]];
    case Command::start:
        ++actions;
        break;
    case Command::stop:
        break;
    }
    assert(actions == 2);
}
```

## Best practices and pitfalls

Use `[[fallthrough]]` for intentional fallthrough. Avoid changing a container’s size during a range-for unless its invalidation rules explicitly permit the exact operation. Prefer algorithms to complex hand-written loops; see [algorithm](/library/algorithm). Reserve `goto` for exceptional low-level control needs, not ordinary iteration.

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
