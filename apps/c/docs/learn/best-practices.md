# Best practices for everyday C99

Good C code makes its assumptions visible. A reader should be able to tell who owns a resource, which bounds apply, and what happens on failure.

## Give every interface a contract

For `int parse(const char *text, long *out)`, document whether `text` may be NULL, which grammar is accepted, how failure is reported, and whether `*out` changes on failure. A useful convention is to write the output only after complete success.

For a buffer, pass both pointer and capacity. State whether the capacity includes the terminator. For an array, pass pointer and element count. Distinguish bytes from elements in names and documentation.

## Manage storage deliberately

- Initialize objects before reading them. Prefer the smallest scope that expresses their lifetime.
- Use `sizeof *pointer` for allocation and check size arithmetic before allocating.
- State one owner per allocation; document transfer and borrowing.
- Use a temporary for realloc, then replace the owner's pointer only on success.
- Match each successful acquire with one release on every exit path. A shared cleanup label can make this clearer.

A global NULL assignment is not a substitute for correct ownership. Other aliases can still dangle.

## Make failure ordinary

Check the return from input, allocation, conversion, and output operations. `fclose` can report the final buffered write failure. Use `errno` only when the operation's contract makes it meaningful, and save it before other calls can overwrite it.

Assertions express developer assumptions. They can disappear with NDEBUG. External input validation must remain active in release builds.

## Use the type system honestly

Use size_t for sizes and ptrdiff_t for representable pointer differences in an array. Avoid unnecessary signed/unsigned mixing. Do not cast away const to mutate immutable data. Do not use casts to silence a missing declaration or an incompatible callback type.

Prefer typed `static inline` helpers to clever macros. Keep a module's private helpers static, and expose a small header with declarations and ownership rules.

## Keep portability visible

Select `-std=c99`. Label GNU extensions and platform APIs. Do not assume int is 32 bits, long is 64 bits, char is signed, or a struct's memory is a file format. Use fixed-width types where available and explicit byte encoding when a representation matters.

## Test meaningful boundaries

For parsing: empty input, whitespace, sign-only input, valid bounds, just-outside bounds, and trailing junk. For arrays: zero items when permitted, one item, and capacity boundaries. For files: missing source, read failure, write failure, and close failure. For ownership: every early exit after each acquire.

Compile with [warnings and sanitizers](../gcc/tooling) as appropriate. Review concurrency and error paths explicitly; a successful happy-path run does not exercise them.
