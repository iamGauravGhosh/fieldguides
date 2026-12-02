# Namespaces and name lookup

Namespaces prevent unrelated components from competing for the same names.

## How it works

Write qualified names such as `std::vector`. A using-declaration imports one name; a using-directive makes a namespace available for unqualified lookup. Argument-dependent lookup (ADL) also searches namespaces associated with function arguments. An unnamed namespace gives internal linkage to its entities. Inline namespaces can support versioned APIs.

## Try it

```cpp [namespaces.cpp]
#include <cassert>
namespace guide {
    struct Item { int value; };
    int read(Item item) { return item.value; }
}
namespace fg = guide;
int main() {
    const fg::Item item{42};
    assert(read(item) == 42); // ADL finds guide::read
}
```

The argument’s type belongs to `guide`, so unqualified lookup considers that namespace’s functions.

## Another way to use it

```cpp [dependent-names.cpp]
#include <cassert>
#include <vector>
template<class Container>
typename Container::value_type first(const Container& values) {
    return values.front(); // requires nonempty
}
int main() {
    using std::vector;
    const vector<int> values{7};
    assert(first(values) == 7);
}
```

## Best practices and pitfalls

`typename` tells the parser that a dependent qualified name is a type. Never add ordinary declarations to `namespace std`. Avoid namespace-wide using-directives in headers, because every includer inherits their effects. See [templates](/language/templates) and [multi-file projects](/learn/multiple-files).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
