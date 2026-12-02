# Polymorphic and scoped allocators

Allocator-aware containers can obtain storage from a caller-selected resource rather than the default heap.

## `<memory_resource>` {#header-memory_resource}

Include `#include <memory_resource>` directly when using its declarations. Introduced in C++17.

## `<scoped_allocator>` {#header-scoped_allocator}

Include `#include <scoped_allocator>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::pmr::memory_resource` | Runtime-polymorphic allocation interface; the resource must outlive its users. |
| `std::pmr::monotonic_buffer_resource` | Fast arena-like allocation; individual deallocation does not reclaim storage. |
| `std::pmr::unsynchronized_pool_resource` | Reuse size-class pools without internal synchronization. |
| `std::pmr::synchronized_pool_resource` | Pool resource with synchronization for concurrent resource access. |
| `std::pmr::polymorphic_allocator` | Allocator that forwards to a memory_resource. |
| `std::scoped_allocator_adaptor` | Propagate allocator state into nested allocator-aware elements. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [arena.cpp]
#include <cassert>
#include <cstddef>
#include <memory_resource>
#include <vector>
int main() {
    std::byte buffer[1024];
    std::pmr::monotonic_buffer_resource arena{buffer, sizeof buffer};
    std::pmr::vector<int> values{&arena};
    values.reserve(8);
    values.push_back(42);
    assert(values.front() == 42);
}
```

## Use it another way

```cpp [bounded-arena.cpp]
#include <cassert>
#include <cstddef>
#include <memory_resource>
#include <string>
int main() {
    alignas(std::max_align_t) std::byte buffer[1024];
    std::pmr::monotonic_buffer_resource arena{buffer, sizeof buffer,
                                            std::pmr::null_memory_resource()};
    std::pmr::string text{&arena};
    text = "A controlled allocation domain";
    assert(text.size() > 10);
}
```

## Contracts, cost, and pitfalls

Declare resources before containers so they are destroyed after the containers. Calling release() while live objects still use the storage invalidates that storage. A monotonic resource can fall back to an upstream resource; null_memory_resource turns exhaustion into bad_alloc. PMR is an allocation policy, not automatic object lifetime management. Allocator propagation and equality matter for move, swap, and node transfers. Use default allocators until measurements justify customization.

## See also

[memory](/library/memory) · [vector](/library/vector) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
