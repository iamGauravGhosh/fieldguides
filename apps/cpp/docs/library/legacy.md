# Legacy string streams

The deprecated strstream family is documented for reading old code. Use string streams or span streams in new code.

## `<strstream>` {#header-strstream}

Include `#include <strstream>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::strstream` | Deprecated bidirectional stream with legacy buffer ownership rules. |
| `std::istrstream` | Deprecated input stream over character buffers. |
| `std::ostrstream` | Deprecated output stream with freeze/unfreeze concerns. |
| `strstream::str` | Expose the buffer and freeze automatic buffer management in dynamic-buffer cases. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [legacy-replacement.cpp]
#include <cassert>
#include <sstream>
int main() {
    std::ostringstream out;
    out << "id=" << 42;
    assert(out.str() == "id=42");
}
```

## Use it another way

```cpp [legacy-input-replacement.cpp]
#include <cassert>
#include <sstream>
int main() {
    std::istringstream in{"42"};
    int value = 0;
    in >> value;
    assert(in && value == 42);
}
```

## Contracts, cost, and pitfalls

Strstream was deprecated in C++98 and is removed from C++26. Its str()/freeze() behavior can transfer cleanup responsibility in surprising ways, and output is not automatically terminated without explicit handling. These examples intentionally show safe replacements rather than introducing deprecated facilities into new code. For a fixed caller-owned buffer use spanstream when available.

## See also

[string streams](/library/sstream) · [versions](/language/versions) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
