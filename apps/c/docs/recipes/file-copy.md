# Copy a file with checked I/O

This example accepts **distinct input and output paths**. Opening the output truncates it. Do not pass the same file through the same name, aliases, hard links, or symlinks: ISO C99 has no portable way to establish that two arbitrary paths name different files. A production copy utility needs platform-specific identity checks and a safer replacement policy.

```c [file-copy.c]
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[])
{
    if (argc != 3) {
        fputs("Usage: file-copy source distinct-destination\n", stderr);
        return EXIT_FAILURE;
    }
    FILE *input = fopen(argv[1], "rb");
    if (!input) { fputs("Cannot open source\n", stderr); return EXIT_FAILURE; }
    FILE *output = fopen(argv[2], "wb");
    if (!output) {
        fputs("Cannot open destination\n", stderr);
        fclose(input);
        return EXIT_FAILURE;
    }

    int status = EXIT_FAILURE;
    unsigned char buffer[4096];
    size_t count;
    while ((count = fread(buffer, 1, sizeof buffer, input)) != 0) {
        size_t written = 0;
        while (written < count) {
            size_t n = fwrite(buffer + written, 1, count - written, output);
            if (n == 0 || ferror(output)) goto cleanup;
            written += n;
        }
    }
    if (ferror(input)) goto cleanup;
    status = EXIT_SUCCESS;

cleanup:
    if (fclose(input) == EOF) status = EXIT_FAILURE;
    if (fclose(output) == EOF) status = EXIT_FAILURE;
    if (status != EXIT_SUCCESS) fputs("Copy failed; destination may be partial\n", stderr);
    return status;
}
```

The read operation controls the loop. A short read is not interpreted as EOF until the indicator is checked. Writes are handled by actual progress, and final closure can still fail. This is not atomic replacement, does not preserve file metadata, and does not promise disk durability. See [stdio](../library/stdio).
