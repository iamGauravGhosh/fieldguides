# A block reduction, step by step

Each block sums a slice into shared memory, then writes one partial sum. The CPU combines those partials. This deliberately simple integer example makes synchronization visible.

## Complete example

Save both <CudaDownload file="block-reduce.cu" label="block-reduce.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [block-reduce.cu]
#include "check.cuh"
#include <vector>
__global__ void block_sum(const int* input, int* partial, int n) {
    __shared__ int tile[128];
    int t = threadIdx.x;
    int i = blockIdx.x * blockDim.x + t;
    tile[t] = i < n ? input[i] : 0;
    __syncthreads();
    for (int offset = 64; offset > 0; offset /= 2) {
        if (t < offset) tile[t] += tile[t + offset];
        __syncthreads();
    }
    if (t == 0) partial[blockIdx.x] = tile[0];
}
int main() {
    const int n = 1003, blocks = (n + 127) / 128;
    std::vector<int> input(n, 1), partial(blocks);
    int *d = nullptr, *p = nullptr;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(int)));
    CUDA_CHECK(cudaMalloc(&p, blocks * sizeof(int)));
    CUDA_CHECK(cudaMemcpy(d, input.data(), n * sizeof(int), cudaMemcpyHostToDevice));
    block_sum<<<blocks, 128>>>(d, p, n); // This kernel requires exactly 128 threads.
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(partial.data(), p, blocks * sizeof(int), cudaMemcpyDeviceToHost));
    int total = 0;
    for (int value : partial) total += value;
    CUDA_CHECK(cudaFree(p)); CUDA_CHECK(cudaFree(d));
    if (total != n) return EXIT_FAILURE;
    std::printf("sum = %d\n", total);
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 block-reduce.cu -o block-reduce
./block-reduce
```

Expected output:

```text
sum = 1003
```

## Why it works and what to try

Out-of-range threads contribute zero and still reach every barrier. An early return before `__syncthreads()` would break the collective. This implementation assumes exactly 128 threads and a power-of-two reduction width. For production device-wide sums, prefer [CUB](/library/cub). Floating-point addition changes with reduction order; compare results with a tolerance.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
