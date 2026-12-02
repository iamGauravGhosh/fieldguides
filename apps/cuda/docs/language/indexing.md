# Indexing and grid-stride loops

A grid-stride loop lets a fixed-size launch process an array larger than the number of launched threads. Every iteration advances by the total number of threads in the grid.

## Complete example

Save both <CudaDownload file="grid-stride.cu" label="grid-stride.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [grid-stride.cu]
#include "check.cuh"
#include <vector>
__global__ void fill(int* output, int n) {
    for (int i = blockIdx.x * blockDim.x + threadIdx.x;
         i < n; i += blockDim.x * gridDim.x) output[i] = 2 * i;
}
int main() {
    const int n = 1003;
    int* d = nullptr;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(int)));
    fill<<<2, 128>>>(d, n);
    CUDA_CHECK(cudaGetLastError());
    std::vector<int> output(n);
    CUDA_CHECK(cudaMemcpy(output.data(), d, n * sizeof(int), cudaMemcpyDeviceToHost));
    for (int i = 0; i < n; ++i) if (output[i] != 2 * i) return EXIT_FAILURE;
    CUDA_CHECK(cudaFree(d));
    std::puts("1003 grid-stride values verified");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 grid-stride.cu -o grid-stride
./grid-stride
```

Expected output:

```text
1003 grid-stride values verified
```

## Why it works and what to try

Thread 0 handles indices 0, 256, 512, and 768. Thread 235 handles 235, 491, and 747. Change the launch to `<<<1, 1>>>` to inspect the same work serially on the GPU. Use `size_t` arithmetic for large arrays, widening before multiplying built-in indices; these teaching inputs fit in `int`. No blocks need to communicate here.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `blockIdx.x * blockDim.x + threadIdx.x` | Linear thread index; widen before multiplying for very large inputs. |
| `grid-stride loop` | Advance by blockDim.x * gridDim.x to process more elements than launched threads. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
