# Scope, storage, and linkage

Scope controls where a name can be used. Storage duration and lifetime control how long its object exists.

## How it works

Automatic locals live until their scope exits. Static storage lasts for the program, with initialization/destruction rules; thread-local objects belong to a thread. Dynamic storage is acquired explicitly or by an owner such as a vector. Linkage controls whether declarations in different scopes or translation units denote the same entity. `extern` can declare an object defined elsewhere; `inline` permits certain identical definitions across translation units.

## Try it

```cpp [local-static.cpp]
#include <cassert>
int next_id() {
    static int id = 0;
    return ++id;
}
int main() {
    assert(next_id() == 1);
    assert(next_id() == 2);
}
```

The local static is initialized once; initialization is thread-safe since C++11. Subsequent unsynchronized increments are not thread-safe.

## Another way to use it

```cpp [storage.cpp]
#include <cassert>
namespace settings { inline constexpr int default_limit = 10; }
thread_local int requests = 0;
int main() {
    const int limit = settings::default_limit;
    {
        const int local = limit + 1;
        requests = local;
    }
    assert(requests == 11);
}
```

## Best practices and pitfalls

Avoid mutable global state and cross-translation-unit initialization dependencies. `static` has several meanings: a local with static storage, an internal-linkage namespace object/function, or a class member independent of an instance. `mutable` permits selected member changes through a const object, not arbitrary thread-safe mutation. See [multi-file programs](/learn/multiple-files).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
