# Files with RAII streams

File streams close their files when destroyed. Always check opening and every important I/O operation.

## `<fstream>` {#header-fstream}

Include `#include <fstream>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::ifstream` | Input file stream; construct from a path and optional open mode. |
| `std::ofstream` | Output file stream; normal output opening truncates an existing file. |
| `std::fstream` | Combined input/output stream; mode and positioning rules matter. |
| `std::ios::binary` | Disable text-mode translation where the platform distinguishes it. |
| `std::ios::app` | Seek to end before each write; ate initially seeks to end once. |
| `fstream::close` | Close explicitly so a failure can be checked before destruction. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [file-write.cpp]
#include <fstream>
#include <iostream>
int main() {
    std::ofstream out{"fieldguide-example.txt"};
    if (!out) { std::cerr << "Open failed\n"; return 1; }
    out << "A line of text\n";
    out.close();
    if (!out) { std::cerr << "Write or close failed\n"; return 1; }
}
```

## Use it another way

```cpp [file-read.cpp]
#include <fstream>
#include <iostream>
#include <string>
int main() {
    std::ifstream in{"fieldguide-example.txt"};
    if (!in) { std::cerr << "Open failed\n"; return 1; }
    std::string line;
    while (std::getline(in, line)) std::cout << line << '\n';
    if (!in.eof()) { std::cerr << "Read failed\n"; return 1; }
}
```

## Contracts, cost, and pitfalls

Run the writer before the reader in a scratch directory; the writer replaces the named file. Destructors cannot conveniently report close failures, so close/check when data integrity matters. Binary mode does not define portable object serialization: padding, endianness, and representation remain issues. Avoid mixing formatted and raw I/O without a clear format. Do not serialize pointers or class object bytes as persistent data. Stream I/O can fail due to permissions, disk space, or device errors.

## See also

[filesystem](/library/filesystem) · [console streams](/library/iostream) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
