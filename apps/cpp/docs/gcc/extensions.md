# Standard C++ and GNU extensions

An extension is a compiler feature outside the selected ISO C++ contract. Label it instead of teaching it as portable C++.

## Prefer portable defaults

Use `-std=c++20 -Wpedantic` for this reference’s default examples. GNU dialect modes such as `gnu++20` intentionally permit extensions. Examples of nonportable habits include variable-length arrays, statement expressions, implementation headers such as `<bits/stdc++.h>`, and assuming a target always supplies `__int128`.

```cpp [portable-buffer.cpp]
#include <cassert>
#include <vector>
std::vector<int> zeros(std::size_t count) { return std::vector<int>(count, 0); }
int main() {
    const auto values = zeros(5);
    assert(values.size() == 5 && values.back() == 0);
}
```

Use a vector rather than `int values[count];` when count is a runtime value. Standard built-in arrays require a constant bound. Prefer standard attributes to GNU-specific spellings when equivalent behavior exists.

## Isolate necessary extensions

If a platform-specific operation is required, put it behind a small interface, document supported targets, and provide a fallback or a clear build failure. Inline assembly syntax, CPU intrinsics, extended integer types, and ABI attributes are compiler/target contracts. They do not become portable because g++ accepts them.

`-fpermissive` downgrades some required diagnostics; it is not a repair for invalid C++. `-fno-exceptions` and `-fno-rtti` alter the language/runtime assumptions of examples using exceptions or dynamic type information. Keep those configurations out of beginner defaults.

See [GCC extensions](https://gcc.gnu.org/onlinedocs/gcc/C_002b_002b-Extensions.html), [standards](/gcc/standards), and [attributes](/language/attributes).
