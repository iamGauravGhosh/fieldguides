# Multiple files and device linking

Ordinary host declarations link much like other C++ programs. Device calls across `.cu` translation units need relocatable device code and a device-link stage. Keep declarations in a header and definitions in one source file.

```cpp [math.cuh]
#pragma once
__device__ int square(int value);
```

```cpp [math.cu]
#include "math.cuh"
__device__ int square(int value) { return value * value; }
```

```cpp [main.cu]
#include "check.cuh"
#include "math.cuh"
__global__ void compute(int* output) { *output = square(7); }
int main() {
    int *device = nullptr, result = 0;
    CUDA_CHECK(cudaMalloc(&device, sizeof(int)));
    compute<<<1, 1>>>(device); CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(&result, device, sizeof(int), cudaMemcpyDeviceToHost));
    CUDA_CHECK(cudaFree(device));
    if (result != 49) return EXIT_FAILURE;
    std::printf("separate result = %d\n", result);
}
```

Save the files together with <CudaDownload file="check.cuh" label="check.cuh" />. The repository also packages them under `examples/separate`.

```sh
nvcc -std=c++17 -arch=sm_75 -rdc=true -c math.cu -o math.o
nvcc -std=c++17 -arch=sm_75 -rdc=true -c main.cu -o main.o
nvcc -arch=sm_75 math.o main.o -o separate
./separate
```

Expected output:

```text
separate result = 49
```

The final NVCC invocation performs device linking. Use consistent architecture and ABI options across files. An ordinary host linker cannot silently substitute for this stage. Templates needed by several device translation units usually require visible definitions in headers or intentional instantiation. NVCC can also handle the compile/link sequence in one command with `-rdc=true main.cu math.cu`.

For CMake projects, enable the CUDA language, set the desired standard/architectures, and use `CUDA_SEPARABLE_COMPILATION` for targets needing cross-file device calls. Link compiled toolkit libraries explicitly, e.g. `-lcublas`.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-compiler-driver-nvcc/index.html). See [coverage and version policy](/about) for the supported scope.
