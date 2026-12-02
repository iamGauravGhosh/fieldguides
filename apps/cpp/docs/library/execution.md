# Execution policies

Execution policies let supported algorithms use different sequencing and parallelism rules.

## `<execution>` {#header-execution}

Include `#include <execution>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::execution::seq` | Execution-policy form with sequenced element access. |
| `std::execution::par` | Permit parallel invocations on multiple threads. |
| `std::execution::par_unseq` | Permit parallel and unsequenced invocations. |
| `std::execution::unseq` | Permit unsequenced/vectorized invocation within the policy’s rules. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [execution.cpp]
#include <algorithm>
#include <cassert>
#include <execution>
#include <vector>
int main() {
    std::vector<int> values{3, 1, 2};
    std::sort(std::execution::seq, values.begin(), values.end());
    assert((values == std::vector<int>{1, 2, 3}));
}
```

## Use it another way

```cpp [parallel-transform.cpp]
#include <algorithm>
#include <cassert>
#include <execution>
#include <vector>
int main() {
    const std::vector<int> input{1, 2, 3};
    std::vector<int> output(input.size());
    std::transform(std::execution::par, input.begin(), input.end(), output.begin(),
                   [](int n) { return n * n; });
    assert(output[2] == 9);
}
```

## Contracts, cost, and pitfalls

Parallelism is permission, not a speed guarantee. libstdc++ parallel algorithms can need an installed backend and extra linking dependencies. Avoid shared mutable state in callables. Unsequenced policies prohibit operations that are not vectorization-safe; ordinary locking is not a safe escape hatch. With standard policies, uncaught exceptions from element operations generally terminate the program, even for seq. Prefer ordinary algorithms first and measure before adding a policy.

## See also

[algorithms](/library/algorithm) · [numeric reductions](/library/numeric) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
