# Decode a binary field

A protocol defines bytes and their order. Your host's struct layout does not. This example requires 8-bit bytes and an exact 32-bit unsigned type; these are common GCC targets but not universal ISO C requirements.

```c [binary-data.c]
#include <limits.h>
#include <stdint.h>
#include <inttypes.h>
#include <stdio.h>

#if CHAR_BIT != 8 || !defined(UINT32_MAX)
#error This format requires 8-bit bytes and uint32_t
#endif

static uint32_t read_be32(const unsigned char bytes[4])
{
    return ((uint32_t)bytes[0] << 24) |
           ((uint32_t)bytes[1] << 16) |
           ((uint32_t)bytes[2] << 8) |
           (uint32_t)bytes[3];
}

static void write_be32(unsigned char bytes[4], uint32_t value)
{
    bytes[0] = (unsigned char)(value >> 24);
    bytes[1] = (unsigned char)(value >> 16);
    bytes[2] = (unsigned char)(value >> 8);
    bytes[3] = (unsigned char)value;
}

int main(void)
{
    unsigned char bytes[4];
    write_be32(bytes, UINT32_C(0x12345678));
    printf("value=%" PRIx32 "\n", read_be32(bytes));
    return 0;
}
```

Output: `value=12345678`. The explicit conversions ensure shifts happen in the intended unsigned type rather than after an unsuitable int promotion. The interface requires at least four accessible bytes. Add length checks at the boundary that receives the packet or file buffer.
