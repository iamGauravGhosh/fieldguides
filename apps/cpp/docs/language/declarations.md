# Declarations, enums, unions, and low-level syntax

Declarations tell C++ what a name means. Understanding them helps you read existing code without adopting every old technique.

## Read from the name

`const int* p` is a pointer to a const integer. `int* const p` is a const pointer to an integer. `int (*operation)(int)` is a pointer to a function. Prefer aliases for complicated types and parentheses when precedence is hard to read.

```cpp [declarations.cpp]
#include <cassert>
using Operation = int (*)(int);
int twice(int value) { return value * 2; }
enum class Permission : unsigned { read = 1, write = 2 };
struct Flags {
    unsigned ready : 1;
    unsigned mode : 2;
};
int main() {
    Operation operation = twice;
    const Flags flags{1, 2};
    assert(operation(3) == 6 && flags.ready == 1 && flags.mode == 2);
    assert(static_cast<unsigned>(Permission::read) == 1);
}
```

Bit-field layout, allocation order, and packing are implementation-dependent. Do not use bit fields as a portable wire format. Scoped enums do not implicitly convert to integers; choose an explicit underlying type where representation is part of a real interface.

## Unions and member qualifiers

```cpp [union-member.cpp]
#include <cassert>
struct Measurement {
    enum class Kind { whole, fraction } kind;
    union { int whole; double fraction; } value;
};
class Reading {
    int value_ = 42;
public:
    const int& value() const & { return value_; }
    int value() && { return value_; }
};
int main() {
    Measurement m{Measurement::Kind::whole, {.whole = 7}};
    assert(m.value.whole == 7);
    assert(Reading{}.value() == 42);
}
```

A union needs a reliable active-member tag and correct lifetime management. Prefer variant in ordinary code. Ref-qualified members distinguish calls on lvalues and rvalues and can prevent returning references into temporary owners.

## Reserved and specialized syntax

`asm` introduces implementation-dependent assembly syntax; keep it in compiler/target-specific code. `register` remains a reserved keyword even though its old storage meaning was removed. `extern "C"` requests C language linkage for declarations, not C++-to-C object conversion. Explicit instantiation `template class Container<int>;` and `extern template` can control template code generation. Variable templates, alias templates, deduction guides, conversion functions, and user-defined literal operators round out generic interfaces; they require careful lookup and overload design.

See [types](/language/types), [templates](/language/templates), [variant](/library/variant), and [GNU extensions](/gcc/extensions).
