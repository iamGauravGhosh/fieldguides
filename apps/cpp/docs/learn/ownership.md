# Understand ownership

An owner is responsible for keeping an object alive and releasing its resources. A borrower can use an object only while it remains alive.

## Automatic cleanup

```cpp [owner.cpp]
#include <iostream>
#include <memory>
#include <string>
#include <utility>

int main() {
    auto owner = std::make_unique<std::string>("fieldguide");
    const std::string& borrowed = *owner;
    std::cout << borrowed << '\n';
    auto next_owner = std::move(owner);
    std::cout << std::boolalpha << (owner == nullptr) << '\n';
    std::cout << *next_owner << '\n';
}
```

Expected output:

```text
fieldguide
true
fieldguide
```

`unique_ptr` owns one dynamically allocated object. Moving it transfers ownership. The original unique pointer becomes empty; dereferencing it would be wrong. Destruction of `next_owner` releases the string even if the scope exits through an exception. This is RAII: cleanup tied to object lifetime.

## A view borrows

```cpp [borrow.cpp]
#include <iostream>
#include <span>
#include <string>
#include <string_view>
#include <vector>

void print(std::string_view text) { std::cout << text << '\n'; }
void double_values(std::span<int> values) {
    for (int& value : values) value *= 2;
}
int main() {
    const std::string title = "C++";
    print(title);
    std::vector<int> values{2, 3};
    double_values(values);
    std::cout << values[1] << '\n';
}
```

Expected output:

```text
C++
6
```

Neither `string_view` nor `span` extends the owner's lifetime. Do not return a view into a local string or vector. A vector reallocation can also invalidate a view before the vector is destroyed.

Use local values first. Use `unique_ptr` for necessary dynamic ownership and `shared_ptr` only when independent owners truly share a lifetime. Raw pointers normally express borrowing, not ownership. See [lifetimes](/language/object-model) and [smart pointers](/library/memory).
