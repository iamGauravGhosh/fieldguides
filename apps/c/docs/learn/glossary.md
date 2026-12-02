# A small C glossary

| Term | Plain meaning |
| --- | --- |
| Object | A region of storage representing a value. |
| Declaration | Introduces a name and its type or other properties. |
| Definition | A declaration that also provides an object or function implementation, according to C's rules. |
| Translation unit | One source file after preprocessing and inclusion. |
| Lvalue | An expression designating an object; it need not be modifiable. |
| Pointer | A typed value that can refer to an object, function, one-past position, or no object. |
| Null pointer | A pointer value guaranteed not to point to an object or function. Not necessarily all-zero bits. |
| Dereference | Designate what a pointer points to using unary *. |
| Lifetime | The portion of execution during which an object exists. |
| Scope | Where an identifier can be used in source. |
| Linkage | How declarations refer to the same entity across scopes/translation units. |
| Ownership | A design convention specifying who must release a resource. Not enforced by C's type system. |
| Borrow | Temporarily use a resource without acquiring its release obligation. |
| Buffer | Storage used for a sequence of elements or bytes. A pointer alone does not describe its capacity. |
| String | A contiguous sequence of characters including its first terminating zero character. |
| Terminator | The zero character marking a string's end; it is distinct from the digit '0'. |
| Sentinel | A special value marking an event or boundary, such as EOF. |
| Padding | Extra bits/bytes used for representation or alignment. |
| Alignment | A type's required placement boundary in storage. |
| ABI | Platform rules for representation, calls, linking, and binary interfaces. |
| Atomic | An indivisible operation with memory-model ordering rules; not necessarily lock-free. |
| Data race | Conflicting unsynchronized accesses in different threads, at least one a non-atomic write. Undefined behavior in C11. |
| Locale | Selected language/cultural conventions affecting library behavior. |
| Hosted | An environment providing the ordinary standard library and main startup model. |
| Freestanding | An environment with smaller library/startup requirements, such as an OS kernel target. |
| Constraint violation | A violation requiring a diagnostic during translation. A diagnostic need not always stop compilation. |
