# Coverage and sources

C++ Fieldguide teaches modern C++ in plain language, with complete examples and GNU g++ guidance. Start at the [learning path](/learn/), then use the language and library indexes as a reference.

## Supported scope

- **Teaching baseline: C++20.** Ordinary examples use `-std=c++20`, GNU g++, and libstdc++. There is no dependency on C knowledge.
- **Language:** practical feature-family guides, including classes, special members, templates, constraints, name lookup, lifetime, exceptions, modules, coroutines, and edition differences. The searchable index includes all C++23 reserved keywords, alternative operator spellings, contextual names, and common feature names.
- **Library:** every one of the **107 C++23 C++ and cname headers** is represented in the header catalog and links to a real guide section. Related headers share a guide. The separate [.h interoperability inventory](/library/c-headers) lists the 27 C-compatible header spellings.
- **API detail:** operation tables and complete examples cover selected commonly used types and operation families. This is **not exhaustive overload-by-overload documentation** of every standard-library member, trait, macro, requirement, or numeric special function. Header inventory coverage does not mean exhaustive API coverage.
- **C++23:** labeled examples and feature-test requirements cover facilities such as expected, print, spanstream, mdspan, generators, and flat containers. Availability is determined using the selected compiler and standard library. A skipped example is not verified on that toolchain.
- **C++26:** orientation and migration notes only. This edition is not the teaching baseline or a completed reference here.

Examples show ordinary successful usage, useful variations, and failure paths. The contracts sections explain costs, errors, ownership, invalidation, and best practices. Some short guides emphasize commonly encountered behavior rather than every normative exception or corner case; use the exact standard clause when designing low-level or generic infrastructure.

## Verification

`pnpm --filter @apps/cpp check` renders Markdown, checks links/anchors and Vue templates, verifies independent header/keyword inventories and filters, checks packaged-project parity, and syntax-checks named complete C++ examples using g++ with warnings as errors. `CXX` selects the compiler. The local command emits no objects or executables. `check:theme` also resolves the VitePress config, renders the homepage and indexes with a deployment base path, validates navigation, and exercises real Vue search/pagination/filter/reset and compiler-selector/clipboard handlers in a controlled renderer. Browser visual layout checks remain separate.

Feature-gated examples require the declared macro threshold. Every unavailable feature is reported explicitly. Unnamed module/interface snippets and the illustrative C-linkage header are explanatory snippets, not standalone syntax-checked programs. Source/output assertions in examples describe expected runtime behavior; local syntax checking alone does not validate that behavior.

CI installs g++14, compiles/links/runs supported named examples, compares displayed output where supplied, and executes the multi-file project. Interactive/command-line samples explicitly requiring a path are marked for manual execution. Production VitePress builds and compiled example execution are CI-only. No CI result is implied by a local syntax-check success.

## Sources

These are original teaching explanations and examples, not a reproduction of cppreference. The edition-specific working draft anchors the inventory; compiler documentation anchors GNU implementation details.

- [C++23 final working draft N4950](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2023/n4950.pdf): language and library specification.
- [Searchable N4950 draft](https://timsong-cpp.github.io/cppwp/n4950/), including [library headers](https://timsong-cpp.github.io/cppwp/n4950/headers) and [C interoperability headers](https://timsong-cpp.github.io/cppwp/n4950/support.c.headers).
- [GNU C++ language implementation status](https://gcc.gnu.org/projects/cxx-status.html) and [libstdc++ implementation status](https://gcc.gnu.org/onlinedocs/libstdc++/manual/status.html): separate language and library availability.
- [GNU g++ dialect options](https://gcc.gnu.org/onlinedocs/gcc/C_002b_002b-Dialect-Options.html), [modules](https://gcc.gnu.org/onlinedocs/gcc/C_002b_002b-Modules.html), and [instrumentation](https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html): compiler-specific configuration.
- [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines): design guidance, distinct from normative language requirements.

Primary sources checked on 23 November 2026. Online GNU manuals and live drafts evolve; use documentation for your installed compiler release when choosing production requirements. The fixed C++23 inventory intentionally excludes later draft headers.
