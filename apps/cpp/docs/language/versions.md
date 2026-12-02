# C++98 through C++26

C++ editions build on earlier ones, but compiler defaults and implementation coverage vary. Choose an edition explicitly.

| Edition | Important additions and changes | Where to learn |
| --- | --- | --- |
| C++98 / C++03 | Classes, templates, exceptions, RTTI, containers, iterators, algorithms; C++03 corrections | [classes](/language/classes), [templates](/language/templates) |
| C++11 | Move semantics, auto deduction, lambdas, constexpr, nullptr, scoped enums, variadic templates, threads, atomics | [copy/move](/language/special-members), [threads](/library/thread) |
| C++14 | Generic lambdas, variable templates, relaxed constexpr, make_unique | [lambdas](/language/lambdas), [memory](/library/memory) |
| C++17 | Structured bindings, deduction guides, fold expressions, if constexpr, inline variables, optional, variant, any, filesystem | [initialization](/language/initialization), [filesystem](/library/filesystem) |
| C++20 | Concepts, ranges, coroutines, modules, <=>, designated initializers, span, jthread, calendars, format | [concepts](/language/concepts), [ranges](/library/ranges) |
| C++23 | Explicit object parameters, multidimensional subscript, if consteval, static call/subscript operators, auto(x), expected, print, mdspan, generator, flat containers, spanstream | [C++23 details](/language/cpp23), [library](/library/) |
| C++26 draft | Evolving language/library work; compiler support and specification may change | [ISO working drafts](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/), [GNU status](https://gcc.gnu.org/projects/cxx-status.html) |

## Compatibility is not automatic

C++17 removed `register` as a storage-class specifier (the word remains reserved) and removed facilities such as auto_ptr from the standard library. C++20 removed the obsolete cname compatibility wrappers ccomplex, ciso646, cstdalign, cstdbool, and ctgmath. Their presence as implementation extras is not a portable contract. C++26 removes deprecated facilities including strstream and codecvt conversion facets. Consult the edition-specific specification during migration.

## Guidance for this reference

The teaching baseline is C++20, not the installed compiler’s default. Library entries list the edition of introduction; that filter does not certify current availability or account for every later removal/revision. Deprecated facilities are labeled on their pages. C++23 examples have explicit mode and feature requirements. The [g++ guide](/gcc/standards) explains checking language and library support separately.

This site covers the C++23 header inventory and practical language families. It is not an exhaustive overload-by-overload specification, and C++26 is an orientation rather than a completed reference. See [coverage and sources](/about).
