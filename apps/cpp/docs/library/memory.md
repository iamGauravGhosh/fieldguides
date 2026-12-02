# Smart pointers and memory

Use standard owners to tie dynamic objects to scope and avoid manual delete.

## `<memory>` {#header-memory}

Include `#include <memory>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::unique_ptr` | Exclusive ownership; movable, not copyable; optional custom deleter. |
| `std::make_unique` | Allocate and construct an exclusively owned object. |
| `std::shared_ptr` | Reference-counted shared ownership; final owner destroys the object. |
| `std::make_shared` | Construct shared ownership, typically combining object/control-block allocation. |
| `std::weak_ptr` | Observe shared ownership without keeping the object alive; lock() attempts to obtain an owner. |
| `std::allocator` | Allocate raw storage; construction and destruction are separate operations. |
| `std::allocator_traits` | Uniform access to allocator operations. |
| `std::construct_at` | Construct an object in suitably aligned storage; advanced lifetime management. |
| `std::destroy_at` | Invoke object destruction without releasing its storage. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [smart-pointers.cpp]
#include <cassert>
#include <memory>
#include <string>
#include <utility>
int main() {
    auto name = std::make_unique<std::string>("Ada");
    auto destination = std::move(name);
    assert(!name && *destination == "Ada");
}
```

## Use it another way

```cpp [weak-owner.cpp]
#include <cassert>
#include <memory>
int main() {
    std::weak_ptr<int> observer;
    {
        const auto owner = std::make_shared<int>(42);
        observer = owner;
        const auto locked = observer.lock();
        assert(locked && *locked == 42);
    }
    assert(observer.expired() && !observer.lock());
}
```

## Contracts, cost, and pitfalls

Prefer ordinary values to heap allocation. Use unique_ptr unless ownership is genuinely shared. Break shared_ptr cycles using weak_ptr. Never construct two independent shared_ptr control blocks from the same raw pointer. shared_ptr coordinates ownership bookkeeping; it does not automatically synchronize the pointed-to object. `get()` borrows; `release()` transfers raw responsibility and does not destroy. Allocation can throw bad_alloc. Stateful deleters affect owner size and move properties.

## See also

[ownership](/learn/ownership) · [memory resources](/library/memory_resource) · [new](/library/new) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
