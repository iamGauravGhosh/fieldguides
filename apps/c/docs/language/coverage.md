# C99 coverage & limits

Use this map to find a language topic and understand how deeply it is explained. **A keyword appearing in an index is not the same as a complete explanation of every rule involving it.** The reference separates language guides, header contracts, later standards, and implementation-specific notes.

## Types and declarations

| C99 area | Where to read | Treatment |
| --- | --- | --- |
| Basic, signed/unsigned, floating, Boolean, void types | [Types](./types) | Core explanation and examples; exact limits live in library guides. |
| typedef, aliases, struct tags, callback/array/VLA aliases | [Typedef](./typedef) | Dedicated guide with six complete examples and pointer/const pitfalls. |
| Declarators, abstract declarators, incomplete types | [Declarations](./declarations) | Reading rules, examples, and opaque-type use. |
| const, volatile, restrict | [Qualifiers](./qualifiers), [object model](./object-model) | Dedicated access-contract explanation and examples. |
| Structs, unions, tagged unions, layout/padding | [Aggregates](./aggregates) | Core examples; representation and lifetime cautions. |
| Enumeration constants and enum object types | [Enum rules](./enums-bitfields#enum-names-and-values-in-c99) | Dedicated value/type/range explanation. |
| Bit-fields, signedness, widths, promotions, layout | [Bit-fields](./enums-bitfields#define-bit-field-members-deliberately) | Dedicated example and portable-use limits. |
| Arrays, multidimensional types, runtime VLAs | [Arrays](./arrays), [typedef](./typedef#variable-length-array-aliases-c99) | Core examples and allocation alternatives. |
| Flexible array members | [Aggregates](./aggregates#flexible-array-example-a-single-owned-allocation) | Checked allocation example and payload-copy rules. |
| Scalar, aggregate, nested, designated, string initialization | [Initialization](./initialization) | Dedicated examples and storage-duration constraints. |
| Compound literals | [Initialization](./initialization#compound-literals-create-unnamed-objects-c99) | Complete use example and lifetime explanation. |
| Compatible/composite types across declarations | [Declarations](./declarations#compatible-and-composite-types), [modules](./modules) | Practical overview; detailed cross-translation-unit compatibility rules still require the specification. |

## Expressions, statements and functions

| C99 area | Where to read | Treatment |
| --- | --- | --- |
| Arithmetic, logical, comparison, bitwise, assignment, comma operators | [Operators](./operators) | Precedence table, examples, sequencing and domain restrictions. |
| Lvalues, value conversion, array/function pointer conversion | [Operators](./operators#lvalues-and-expressions-that-produce-a-value) | Overview with practical exceptions and C/C++ distinctions. |
| sizeof, integer constant expressions, static initializers | [Constants](./constants) | Dedicated context table and VLA/unevaluated-operand examples. |
| Promotions, mixed signs, narrowing, pointer conversions | [Constants](./constants), [pointers](./pointers) | Explicit conversion rules and checked examples; specialized representation cases remain a specification topic. |
| if/else, switch, loops, break, continue, return | [Control flow](./control-flow) | Core explanation and complete examples. |
| Labels, goto, null/expression/compound statements | [Control flow](./control-flow), [cleanup recipe](../recipes/file-copy) | Practical overview; goto cleanup is demonstrated in the recipe. |
| Prototypes, by-value parameters, pointer parameters | [Functions](./functions) | Complete examples and C99 empty-parameter-list distinction. |
| Array parameter adjustment, static minimum bounds and bracket qualifiers | [Functions](./functions#array-parameter-contracts-c99) | Dedicated example and contract explanation. |
| Callbacks and function pointers | [Functions](./functions#function-pointers-and-callbacks), [typedef](./typedef#simplify-a-callback-declaration) | Plain and aliased callback examples. |
| Recursion | [Functions](./functions#a-bounded-recursive-function) | Complete bounded example with result/depth limits. |
| Variadic functions and default argument promotions | [stdarg](../library/stdarg) | Complete example, list copying, and type/count contract. |
| static inline and external inline | [Modules](./modules) | Runnable static-inline example; external-inline rules are an advanced overview linked to GCC's documentation. |

## Identity, storage and preprocessing

| C99 area | Where to read | Treatment |
| --- | --- | --- |
| Scope, ordinary/tag/member/label namespaces | [Declarations](./declarations#namespaces-and-scope) | Overview and shadowing guidance. |
| Automatic/static/allocated duration, linkage, storage-class specifiers | [Storage](./storage), [modules](./modules) | Core explanation, lifetime example, and multi-file interface. |
| Tentative definitions, extern declarations, private static names | [Modules](./modules#declarations-definitions-and-tentative-definitions) | Explicit comparison table and safe header pattern. |
| Header creation, include guards, source organization, include paths | [First multi-file program](../learn/multiple-files), [project layout](../learn/project-layout) | Complete beginner project, packaged sources, public/private interfaces, and circular-dependency examples. |
| Separate compilation, linking, header-dependent rebuilds | [Multi-file lesson](../learn/multiple-files#understand-separate-compilation), [GNU Make](../gcc/makefiles) | Commands explained step by step; GNU Make is explicitly a tool outside ISO C. |
| Ownership, pointer arithmetic, object lifetime | [Pointers](./pointers) | Core examples and failure/lifetime rules. |
| Effective type, strict aliasing, alignment, representation | [Object model](./object-model) | Advanced introduction; not a complete formal object-model specification. |
| Tokens, constants, escapes, comments, digraphs/trigraphs, source encoding | [Declarations](./declarations#text-escapes-and-translation), [types](./types) | Overview; unusual lexical edge cases remain specification details. |
| Translation phases | [Preprocessor](./preprocessor#translation-phases-why-source-order-can-surprise-you) | All eight conceptual phases summarized. |
| Every C99 directive family | [Preprocessor](./preprocessor#all-c99-directive-families) | Purpose table, include guards, conditional examples. |
| Function-like/variadic macros, #, ##, rescanning | [Preprocessor](./preprocessor) | Working examples plus special expansion rules; full formal rescanning rules are not reproduced. |
| _Pragma and STDC floating/complex pragmas | [Preprocessor](./preprocessor#pragma-and-standard-floating-pragmas) | Meaning and GCC implementation limitations. |
| Predefined macros and __func__ | [Preprocessor](./preprocessor) | Source/version/environment distinctions, including conditional macros. |
| Historical/obsolescent syntax | [C versions](../gcc/standards), [functions](./functions) | Recognition and migration notes; no tutorial encouraging K&R definitions or implicit declarations. |

## Library, optional numerical features and other versions

All 24 C99 standard headers are included in the [library reference](../library/). Related functions share contract sections, so an indexed function does not necessarily have a separate page or a separate runnable example for every variant. The remaining C11/C23 headers are labeled by their version.

Real/complex mathematics and floating environment access have guides, but the full optional IEC 60559 and Annex G specifications are not exhaustively taught here. GCC does not implement the optional imaginary types and documents limitations in standard pragma and floating behavior. See [GCC's C status table](https://gcc.gnu.org/projects/c-status.html) for implementation limits.

C11/C17/C23 are comparison and selected-feature paths, not equally exhaustive editions of the reference. Optional Annex K interfaces, extended C23 numerical families, and every GCC extension remain outside the complete tutorial coverage. POSIX has no separate reference section in this site.

## What validation does and does not establish

The check script verifies that all **37 C99 keywords** and all C99 directive families have index entries, that catalog links/anchors resolve, that Vue/Markdown parses, and that labeled C sources pass GCC syntax checks. The module example's quoted header is included in those checks. Production builds belong to CI.

These checks detect missing navigation, broken examples at translation time, and selected filtering regressions. They do not prove that prose is mathematically complete, every runtime result is correct on every platform, or every normative paragraph has been explained. The chapter map above is the coverage statement.

Primary audit reference: [C99 consolidated draft N1256, clauses 5–7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf). Use the final standard and implementation documentation when a fine-grained rule determines your design.
