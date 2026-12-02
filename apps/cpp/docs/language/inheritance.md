# Inheritance and polymorphism

Inheritance models an interface relationship. Virtual functions select behavior from the runtime type of an object.

## How it works

Public inheritance means a derived object can be used through a base interface. A pure virtual function `= 0` makes a class abstract. `override` asks the compiler to check a real override; `final` prevents further overriding or derivation. A virtual destructor supports deletion through a base pointer. Multiple inheritance can combine interfaces; virtual inheritance shares a base subobject in a diamond.

## Try it

```cpp [polymorphism.cpp]
#include <cassert>
#include <memory>
struct Shape {
    virtual ~Shape() = default;
    virtual double area() const = 0;
};
struct Square final : Shape {
    explicit Square(double side) : side_(side) {}
    double area() const override { return side_ * side_; }
private:
    double side_;
};
int main() {
    std::unique_ptr<Shape> shape = std::make_unique<Square>(3.0);
    assert(shape->area() == 9.0);
}
```

The owner holds a base pointer, but the virtual call reaches `Square::area`. The virtual destructor performs correct derived cleanup.

## Another way to use it

```cpp [dynamic-cast.cpp]
#include <cassert>
struct Base { virtual ~Base() = default; };
struct Derived : Base { int number = 7; };
Derived* as_derived(Base* value) { return dynamic_cast<Derived*>(value); }
int main() {
    Derived object;
    Base& base = object;
    if (auto* derived = dynamic_cast<Derived*>(&base)) {
        assert(derived->number == 7);
    }
    Base plain;
    assert(as_derived(&plain) == nullptr);
}
```

## Best practices and pitfalls

Downcast a polymorphic pointer only when necessary and check failure. A failing reference dynamic_cast throws `std::bad_cast`. Passing derived objects by base value slices off derived state. Avoid virtual dispatch in constructors/destructors when expecting more-derived behavior. Prefer a variant for a closed set of alternatives. See [variant](/library/variant).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
