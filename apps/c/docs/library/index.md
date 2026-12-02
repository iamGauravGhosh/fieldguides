---
title: Standard library
---
# The standard library, explained

The C standard library is a collection of types, macros, and functions made available through headers. **GCC is the compiler; your C library supplies most of these implementations.** GNU/Linux often uses glibc, but GCC can also target musl, newlib, and other libraries.

This reference starts with **C99**, including the version filter below. Choose a later edition or “All versions” to explore newer headers. Every header from C17 and both new C23 headers have guides. The catalog groups related functions where their contracts are shared; [coverage notes](../about) explain optional facilities and current C23 limits.

<ReferenceExplorer />

## Choose by the problem

| I want to… | Start with |
| --- | --- |
| Read a line or a file | [stdio](./stdio) |
| Parse a number or allocate storage | [stdlib](./stdlib) |
| Search, copy, or split text | [string](./string) |
| Classify a byte | [ctype](./ctype) |
| Compute with real or complex values | [math](./math), [complex](./complex) |
| Use exact-width integer types | [stdint](./stdint), [inttypes](./inttypes) |
| Handle locale-dependent text | [locale](./locale), [wchar](./wchar), [wctype](./wctype) |
| Coordinate threads (C11) | [threads](./threads), [stdatomic](./stdatomic) |

## Before calling any function

Know the valid inputs, bounds, return convention, ownership, and failure policy. [Learn to read a function contract](../learn/reading-docs). A buffer size is not automatically checked just because the function accepts a pointer.
