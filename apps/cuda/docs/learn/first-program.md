# Your first CUDA program

A kernel is a function executed by many GPU threads. This program adds two arrays: thread `i` computes `c[i] = a[i] + b[i]`. The CPU prepares inputs, sends them to the GPU, launches work, and retrieves the answer.

## Complete example

Save both <CudaDownload file="vector-add.cu" label="vector-add.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [vector-add.cu]
#include "check.cuh"
#include <vector>
__global__ void add(const int* a, const int* b, int* c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) c[i] = a[i] + b[i];
}
int main() {
    const int n = 1003; // Deliberately not a multiple of the block size.
    const size_t bytes = n * sizeof(int);
    std::vector<int> a(n, 2), b(n, 3), c(n);
    int *da = nullptr, *db = nullptr, *dc = nullptr;
    CUDA_CHECK(cudaMalloc(&da, bytes));
    CUDA_CHECK(cudaMalloc(&db, bytes));
    CUDA_CHECK(cudaMalloc(&dc, bytes));
    CUDA_CHECK(cudaMemcpy(da, a.data(), bytes, cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemcpy(db, b.data(), bytes, cudaMemcpyHostToDevice));
    const int threads = 128;
    const int blocks = (n + threads - 1) / threads;
    add<<<blocks, threads>>>(da, db, dc, n);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaDeviceSynchronize());
    CUDA_CHECK(cudaMemcpy(c.data(), dc, bytes, cudaMemcpyDeviceToHost));
    for (int value : c) if (value != 5) return EXIT_FAILURE;
    CUDA_CHECK(cudaFree(dc));
    CUDA_CHECK(cudaFree(db));
    CUDA_CHECK(cudaFree(da));
    std::puts("1003 sums verified: 2 + 3 = 5");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 vector-add.cu -o vector-add
./vector-add
```

Expected output:

```text
1003 sums verified: 2 + 3 = 5
```

## Why it works and what to try

`<<<8, 128>>>` starts 1,024 threads. Only indices 0–1,002 access arrays; the last 21 threads do nothing. `cudaMalloc` takes bytes, while the kernel takes an element count. The launch error check catches invalid configurations; synchronization also exposes failures during execution. The extra synchronization makes this first lesson explicit; a blocking device-to-host copy in the same ordering also waits for its data.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
