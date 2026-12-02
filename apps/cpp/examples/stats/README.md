# Multi-file C++20 project

The files match the [lesson](../../docs/learn/multiple-files.md) and [GNU Make guide](../../docs/gcc/makefiles.md). `total` requires that the integer sum fits in int. Local validation checks syntax only. CI compiles, links, runs, and compares output.

For your own learning, outside repository validation:

```sh
make
./build/stats-demo
make clean
```
