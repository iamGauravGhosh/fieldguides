# Managed memory

Managed memory gives the CPU and GPU a shared allocation address. It reduces explicit copying in small programs, but does not remove synchronization or placement costs.

## Complete example

Save both <CudaDownload file="managed.cu" label="managed.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [managed.cu]
#include "check.cuh"
__global__ void square(int* values, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) values[i] *= values[i];
}
int main() {
    int* values = nullptr;
    CUDA_CHECK(cudaMallocManaged(&values, 8 * sizeof(int)));
    for (int i = 0; i < 8; ++i) values[i] = i;
    square<<<1, 32>>>(values, 8);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaDeviceSynchronize()); // Before the CPU reads values.
    for (int i = 0; i < 8; ++i) {
        if (values[i] != i * i) return EXIT_FAILURE;
    }
    CUDA_CHECK(cudaFree(values));
    std::puts("8 managed squares verified");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 managed.cu -o managed
./managed
```

Expected output:

```text
8 managed squares verified
```

## Why it works and what to try

For a second use, allocate a large working set once and keep it on the GPU across several kernels. Use `cudaMemAdvise` and the toolkit’s prefetch API only after querying support and profiling migration. Never read or free this buffer from the host while the kernel is using it. On systems with limited managed-memory support, CPU access during GPU work is more restrictive.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaMallocManaged` | Allocate a managed CPU/GPU address; synchronize access and release with cudaFree. |
| `cudaMemAdvise` | Provide placement/access advice; advice is not a synchronization operation. |
| `cudaMemPrefetchAsync` | Request placement in a stream; signature and location descriptors depend on toolkit version. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__MEMORY.html). See [coverage and version policy](/about) for the supported scope.
