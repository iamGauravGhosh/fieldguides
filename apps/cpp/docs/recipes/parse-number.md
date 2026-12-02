# Parse an integer without surprises

Strict parsing means a valid number, a representable result, and no unconsumed input.

## Complete C++20 program

```cpp [parse-number.cpp]
#include <cassert>
#include <charconv>
#include <optional>
#include <string_view>
#include <system_error>
std::optional<int> parse_int(std::string_view text) {
    if (text.empty()) return std::nullopt;
    int value = 0;
    const auto [end, error] = std::from_chars(text.data(), text.data() + text.size(), value);
    if (error != std::errc{} || end != text.data() + text.size()) return std::nullopt;
    return value;
}
int main() {
    assert(parse_int("42") == 42);
    assert(parse_int("-7") == -7);
    assert(!parse_int("42x") && !parse_int(" 42"));
    assert(!parse_int("") && !parse_int("99999999999999999999"));
}
```

The empty check avoids pointer arithmetic on a potentially null empty-view data pointer. from_chars does not skip spaces, accept an integral leading plus, or allocate. Inspect both error and end position. The optional deliberately treats all failures as absence.

## Return a reason in C++23

```cpp [parse-expected.cpp]
// std: c++23
// requires: __cpp_lib_expected >= 202202L
#include <cassert>
#include <charconv>
#include <expected>
#include <string_view>
#include <system_error>
enum class ParseError { empty, invalid, range, trailing };
std::expected<int, ParseError> parse(std::string_view text) {
    if (text.empty()) return std::unexpected(ParseError::empty);
    int value = 0;
    const auto [end, error] = std::from_chars(text.data(), text.data() + text.size(), value);
    if (error == std::errc::result_out_of_range) return std::unexpected(ParseError::range);
    if (error != std::errc{}) return std::unexpected(ParseError::invalid);
    if (end != text.data() + text.size()) return std::unexpected(ParseError::trailing);
    return value;
}
int main() {
    assert(parse("42").value() == 42);
    assert(parse("42x").error() == ParseError::trailing);
}
```

Use the typed error to choose a helpful user message. If your input grammar permits surrounding spaces, trim them explicitly before parsing. Never silently accept a parsed prefix when the full field must be numeric.

See [charconv](/library/charconv), [optional](/library/optional), and [expected](/library/expected).
