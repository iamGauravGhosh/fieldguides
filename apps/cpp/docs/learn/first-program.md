# Your first C++ program

A source file is a text file containing C++ instructions. Use a `.cpp` extension so your tools recognize it.

## Check your compiler

```sh
g++ --version
```

On Debian or Ubuntu, install the distribution's `g++` package; on Fedora use `gcc-c++`; on Arch use `gcc`. The compiler and its C++ standard library are separate parts of the toolchain. This guide uses GNU g++ with libstdc++.

## Say hello

```cpp [hello.cpp]
#include <iostream>

int main() {
    std::cout << "Hello, C++!\n";
}
```

Expected output:

```text
Hello, C++!
```

`#include` makes library declarations visible. `main` is where a hosted program starts. Braces group instructions. `std::cout` writes text to standard output; `<<` sends the text to that stream. `\n` ends the line. A semicolon ends the statement. Falling off the end of `main` returns success.

## Compile and run

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -g hello.cpp -o hello
./hello
```

Run these commands in the directory containing the file. `-o hello` names the executable; `./hello` runs it on Linux. If compilation reports an error, fix the first diagnostic and compile again. A source file is not the executable.

## Change the program

```cpp [greeting.cpp]
#include <iostream>
#include <string>

int main() {
    const std::string name = "Ada";
    std::cout << "Hello, " << name << "!\n";
}
```

Expected output:

```text
Hello, Ada!
```

`std::string` owns text. `const` says that this variable cannot be reassigned. Keep `std::` visible while learning: it identifies names supplied by the standard library.

Next: [values and input](/learn/values-and-input).
