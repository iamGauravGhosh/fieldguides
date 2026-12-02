# `<stdio.h>` — Input & output

**Available since C90.** Read and write streams: terminal input, files, formatted text, and binary data.

## Start with bounded line input

```c [read-line.c]
#include <stdio.h>
#include <string.h>

int main(void)
{
    char line[80];
    fputs("Name: ", stdout);
    if (fflush(stdout) == EOF) return 1;
    if (fgets(line, sizeof line, stdin) == NULL) {
        if (ferror(stdin)) fputs("Input error\n", stderr);
        return 1;
    }
    if (strchr(line, '\n') == NULL && !feof(stdin)) {
        fputs("Line may be too long; refusing a partial name.\n", stderr);
        return 1;
    }
    line[strcspn(line, "\n")] = '\0';
    printf("Hello, %s!\n", line);
    return 0;
}
```

Input `Ada` followed by Enter produces `Hello, Ada!`. This example conservatively refuses a buffer-filling line without a newline. A reusable parser should consume or otherwise handle the remaining input before retrying.

## Format a string safely — C99

```c [format.c]
#include <stdio.h>

int main(void)
{
    char label[32];
    int needed = snprintf(label, sizeof label, "%s #%d", "item", 42);
    if (needed < 0) return 1;
    if ((size_t)needed >= sizeof label) {
        fputs("Label truncated\n", stderr);
        return 1;
    }
    puts(label);
    return 0;
}
```

Output: `item #42`. With a positive capacity, `snprintf` terminates the output even when truncated. Capacity zero permits a NULL destination to measure required length; account for the extra terminator and overflow before allocating.

## Match every format to its type

| Value | printf | scanf destination |
| --- | --- | --- |
| `int` | `%d` | `%d` with `int *` |
| `unsigned` | `%u` | `%u` with `unsigned *` |
| `long` / `long long` | `%ld` / `%lld` | Corresponding pointer types |
| `size_t` — C99 | `%zu` | `%zu` with `size_t *` |
| `double` | `%f`, `%e`, `%g`, `%a` | `%lf` with `double *` |
| `float` | `%f` (promotes to double) | `%f` with `float *` |
| `long double` | `%Lf` | `%Lf` with `long double *` |
| Pointer | `%p` and cast to `void *` | `%p` with `void **` |
| String | `%s` (valid terminated string) | `%19s` for `char text[20]` |

`printf("%s", user_text)` treats input as data. `printf(user_text)` lets input become a format string and is dangerous. `%n` stores a count through a pointer; avoid exposing it to untrusted format strings. Dynamic width/precision (`%*.*f`) consume `int` arguments. C99 adds hexadecimal floating `%a` and integer length modifiers such as `hh`, `ll`, `j`, `z`, and `t`.

## Update streams and binary data

For a `+` update stream, output must not be followed directly by input without a flush or positioning operation; input must not be followed directly by output without a positioning operation, unless input encountered EOF. Use `fseek` and check success. The [file-copy recipe](../recipes/file-copy) demonstrates checked binary transfers and closure.

## Common declarations

Include the header rather than writing these declarations yourself. Parameter names below explain their roles; they do not change the ABI. `restrict` expresses an access/aliasing contract, not a bounds check.

```c
int printf(const char *restrict format, ...);
int fprintf(FILE *restrict stream, const char *restrict format, ...);
int snprintf(char *restrict output, size_t capacity, const char *restrict format, ...);
FILE *fopen(const char *restrict filename, const char *restrict mode);
int fclose(FILE *stream);
char *fgets(char *restrict output, int capacity, FILE *restrict stream);
size_t fread(void *restrict output, size_t element_size, size_t count, FILE *restrict stream);
size_t fwrite(const void *restrict input, size_t element_size, size_t count, FILE *restrict stream);
int fseek(FILE *stream, long offset, int origin);
```

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `printf`, `fprintf`, `sprintf`, `snprintf` | C90 | Write formatted text (`snprintf` is C99). |
| `vprintf`, `vfprintf`, `vsprintf`, `vsnprintf` | C90 | Format output using a `va_list` (`vsnprintf` is C99). |
| `scanf`, `fscanf`, `sscanf` | C90 | Parse formatted input from stdin, a stream, or a string. |
| `vscanf`, `vfscanf`, `vsscanf` | C99 | Scan input using a `va_list`. |
| `fopen`, `freopen` | C90 | Open a file or reopen an existing stream. |
| `fclose` | C90 | Flush and close a stream. |
| `fflush` | C90 | Deliver buffered output to the host environment. |
| `setbuf`, `setvbuf` | C90 | Choose stream buffering before other operations on the stream. |
| `fgetc`, `getc`, `getchar` | C90 | Read one byte as an unsigned-char value converted to int. |
| `fputc`, `putc`, `putchar` | C90 | Write one byte. |
| `fgets` | C90 | Read a bounded portion of a line into caller storage. |
| `fputs`, `puts` | C90 | Write a zero-terminated string. |
| `ungetc` | C90 | Push one byte back onto an input stream. |
| `fread`, `fwrite` | C90 | Transfer arrays of fixed-size elements. |
| `fseek`, `ftell`, `rewind` | C90 | Move or inspect a stream's file position. |
| `fgetpos`, `fsetpos` | C90 | Save and restore a position with an `fpos_t` object. |
| `clearerr`, `feof`, `ferror` | C90 | Manage stream end/error indicators. |
| `perror` | C90 | Describe the current errno value on stderr. |
| `remove`, `rename` | C90 | Remove a file or change its name. |
| `tmpfile`, `tmpnam` | C90 | Create a temporary binary update stream or generate a temporary name. |
| `FILE`, `fpos_t`, `size_t`, `EOF`, `FOPEN_MAX`, `FILENAME_MAX`, `BUFSIZ`, `L_tmpnam`, `TMP_MAX`, `SEEK_SET`, `SEEK_CUR`, `SEEK_END`, `stdin`, `stdout`, `stderr`, `_IOFBF`, `_IOLBF`, `_IONBF`, `NULL` | C90 | Stream types, standard streams, sentinels, and configuration constants. |
| `gets` | C90 | Historical unbounded line input; do not use. |

### `printf`, `fprintf`, `sprintf`, `snprintf` {#ref-printf}

Write formatted text (`snprintf` is C99). `printf` targets stdout; `fprintf` takes a stream; `sprintf` requires a large enough buffer and cannot bound writes. These return the number of characters written, or a negative value on an output/encoding error. `snprintf` instead returns the required length excluding the terminator: a nonnegative result >= capacity means truncation. Prefer bounded formatting.

### `vprintf`, `vfprintf`, `vsprintf`, `vsnprintf` {#ref-vprintf}

Format output using a `va_list` (`vsnprintf` is C99). The destinations and results match the non-v families. The list's subsequent state is indeterminate after use by these functions; call `va_end` and use `va_copy` when another traversal is needed.

### `scanf`, `fscanf`, `sscanf` {#ref-scanf}

Parse formatted input from stdin, a stream, or a string. Return the number of assigned items, possibly zero; return EOF for input failure before the first conversion completes. Check the exact count. Numeric input outside the destination range can cause undefined behavior, so prefer `fgets` plus `strtol` for untrusted numeric input.

### `vscanf`, `vfscanf`, `vsscanf` {#ref-vscanf}

Scan input using a `va_list`. Follow the same format and destination requirements as the ordinary scanning functions. Arguments must be pointers of exactly the required types.

### `fopen`, `freopen` {#ref-fopen}

Open a file or reopen an existing stream. Return a stream pointer on success, NULL on failure. `freopen` first attempts to close the old association, even if opening the new file fails. Modes `r`, `w`, `a` select read, truncate/write, and append; `+` allows updates, `b` selects binary mode.

### `fclose` {#ref-fclose}

Flush and close a stream. Returns zero on success, EOF on failure. Do not use the stream after this call, even when it reports failure. Final buffered writes can fail here; check it for output files.

### `fflush` {#ref-fflush}

Deliver buffered output to the host environment. Returns zero on success, EOF on failure. ISO C99 defines it for output streams, or update streams whose most recent operation was not input; `fflush(stdin)` is not portable. It does not guarantee physical disk durability.

### `setbuf`, `setvbuf` {#ref-setbuf}

Choose stream buffering before other operations on the stream. `setbuf` uses a BUFSIZ-sized caller buffer or NULL for unbuffered mode and returns nothing. `setvbuf` selects `_IOFBF`, `_IOLBF`, or `_IONBF` and returns zero on success. Keep any supplied buffer alive until the stream closes.

### `fgetc`, `getc`, `getchar` {#ref-fgetc}

Read one byte as an unsigned-char value converted to int. Return that value, or EOF on end-of-file/error. Store the result in `int` so EOF can be distinguished. `getc` may be a macro that evaluates its stream more than once; do not pass side effects. `getchar` reads stdin.

### `fputc`, `putc`, `putchar` {#ref-fputc}

Write one byte. Return the written unsigned-char value converted to int, or EOF on error. `putc` may evaluate its stream argument more than once; `putchar` writes stdout.

### `fgets` {#ref-fgets}

Read a bounded portion of a line into caller storage. For a sensible capacity >1, reads at most capacity-1 characters, keeps a newline if found, and adds a terminator on success. Returns the destination, or NULL on failure/end-of-file. The buffer is not a fresh usable string after an input error. Detect truncated lines when the application requires a full line.

### `fputs`, `puts` {#ref-fputs}

Write a zero-terminated string. `fputs` targets a stream and adds no newline; `puts` targets stdout and adds one. Both return a nonnegative value on success or EOF on error. Do not expect a character count.

### `ungetc` {#ref-ungetc}

Push one byte back onto an input stream. Returns the pushed character, or EOF on failure. At least one character of pushback is guaranteed when the character is not EOF. Success clears the EOF indicator; portable code should not demand arbitrary pushback depth.

### `fread`, `fwrite` {#ref-fread}

Transfer arrays of fixed-size elements. Return the number of whole elements read/written, not bytes unless the element size is 1. A short read may be EOF or an error; inspect indicators. A partially read element has an indeterminate value. Binary transfers of structs are not portable serialization.

### `fseek`, `ftell`, `rewind` {#ref-fseek}

Move or inspect a stream's file position. `fseek` returns zero on success; `ftell` returns a long position or -1L. For text streams, only zero offsets or saved `ftell` positions with SEEK_SET are generally portable. `rewind` returns nothing and clears error indicators; use `fseek` when error reporting matters.

### `fgetpos`, `fsetpos` {#ref-fgetpos}

Save and restore a position with an `fpos_t` object. Return zero on success, nonzero on failure. The position may include multibyte parsing state, not merely a numeric byte offset. Save and restore only for the appropriate stream/file context.

### `clearerr`, `feof`, `ferror` {#ref-clearerr}

Manage stream end/error indicators. `clearerr` clears both and returns nothing. `feof`/`ferror` return nonzero when set. Do not loop on `!feof(file)`; the EOF flag is set only after an input operation encounters the end.

### `perror` {#ref-perror}

Describe the current errno value on stderr. Writes an optional prefix, a message, and a newline. Returns nothing. Call it only when the failed operation documents meaningful errno; ISO C does not require every stdio failure to set errno.

### `remove`, `rename` {#ref-remove}

Remove a file or change its name. Return zero on success, nonzero on failure. Existing-destination replacement and removing an open file have implementation-dependent aspects in ISO C. Do not use `rename` as a universal cross-filesystem move.

### `tmpfile`, `tmpnam` {#ref-tmpfile}

Create a temporary binary update stream or generate a temporary name. `tmpfile` returns a stream or NULL, and the file is removed on normal closure/termination. `tmpnam` returns a generated name or NULL but cannot safely reserve it: avoid the race between name generation and opening. Prefer `tmpfile` when a pathname is unnecessary.

### `FILE`, `fpos_t`, `size_t`, `EOF`, `FOPEN_MAX`, `FILENAME_MAX`, `BUFSIZ`, `L_tmpnam`, `TMP_MAX`, `SEEK_SET`, `SEEK_CUR`, `SEEK_END`, `stdin`, `stdout`, `stderr`, `_IOFBF`, `_IOLBF`, `_IONBF`, `NULL` {#ref-file}

Stream types, standard streams, sentinels, and configuration constants. `FILE` is an implementation-defined stream-control type; access it through the API, not its internals. EOF is a negative int constant. Limit macros do not promise unlimited files or portable path sizes.

### `gets` {#ref-gets}

Historical unbounded line input; do not use. No buffer bound can be supplied, so an input line can overflow the destination. Removed from C11. Even for a C99 project, use `fgets` instead.

## Portability and best practices

`snprintf`, `vsnprintf`, `vscanf`, `vfscanf`, and `vsscanf` are C99 additions; the table groups related older interfaces. Annex K `_s` interfaces are optional and generally unavailable in glibc. Standard stream I/O is buffered and is not the POSIX file-descriptor API.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
