# Regular expressions

Regex matches text against a pattern. Use it for genuine pattern structure, not every string search.

## `<regex>` {#header-regex}

Include `#include <regex>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::regex` | Compiled regular expression; default grammar is ECMAScript. |
| `std::regex_match` | Require the entire input range to match. |
| `std::regex_search` | Find a matching subrange. |
| `std::smatch` | Match results borrowing positions from a std::string. |
| `std::regex_replace` | Create replacement text with grammar-specific capture substitution. |
| `std::sregex_iterator` | Iterate non-overlapping matches over living string storage. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [regex.cpp]
#include <cassert>
#include <regex>
#include <string>
int main() {
    const std::regex pattern{R"(([A-Za-z]+)-([0-9]+))"};
    const std::string text = "item-42";
    std::smatch match;
    assert(std::regex_match(text, match, pattern));
    assert(match[1] == "item" && match[2] == "42");
}
```

## Use it another way

```cpp [regex-replace.cpp]
#include <cassert>
#include <regex>
#include <string>
int main() {
    const std::regex digits{R"([0-9]+)"};
    const std::string text = "item42 and item7";
    assert(std::regex_replace(text, digits, "#") == "item# and item#");
}
```

## Contracts, cost, and pitfalls

Compile reusable patterns once. Invalid patterns throw regex_error. Match results and regex iterators borrow input storage; do not use them after mutation or destruction. Backtracking complexity can be severe on adversarial input. The standard regex engine is not a complete Unicode text-processing solution. Prefer find, starts_with, or from_chars for simple operations.

## See also

[string](/library/string) · [charconv](/library/charconv) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
