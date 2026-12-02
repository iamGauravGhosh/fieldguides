# Compile CUDA with NVCC

A `.cu` file may contain both CPU code and GPU kernels. NVCC handles their compilation paths and normally links the CUDA runtime for an executable.

```sh
nvcc --version
nvcc -std=c++17 -arch=sm_75 -O2 vector-add.cu -o vector-add
nvcc -std=c++17 -arch=sm_75 -O2 -lineinfo vector-add.cu -o vector-add
```

The second build adds source-location information useful for profiling and diagnostics. Select a host compiler with `-ccbin /path/to/g++`; use a version supported by your toolkit. Do not make `--allow-unsupported-compiler` the default workaround for an incompatible toolchain.

| Option | Meaning |
| --- | --- |
| `-std=c++17` | Explicit host/device C++ language mode. |
| `-I path`, `-DNAME=value` | Header search path and preprocessor definition. |
| `-O2` / `-O3` | Optimization level; measure the resulting program. |
| `-Xcompiler=-Wall,-Wextra` | Forward supported warning flags to a GNU-like host compiler. |
| `-Xptxas=-v` | Ask the device assembler for resource usage. |
| `-lineinfo` | Device source line information without full device debug mode. |
| `-G` | Device debug information; performance can change substantially. |
| `-c` | Compile to an object, without the final executable link. |
| `-E` | Preprocess only; not a syntax/type check. |
| `--use_fast_math` | Change floating-point behavior; validate accuracy before using. |

This workspace’s local CUDA checks use `--fdevice-syntax-only` when the installed NVCC supports it, combined with GNU host `-fsyntax-only` and compile-only mode. That option is newer than the 13.0 baseline; on older NVCC the checker explicitly reports preprocessing-only coverage. CI compiles/links examples with the baseline toolchain.

For specialized flags, prefer the installed `nvcc --help` and the manual matching that exact toolkit version. A header or language feature compiling in the host pass says nothing about its device availability.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-compiler-driver-nvcc/index.html). See [coverage and version policy](/about) for the supported scope.
