# cuBLAS: vector and matrix mathematics

SAXPY means `y = alpha * x + y`. The host prepares the buffers and cuBLAS supplies the GPU implementation. This is a useful first step before matrix multiplication.

## Complete example

Save both <CudaDownload file="cublas.cu" label="cublas.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [cublas.cu]
#include "check.cuh"
#include <cublas_v2.h>
void blas_check(cublasStatus_t status) {
    if (status != CUBLAS_STATUS_SUCCESS) {
        std::fprintf(stderr, "cuBLAS status %d\n", int(status));
        std::exit(EXIT_FAILURE);
    }
}
int main() {
    float x[] = {1, 2, 3, 4}, y[] = {10, 20, 30, 40};
    float *dx = nullptr, *dy = nullptr, alpha = 2;
    cublasHandle_t handle;
    CUDA_CHECK(cudaMalloc(&dx, sizeof(x))); CUDA_CHECK(cudaMalloc(&dy, sizeof(y)));
    CUDA_CHECK(cudaMemcpy(dx, x, sizeof(x), cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemcpy(dy, y, sizeof(y), cudaMemcpyHostToDevice));
    blas_check(cublasCreate(&handle));
    blas_check(cublasSaxpy(handle, 4, &alpha, dx, 1, dy, 1));
    CUDA_CHECK(cudaMemcpy(y, dy, sizeof(y), cudaMemcpyDeviceToHost));
    for (int i = 0; i < 4; ++i) if (y[i] != 12.0f * (i + 1)) return EXIT_FAILURE;
    blas_check(cublasDestroy(handle)); CUDA_CHECK(cudaFree(dy)); CUDA_CHECK(cudaFree(dx));
    std::puts("cuBLAS SAXPY verified: 12 24 36 48");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 cublas.cu -lcublas -o cublas
./cublas
```

Expected output:

```text
cuBLAS SAXPY verified: 12 24 36 48
```

## Why it works and what to try

The default pointer mode reads `alpha` from host memory; setting device pointer mode changes that contract. Increments of 1 mean contiguous vectors. Reuse handles, set their stream explicitly for asynchronous pipelines, and check `cublasStatus_t` separately from `cudaError_t`. For GEMM, document dimensions, leading dimensions, transposes, and the default column-major layout before calling.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cublasCreate` | Create a BLAS handle; amortize setup by reusing it. |
| `cublasSetStream` | Associate the handle with a stream; coordinate shared handle/workspace use. |
| `cublasSaxpy` | Compute y = alpha*x + y for float vectors; n and increments are elements. |
| `cublasSgemm` | Float matrix multiply/add; column-major layout and leading dimensions matter. |
| `cublasSetPointerMode` | Choose host/device location of scalar parameters; match each call’s pointers. |
| `cublasDestroy` | Release the handle after required completion/resource coordination. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cublas/index.html). See [coverage and version policy](/about) for the supported scope.
