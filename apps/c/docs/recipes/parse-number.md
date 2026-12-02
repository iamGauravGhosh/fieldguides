# Parse a command-line number

Accept exactly one decimal argument in the range 1–1000. This grammar allows strtol's leading whitespace and optional plus sign, but no trailing characters. Reject those prefixes explicitly if your application's grammar is stricter.

```c [parse-number.c]
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[])
{
    if (argc != 2) {
        fprintf(stderr, "Usage: %s number\n", argv[0]);
        return EXIT_FAILURE;
    }
    char *end;
    errno = 0;
    long number = strtol(argv[1], &end, 10);
    if (end == argv[1] || *end != '\0' || errno == ERANGE ||
        number < 1 || number > 1000) {
        fputs("Expected a decimal integer from 1 to 1000\n", stderr);
        return EXIT_FAILURE;
    }
    printf("Accepted: %ld\n", number);
    return EXIT_SUCCESS;
}
```

```sh
./parse-number 42
./parse-number 42junk
./parse-number 1001
```

The first prints `Accepted: 42`; the others fail. Four checks serve different purposes: any digits, full consumption, library range, application range. `atoi` cannot make these distinctions. See [stdlib](../library/stdlib).
