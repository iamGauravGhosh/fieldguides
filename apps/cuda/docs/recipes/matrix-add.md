# Two-dimensional matrix addition

Map the x coordinate to a matrix column and y to a row. A two-dimensional launch is an indexing convenience: the matrix still lives in a flat row-major allocation.

## Complete example

Save both <CudaDownload file="matrix-add.cu" label="matrix-add.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [matrix-add.cu]
#include "check.cuh"
#include <vector>
__global__ void add_matrix(const int* a, const int* b, int* c, int rows, int cols) {
    int x = blockIdx.x * blockDim.x + threadIdx.x;
    int y = blockIdx.y * blockDim.y + threadIdx.y;
    if (x < cols && y < rows) {
        int i = y * cols + x;
        c[i] = a[i] + b[i];
    }
}
int main() {
    const int rows = 5, cols = 7, n = rows * cols;
    const size_t bytes = n * sizeof(int);
    std::vector<int> a(n, 4), b(n, 7), c(n);
    int *da = nullptr, *db = nullptr, *dc = nullptr;
    CUDA_CHECK(cudaMalloc(&da, bytes)); CUDA_CHECK(cudaMalloc(&db, bytes));
    CUDA_CHECK(cudaMalloc(&dc, bytes));
    CUDA_CHECK(cudaMemcpy(da, a.data(), bytes, cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemcpy(db, b.data(), bytes, cudaMemcpyHostToDevice));
    dim3 block(16, 16);
    dim3 grid((cols + block.x - 1) / block.x, (rows + block.y - 1) / block.y);
    add_matrix<<<grid, block>>>(da, db, dc, rows, cols);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(c.data(), dc, bytes, cudaMemcpyDeviceToHost));
    for (int value : c) if (value != 11) return EXIT_FAILURE;
    CUDA_CHECK(cudaFree(dc)); CUDA_CHECK(cudaFree(db)); CUDA_CHECK(cudaFree(da));
    std::puts("5 x 7 matrix verified");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 matrix-add.cu -o matrix-add
./matrix-add
```

Expected output:

```text
5 x 7 matrix verified
```

## Why it works and what to try

Both bounds checks matter for the partial edge tiles. For images with a padded row stride, replace `y * cols` with the row pitch measured in elements; byte pitches returned by `cudaMallocPitch` must be converted carefully. For multiplication rather than addition, use [cuBLAS](/library/cublas), then study tiling if you need a custom operation.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
