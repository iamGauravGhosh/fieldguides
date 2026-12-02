# Modules

A module exports declarations through a compiled interface instead of repeatedly inserting a header’s text.

## The model

C++20 adds named modules. An interface starts with `export module name;`; exported declarations are visible to importers. `import name;` loads an already-built interface. Module partitions split a named module. The global module fragment `module;` permits textual includes before the module declaration; a private module fragment can hide implementation details when supported.

```cpp
// numbers.cppm — illustrative module interface
export module numbers;
export int twice(int value) { return value * 2; }
```

```cpp
// main.cpp — illustrative importer
import numbers;
int main() { return twice(2) == 4 ? 0 : 1; }
```

## GNU g++ considerations

Modules require compiler-managed interface artifacts and dependency ordering. They are not enabled merely by choosing C++20. GCC releases differ in flags, supported suffixes, and completeness. Older releases document `-fmodules-ts`; newer releases document `-fmodules`. Follow the manual for **your installed release** and build imported interfaces before their importers. See the [GCC module manual](https://gcc.gnu.org/onlinedocs/gcc/C_002b_002b-Modules.html).

A header unit, a named module, and the C++23 library module `std` are different things. `import std;` needs a compatible built standard-library module, not just a compiler accepting the syntax. Do not treat compiled module interfaces as portable artifacts across compiler versions or configurations.

## Best practices

Learn [header-based multi-file projects](/learn/multiple-files) first. Prefer modules when the project’s toolchain and build system support the complete dependency graph. Export a deliberate API and keep implementation details private. Avoid assuming header macros are exported by a named module.

These two snippets illustrate a multi-unit feature and are **not checked by the local standalone syntax checker**. The reference does not claim verified module build support. All ordinary examples use headers. See [coverage](/about).
