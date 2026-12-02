# Allocation and explicit lifetime tools

The new header declares allocation failure types and low-level allocation/placement interfaces.

## `<new>` {#header-new}

Include `#include <new>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::bad_alloc` | Exception reporting allocation failure from throwing allocation functions. |
| `std::nothrow` | Request a non-throwing allocation-function overload; allocation failure returns nullptr. |
| `std::align_val_t` | Tag for over-aligned allocation overloads. |
| `std::launder` | Obtain a usable pointer in specific object-replacement cases; not general aliasing repair. |
| `operator new` | Acquire suitably aligned storage; a new-expression also constructs an object. |
| `placement new` | Construct in caller-provided suitable storage without allocating that storage. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [nothrow-new.cpp]
#include <cassert>
#include <memory>
#include <new>
int main() {
    std::unique_ptr<int> owner{new (std::nothrow) int{42}};
    if (!owner) return 1;
    assert(*owner == 42);
}
```

## Use it another way

```cpp [construct-at.cpp]
#include <cassert>
#include <cstddef>
#include <memory>
#include <string>
int main() {
    alignas(std::string) std::byte storage[sizeof(std::string)];
    auto* text = std::construct_at(reinterpret_cast<std::string*>(storage), "Ada");
    assert(*text == "Ada");
    std::destroy_at(text);
}
```

## Contracts, cost, and pitfalls

Prefer make_unique and containers in normal code. Nothrow allocation does not suppress an exception thrown by the object’s constructor. Pair ordinary new with delete and new[] with delete[]; never mix with malloc/free. Placement construction requires aligned, sufficient storage and separate destruction. Calling delete on a placement-constructed object in a local byte buffer is wrong. Low-level lifetime code needs stronger review than ordinary value code.

## See also

[memory](/library/memory) · [object model](/language/object-model) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
