# Classes and invariants

A class groups data with operations that keep that data meaningful.

## How it works

`struct` and `class` differ in default member and base access: public for struct, private for class. Access specifiers are `public`, `protected`, and `private`. Member functions marked `const` promise not to modify non-mutable members through `this`. A constructor establishes valid state; a destructor releases owned resources. Friends receive access but are not automatically members.

## Try it

```cpp [class.cpp]
#include <cassert>
#include <stdexcept>
class Counter {
    int value_ = 0;
public:
    explicit Counter(int start = 0) : value_(start) {
        if (start < 0) throw std::invalid_argument("negative counter");
    }
    void increment() { ++value_; } // caller must avoid overflow
    int value() const noexcept { return value_; }
};
int main() {
    Counter count{3};
    count.increment();
    assert(count.value() == 4);
}
```

The private member can only be changed by trusted operations. The getter can be called on a const object.

## Another way to use it

```cpp [aggregate.cpp]
#include <cassert>
#include <string>
struct Task {
    std::string title;
    bool done = false;
};
int main() {
    Task task{.title = "Read classes"};
    task.done = true;
    assert(task.done && task.title == "Read classes");
}
```

## Best practices and pitfalls

Use a simple public struct when independent data members need no invariant. Use a class when operations must protect a rule. Prefer composition over inheritance for implementation reuse. A constructor’s member initializers run in declaration order, not the order written in its initializer list. See [special members](/language/special-members).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
