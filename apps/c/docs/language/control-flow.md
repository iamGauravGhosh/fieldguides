# Decisions & loops

A condition treats zero as false and a nonzero value as true. A null pointer is false in a condition. Choose a control structure that makes the stopping rule obvious.

## Choose a branch

```c [decisions.c]
#include <stdio.h>

int main(void)
{
    int temperature = 18;
    if (temperature < 0) {
        puts("Freezing");
    } else if (temperature < 20) {
        puts("Cool");
    } else {
        puts("Warm");
    }
    return 0;
}
```

Output: `Cool`. Use braces even for a one-statement branch: later edits remain safe. An `else` belongs to the closest unmatched `if`.

## Repeat with a clear bound

```c [loops.c]
#include <stdio.h>

int main(void)
{
    int sum = 0;
    for (int i = 1; i <= 5; ++i) {
        sum += i;
    }
    printf("sum=%d\n", sum);

    int attempts = 3;
    while (attempts > 0) {
        printf("attempt %d\n", attempts);
        --attempts;
    }
    return 0;
}
```

Output begins `sum=15`. The `for (int i = ...)` declaration is C99. `while` may run zero times. `do { ... } while (condition);` runs at least once and needs its final semicolon.

`break` exits the innermost loop or switch. `continue` starts the next loop iteration; in a `for` loop it proceeds to the update expression, while in a `while` loop it proceeds to the condition. Ensure progress still happens.

## Switch on discrete choices

```c [switch.c]
#include <stdio.h>

int main(void)
{
    int command = 2;
    switch (command) {
    case 1:
        puts("Open");
        break;
    case 2:
    case 3:
        puts("Save");
        break;
    default:
        puts("Unknown command");
        break;
    }
    return 0;
}
```

A `switch` accepts an integer expression, not a string. `case` labels require integer constant expressions. Execution falls through into the next case unless control leaves. For C99, document intentional fallthrough in a comment; GCC can warn about accidental cases with `-Wimplicit-fallthrough`.

## Early returns and cleanup

An early return can keep the successful path readable. When several resources need cleanup, a forward `goto cleanup;` can centralize releases. Never jump into the scope of a variably modified object. See the [file-copy recipe](../recipes/file-copy) for structured cleanup.

## Expression, null and compound statements

An expression followed by a semicolon is an expression statement, such as `++count;`. A semicolon by itself is a null statement: it deliberately does nothing. Accidental forms such as `while (condition);` can therefore create an empty loop rather than controlling the following block. Mark intentionally empty bodies clearly.

A compound statement is a brace-delimited block. C99 permits declarations mixed with statements inside it; names declared there have the corresponding block scope. In C99 a label must precede a statement, not a declaration alone. A block supplies a statement when a case needs local declarations:

```c
/* Fragment inside a switch. */
case 1: {
    int temporary = 42;
    use_value(temporary);
    break;
}
```

Alternatively, a labeled null statement can precede a later declaration where the enclosing block permits it. C23 relaxes label placement, but that does not make the later spelling portable C99. Labels have function scope and do not by themselves create blocks.
