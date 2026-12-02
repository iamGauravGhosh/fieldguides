# Algorithms: search, sort, transform, and erase

Algorithms express intent over iterator pairs or C++20 ranges, without owning the input.

## `<algorithm>` {#header-algorithm}

Include `#include <algorithm>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::find` | Linear search; return end when absent. ranges::find also accepts a projection. |
| `std::sort` | O(n log n) comparisons, random-access iterators, unstable ordering of equivalent elements. |
| `std::stable_sort` | Preserve relative order of equivalent elements; may allocate. |
| `std::lower_bound` | First not-less position in a suitably partitioned range; sorted input is the common precondition. |
| `std::binary_search` | Boolean presence test in a suitably partitioned range. |
| `std::transform` | Apply a callable into an output range with enough space. |
| `std::copy` | Copy into a valid destination; use copy_backward for suitable overlapping right shifts. |
| `std::remove_if` | Move kept elements forward, returning a logical end; does not shrink the container. |
| `std::unique` | Compact adjacent equivalents; sort first only if changing order is acceptable. |
| `std::minmax_element` | Return iterators to extrema; both end on an empty range. |
| `std::ranges::sort` | Range/iterator sort with comparator and optional projection. |
| `std::ranges::count_if` | Count elements for which a predicate is true. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [sort-project.cpp]
#include <algorithm>
#include <cassert>
#include <string>
#include <vector>
struct Person { std::string name; int age; };
int main() {
    std::vector<Person> people{{"Ada", 36}, {"Grace", 85}};
    std::ranges::sort(people, std::ranges::greater{}, &Person::age);
    assert(people.front().name == "Grace");
    const auto found = std::ranges::find(people, "Ada", &Person::name);
    assert(found != people.end() && found->age == 36);
}
```

## Use it another way

```cpp [unique-search.cpp]
#include <algorithm>
#include <cassert>
#include <iterator>
#include <vector>
int main() {
    std::vector<int> values{3, 1, 3, 2};
    std::sort(values.begin(), values.end());
    values.erase(std::unique(values.begin(), values.end()), values.end());
    assert(std::binary_search(values.begin(), values.end(), 2));
    std::vector<int> doubled;
    std::transform(values.begin(), values.end(), std::back_inserter(doubled),
                   [](int n) { return n * 2; });
    assert((doubled == std::vector<int>{2, 4, 6}));
}
```

## Contracts, cost, and pitfalls

Comparators must provide strict weak ordering; predicates must meet the algorithm’s requirements. Never sort with <=. Standard algorithms do not magically grow output buffers; use an inserter or pre-size the destination. Search functions often return end on failure. A lazy range can borrow underlying storage. Exceptions from user callables usually propagate in ordinary sequential algorithms; execution-policy overloads have different termination rules.

## See also

[ranges](/library/ranges) · [iterators](/library/iterator) · [numeric](/library/numeric) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
