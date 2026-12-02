# std::string_view: borrowing text

A string_view reads a character range without owning or copying the characters.

## `<string_view>` {#header-string_view}

Include `#include <string_view>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::string_view` | Borrow text with pointer and size; accepts literals and suitably living strings. |
| `string_view::substr` | Return an O(1) subview; throws if position > size(). |
| `string_view::remove_prefix` | Adjust the view only; count must not exceed size(). |
| `string_view::find` | Return an index or string_view::npos. |
| `string_view::data` | Return borrowed pointer; it need not address a zero-terminated range. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [view.cpp]
#include <cassert>
#include <string_view>
std::string_view extension(std::string_view path) {
    const auto dot = path.rfind('.');
    return dot == path.npos ? std::string_view{} : path.substr(dot + 1);
}
int main() { assert(extension("notes.txt") == "txt"); }
```

## Use it another way

```cpp [view-prefix.cpp]
#include <cassert>
#include <string>
#include <string_view>
int main() {
    const std::string owner = "key=value";
    std::string_view view = owner;
    const auto separator = view.find('=');
    assert(separator != view.npos);
    view.remove_prefix(separator + 1);
    assert(view == "value" && owner == "key=value");
}
```

## Contracts, cost, and pitfalls

Never store a view of a destroyed temporary or a reallocated string. Returning a subview of a caller’s view is useful only when the caller keeps its storage alive. Constness does not provide ownership. Convert to std::string when ownership or zero termination is required. Removing a prefix is O(1); searching still inspects characters. Treat UTF-8 as bytes unless you use a Unicode-aware library.

## See also

[string](/library/string) · [ownership](/learn/ownership) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
