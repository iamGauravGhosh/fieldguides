# Read a text file with checked errors

Let a stream own the handle, but report opening and reading failures explicitly.

## A command-line program

```cpp [read-lines.cpp]
// run: manual
#include <fstream>
#include <iostream>
#include <string>
int main(int argc, char** argv) {
    if (argc != 2) { std::cerr << "Usage: read-lines PATH\n"; return 1; }
    std::ifstream input{argv[1]};
    if (!input) { std::cerr << "Could not open file\n"; return 1; }
    std::size_t line_number = 0;
    for (std::string line; std::getline(input, line);) {
        std::cout << ++line_number << ": " << line << '\n';
    }
    if (!input.eof()) { std::cerr << "Read failed\n"; return 1; }
    if (!std::cout) { std::cerr << "Output failed\n"; return 1; }
}
```

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic read-lines.cpp -o read-lines
./read-lines notes.txt
```

For a file containing `first` and `second` on separate lines, the program prints `1: first` and `2: second`. This example needs a real path and is syntax-checked, but not automatically executed by the example runner.

## Design choices

The stream closes on every return. getline removes the newline and accepts a final unterminated line. On platforms reading foreign text, carriage returns may remain and need a deliberate normalization policy. For binary data use read/write with binary mode and an explicit byte format. For huge files, process incrementally rather than loading everything without a limit.

If your API returns a result rather than printing diagnostics, use expected in C++23 or a documented error type. Do not check exists and assume the file will remain accessible; attempt the open itself.

See [fstream](/library/fstream), [filesystem](/library/filesystem), and [error codes](/library/system_error).
