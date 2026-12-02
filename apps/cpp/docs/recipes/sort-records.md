# Sort and search records

Pick an ordering first. Binary search only works after the range satisfies its ordering precondition.

## Sort by a member

```cpp [sort-records.cpp]
#include <algorithm>
#include <cassert>
#include <string>
#include <vector>
struct Book { int id; std::string title; };
int main() {
    std::vector<Book> books{{3, "Types"}, {1, "Start"}, {2, "Values"}};
    std::ranges::sort(books, {}, &Book::id);
    const auto position = std::ranges::lower_bound(books, 2, {}, &Book::id);
    assert(position != books.end() && position->id == 2);
    assert(position->title == "Values");
}
```

A projection extracts a comparison key. lower_bound returns a possible insertion position, not a guarantee of equality; check end and the key before treating it as a match. Sorting costs O(n log n) comparisons; searching a vector costs O(log n).

## Preserve ties or break them

```cpp [sort-ties.cpp]
#include <algorithm>
#include <cassert>
#include <string>
#include <tuple>
#include <vector>
struct Result { std::string name; int score; };
int main() {
    std::vector<Result> rows{{"Grace", 9}, {"Ada", 9}, {"Bjarne", 7}};
    std::ranges::sort(rows, [](const Result& a, const Result& b) {
        if (a.score != b.score) return a.score > b.score;
        return a.name < b.name;
    });
    assert(rows[0].name == "Ada" && rows[1].name == "Grace");
}
```

Use stable_sort if you want equivalent keys to retain their original order. Do not switch a comparator from < to <=; it would no longer be a strict weak ordering. After changing keys, reestablish the sort order before binary search. A linear find needs no sorted precondition and is often simpler for small inputs.

See [algorithm](/library/algorithm) and [comparison categories](/library/compare).
