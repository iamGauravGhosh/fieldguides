# Filesystem paths and operations

A path is a structured name for a filesystem location. Filesystem operations inspect or change the external environment.

## `<filesystem>` {#header-filesystem}

Include `#include <filesystem>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::filesystem::path` | Own path text with platform-specific native encoding and path decomposition. |
| `filesystem::exists` | Query existence; overload with error_code avoids ordinary filesystem_error reporting. |
| `filesystem::directory_iterator` | Traverse one directory; order is unspecified. |
| `filesystem::recursive_directory_iterator` | Traverse a directory tree subject to options and error handling. |
| `filesystem::create_directories` | Create missing parent directories; return whether creation occurred. |
| `filesystem::file_size` | Return byte size for a suitable file; errors must be handled. |
| `filesystem::remove` | Remove one file or empty directory; remove_all recursively removes a tree. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [paths.cpp]
#include <cassert>
#include <filesystem>
int main() {
    namespace fs = std::filesystem;
    const fs::path file = fs::path{"notes"} / "chapter.txt";
    assert(file.filename() == "chapter.txt");
    assert(file.extension() == ".txt");
    assert(file.stem() == "chapter");
}
```

## Use it another way

```cpp [filesystem-error.cpp]
#include <filesystem>
#include <iostream>
#include <system_error>
int main() {
    std::error_code error;
    const auto current = std::filesystem::current_path(error);
    if (error) { std::cerr << error.message() << '\n'; return 1; }
    std::cout << current.filename().string() << '\n';
}
```

## Contracts, cost, and pitfalls

Path construction does not access the filesystem or validate existence. Prefer / composition to concatenating separators. Many operations have throwing and error_code overloads; allocation can still throw. A successful exists check does not guarantee a later open succeeds: another process can change the filesystem. Symlinks and permissions matter. Directory iteration order is unspecified. Be explicit before destructive operations such as remove_all; never feed unchecked user paths to deletion code.

## See also

[files](/library/fstream) · [errors](/library/system_error) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
