# About this fieldguide

C Fieldguide is a C99-first reference for people who want explanations alongside declarations. It uses VitePress, local full-text search, and a filterable header/symbol index. No account or remote search service is required to read or search it.

## Coverage and editorial conventions

- **Language:** all major C99 areas, from declarations and expressions through storage, preprocessing, effective types, and complex arithmetic. Advanced C11 concepts and major C23 changes have separate guides. This is an educational reference, not a replacement for every normative paragraph of ISO C.
- **Language navigation and depth:** a separate [keyword/feature index](./language/symbols) includes every C99 keyword. The [C99 coverage map](./language/coverage) distinguishes dedicated guides from practical overviews and implementation notes; index presence alone is not a completeness claim.
- **Library:** all 29 C17 standard headers, including the C99/C95 headers, plus C23's stdbit and stdckdint. Every C99 standard function family is indexed, including f/l math variants and integer format families. Related functions share contract sections instead of duplicating nearly identical pages.
- **C23:** major language changes, both new headers, and selected library additions are documented. The catalog does not yet enumerate every C23 optional extended floating-point/decimal binding, new math function, or updated macro. A header guide does not imply exhaustive C23 coverage of that header.
- **Optional facilities:** Annex K bounds-checking interfaces and Annex L analyzability are discussed as availability considerations, not individually specified. They are outside the portable glibc-oriented baseline. Complex imaginary types and some exact-width types are conditional.
- **GCC:** GNU language mode, warnings, debugger workflow, sanitizers, and selected extensions. POSIX APIs and glibc-only extensions are distinguished from ISO C. Other GCC extensions remain linked to their authoritative manual.
- **Examples:** complete .c programs specify later modes in a std comment; otherwise they target C99. Fragments and declarations are labeled or lack main. “Typical” output is not a portable guarantee. Local checks validate links, parsing, and GCC syntax; successful syntax checks do not prove runtime correctness.

A compact function-family description intentionally shares common rules. For an unusual domain boundary, optional numeric binding, ABI detail, or implementation-specific extension, consult the relevant primary specification and target documentation.

## Primary references

These are supporting references for standards and implementation details. The explanations and example programs in this fieldguide are original educational material; source drafts are not copied as a substitute for explanations.

| Source | Use |
| --- | --- |
| [WG14 public documents](https://www.open-std.org/jtc1/sc22/wg14/www/docs/) | Public committee papers and draft standards. |
| [N1256 C99 with technical corrigenda](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf) | C99 language/library contracts and corrections. This is a draft, not a purchased final ISO publication. |
| [N1570 C11 committee draft](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) | C11 language/library and memory-model details. |
| [N3096 C23 working draft](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3096.pdf) | C23 additions; it is a working draft and can differ from the final publication. |
| [GCC standards](https://gcc.gnu.org/onlinedocs/gcc/Standards.html) | Language modes, hosted/freestanding environments. |
| [GCC C support status](https://gcc.gnu.org/projects/c-status.html) | Feature-level implementation support and compiler versions. |
| [GCC manual](https://gcc.gnu.org/onlinedocs/gcc/) | Warnings, builtins, extensions, and optimization behavior. |
| [GNU C Library manual](https://sourceware.org/glibc/manual/) | glibc implementation details and platform APIs. |
| [VitePress documentation](https://vitepress.dev/) | Site framework and local search. |

Technical references were consulted during implementation in November 2026. Compiler and library capabilities change; use the versions actually installed on your target, rather than treating a compiler's version as a promise about its system library.

## Suggest a correction

The Markdown files under docs are the source of truth. A useful correction includes the page, the exact claim or example, the C version and platform involved, and a primary source or reproducible demonstration. Make the explanation clearer without removing its preconditions or portability notes.
