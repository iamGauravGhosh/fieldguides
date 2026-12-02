# Callables, wrappers, invocation, and hashes

Functional utilities adapt callable objects and provide standard operation objects.

## `<functional>` {#header-functional}

Include `#include <functional>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::function` | Owning type-erased wrapper for a copyable callable with a given signature. |
| `std::invoke` | Call a function, functor, or member pointer using uniform syntax. |
| `std::reference_wrapper` | Copyable wrapper that borrows an object; std::ref/cref build it. |
| `std::bind_front` | Bind leading arguments while preserving call semantics. |
| `std::mem_fn` | Turn a member pointer into a callable adapter. |
| `std::hash` | Hash functor used by unordered containers; not cryptographic. |
| `std::less` | Comparison function object; transparent std::less<> is available since C++14. |
| `std::move_only_function` | Owning type-erased wrapper that can store a move-only callable. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [invoke.cpp]
#include <cassert>
#include <functional>
struct Item { int value; int doubled() const { return 2 * value; } };
int add(int a, int b) { return a + b; }
int main() {
    const Item item{4};
    assert(std::invoke(&Item::doubled, item) == 8);
    const auto add_ten = std::bind_front(add, 10);
    assert(add_ten(3) == 13);
}
```

## Use it another way

```cpp [function.cpp]
#include <cassert>
#include <functional>
int main() {
    int calls = 0;
    std::function<int(int)> twice = [&calls](int n) { ++calls; return 2 * n; };
    assert(twice(3) == 6 && calls == 1);
}
```

## Contracts, cost, and pitfalls

Templates or auto often avoid the allocation and indirection of std::function. Calling an empty std::function throws bad_function_call. Reference captures/wrappers must not outlive their referents. Prefer lambdas to complex std::bind expressions. For unordered containers, equal keys must have equal hashes; never serialize hash values as stable identifiers.

## See also

[lambdas](/language/lambdas) · [unordered containers](/library/unordered_map) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
