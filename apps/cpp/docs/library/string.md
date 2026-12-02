# std::string: owning text

A string owns character storage and tracks its length. It is the default tool for editable byte-oriented text.

## `<string>` {#header-string}

Include `#include <string>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::string` | Alias of `basic_string<char>`; owns characters and supplies a trailing zero at data()[size()]. |
| `string::append` | Append text or a count of characters; can allocate. |
| `string::find` | Return the first matching index or string::npos. |
| `string::substr` | Return an owning substring; throws if position > size(). |
| `string::c_str` | Borrow a zero-terminated pointer; invalidation rules apply. |
| `string::starts_with` | Test a prefix; ends_with tests a suffix. |
| `string::contains` | Test substring or character presence. |
| `std::to_string` | Convert numeric values to an owning string; formatting details vary by edition. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [string.cpp]
#include <cassert>
#include <string>
int main() {
    std::string title = "C++";
    title += " Fieldguide";
    assert(title.starts_with("C++"));
    const auto pos = title.find(' ');
    assert(pos != std::string::npos);
    assert(title.substr(pos + 1) == "Fieldguide");
}
```

## Use it another way

```cpp [string-edit.cpp]
#include <cassert>
#include <string>
int main() {
    std::string path = "notes.tmp";
    const auto dot = path.rfind('.');
    if (dot != std::string::npos) path.replace(dot, path.size() - dot, ".txt");
    std::erase(path, 'o');
    assert(path == "ntes.txt");
}
```

## Contracts, cost, and pitfalls

Indexing requires a valid position; do not overwrite the trailing zero with a nonzero character. Insertion, append, and replacement can invalidate saved pointers, iterators, and views; reacquire them after mutation. Substr copies O(k) characters. Find returns npos on failure, so check before arithmetic. std::string stores bytes, not a Unicode grapheme abstraction. Embedded zeros are allowed but C APIs may stop at the first zero. Allocation can throw.

## See also

[string_view](/library/string_view) · [charconv](/library/charconv) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
