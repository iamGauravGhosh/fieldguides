# Count words and print stable results

Use a hash map for counting, then sort a separate sequence for predictable output.

## Complete example

```cpp [word-count.cpp]
#include <algorithm>
#include <iostream>
#include <sstream>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>
int main() {
    std::istringstream input{"red blue red green blue red"};
    std::unordered_map<std::string, int> counts;
    for (std::string word; input >> word;) ++counts[word];
    std::vector<std::pair<std::string, int>> rows(counts.begin(), counts.end());
    std::ranges::sort(rows, {}, &std::pair<std::string, int>::first);
    for (const auto& [word, count] : rows) std::cout << word << ": " << count << '\n';
}
```

Expected output:

```text
blue: 2
green: 1
red: 3
```

`counts[word]` creates a zero-initialized count when first seen. Unordered iteration order is unspecified, so output is sorted explicitly. Sorting a vector of pairs avoids changing the hash map’s lookup structure.

## Variations

Use std::map instead when you always want sorted keys and logarithmic lookup is acceptable. Sort by descending count and then by word for a leaderboard; the tie-breaker makes output stable. Replace the istringstream with cin for interactive input or ifstream for files, checking the stream for actual read errors afterward.

This intentionally counts whitespace-delimited tokens. `red,` and `red` are different tokens. Unicode word boundaries and case folding need a real text-processing policy; applying tolower to bytes is not sufficient. Large inputs also need a wider count or overflow checks.

See [hash containers](/library/unordered_map), [ordered maps](/library/map), and [streams](/library/iostream).
