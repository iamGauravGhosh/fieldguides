# Count values with atomics

Many threads can update the same bin. An atomic addition prevents two increments from overwriting each other. This version favors clarity over speed.

## Complete example

Save both <CudaDownload file="histogram.cu" label="histogram.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [histogram.cu]
#include "check.cuh"
#include <vector>
__global__ void count_bins(const int* input, int* bins, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) atomicAdd(&bins[input[i]], 1);
}
int main() {
    const int n = 1003, bin_count = 16;
    std::vector<int> input(n), bins(bin_count);
    for (int i = 0; i < n; ++i) input[i] = i % bin_count;
    int *d = nullptr, *b = nullptr;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(int)));
    CUDA_CHECK(cudaMalloc(&b, bin_count * sizeof(int)));
    CUDA_CHECK(cudaMemcpy(d, input.data(), n * sizeof(int), cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemset(b, 0, bin_count * sizeof(int)));
    count_bins<<<(n + 127) / 128, 128>>>(d, b, n);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(bins.data(), b, bin_count * sizeof(int), cudaMemcpyDeviceToHost));
    for (int i = 0; i < bin_count; ++i) {
        if (bins[i] != n / bin_count + (i < n % bin_count)) return EXIT_FAILURE;
    }
    CUDA_CHECK(cudaFree(b)); CUDA_CHECK(cudaFree(d));
    std::puts("16 histogram bins verified");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 histogram.cu -o histogram
./histogram
```

Expected output:

```text
16 histogram bins verified
```

## Why it works and what to try

The inputs are guaranteed to lie in `[0, 16)`. Validate or clamp untrusted values before indexing. Zeroing bins is essential. Atomics protect each update, but do not form a grid-wide barrier. When many values land in one bin, use per-block histograms and merge them, or use a library implementation.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
