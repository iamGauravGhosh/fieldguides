# Work with collections

Use a container when several values belong together. A vector owns a sequence whose size can change.

## Store, visit, and change

```cpp [collection.cpp]
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> names{"Ada", "Bjarne"};
    names.push_back("Grace");
    for (const auto& name : names) {
        std::cout << name << '\n';
    }
    for (auto& name : names) {
        name += "!";
    }
    std::cout << names.front() << '\n';
}
```

Expected output:

```text
Ada
Bjarne
Grace
Ada!
```

`auto` asks the compiler to infer a type. `const auto&` reads each actual element without copying it. `auto&` allows modifying the element. Plain `auto` makes a copy, so modifying it would not change the vector.

## Ask an algorithm to do the work

```cpp [algorithm-tour.cpp]
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores{9, 2, 9, 5};
    std::ranges::sort(scores);
    const auto found = std::ranges::find(scores, 5);
    if (found != scores.end()) {
        std::cout << "Found " << *found << '\n';
    }
    std::erase(scores, 9);
    for (int score : scores) std::cout << score << ' ';
    std::cout << '\n';
}
```

Expected output:

```text
Found 5
2 5 
```

An iterator acts like a position in a collection. `end()` marks the position after the last element; it is not an element you may read. The `*` operator reads an element at a valid position. Algorithms do not necessarily resize a container: `std::erase` does, while `std::remove` alone does not.

Choose [vector](/library/vector) as the usual starting point, [array](/library/array) for a fixed count, and [map](/library/map) for key/value lookup.
