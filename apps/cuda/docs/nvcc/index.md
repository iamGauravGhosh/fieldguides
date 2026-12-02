# NVCC and the build toolchain

NVCC is a compiler driver: it separates host and device compilation, invokes a supported host C++ compiler, and coordinates device code packaging and linking. The GPU driver executes the resulting program; NVCC is not the runtime.

| Task | Guide |
| --- | --- |
| Understand commands, flags, and language modes | [Compiler basics](/nvcc/compiler) |
| Select architectures and PTX fallback | [Target architectures](/nvcc/architectures) |
| Build across translation units | [Separate compilation](/nvcc/separate-compilation) |
| Find bad accesses and synchronization | [Debugging](/nvcc/debugging) |
| Measure transfers, kernels and bottlenecks | [Profiling](/nvcc/profiling) |
| Diagnose common failures | [Troubleshooting](/nvcc/troubleshooting) |

The teaching commands use C++17 and `sm_75`. Always choose your target intentionally. This documentation baseline is CUDA 13.0; flags added later are labeled. Compiling is possible on many machines without a GPU, but running a kernel requires suitable hardware and a compatible driver.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-compiler-driver-nvcc/index.html). See [coverage and version policy](/about) for the supported scope.
