# Values, input, and decisions

A variable gives a name to a value. Its type controls what values and operations are allowed.

## Read a whole line

```cpp [input.cpp]
#include <iostream>
#include <string>

int main() {
    std::string name;
    std::cout << "Your name: ";
    if (!std::getline(std::cin, name)) {
        std::cerr << "Could not read a name\n";
        return 1;
    }
    std::cout << "Welcome, " << name << '\n';
}
```

For input `Ada Lovelace` followed by Enter, the greeting includes the whole name. `getline` removes the newline. The `if` checks the stream state; end of input or a read error takes the failure branch. Never assume input succeeded.

## Work with numbers

```cpp [decisions.cpp]
#include <iostream>

int main() {
    const int tickets = 3;
    const double price = 2.5;
    const double total = tickets * price;
    if (total > 5.0) {
        std::cout << "Group total: " << total << '\n';
    } else {
        std::cout << "Small order\n";
    }
    for (int remaining = tickets; remaining > 0; --remaining) {
        std::cout << remaining << '\n';
    }
}
```

Expected output:

```text
Group total: 7.5
3
2
1
```

`int` stores whole numbers; `double` stores approximate real numbers. `3 / 2` is integer division and produces `1`; `3.0 / 2` produces `1.5`. Decimal floating point values are not generally exact: use integer minor units for money when exact accounting matters.

`=` assigns, `==` compares. Initialize local values before reading them. Prefer braces for every conditional body. Continue with [collections](/learn/collections) and [control flow](/language/control-flow).
