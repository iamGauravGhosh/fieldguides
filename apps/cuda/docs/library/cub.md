# CUB: device, block, and warp primitives

CUB gives lower-level collective algorithms with explicit storage control. The device-wide sum uses a two-call workspace query, then reuses that allocation for the real operation.

## Complete example

Save both <CudaDownload file="cub.cu" label="cub.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [cub.cu]
#include "check.cuh"
#include <cub/cub.cuh>
int main() {
    int input[] = {1, 2, 3, 4}, result = 0;
    int *d = nullptr, *total = nullptr;
    void* scratch = nullptr;
    size_t bytes = 0;
    CUDA_CHECK(cudaMalloc(&d, sizeof(input))); CUDA_CHECK(cudaMalloc(&total, sizeof(int)));
    CUDA_CHECK(cudaMemcpy(d, input, sizeof(input), cudaMemcpyHostToDevice));
    CUDA_CHECK(cub::DeviceReduce::Sum(scratch, bytes, d, total, 4));
    CUDA_CHECK(cudaMalloc(&scratch, bytes));
    CUDA_CHECK(cub::DeviceReduce::Sum(scratch, bytes, d, total, 4));
    CUDA_CHECK(cudaMemcpy(&result, total, sizeof(int), cudaMemcpyDeviceToHost));
    CUDA_CHECK(cudaFree(scratch)); CUDA_CHECK(cudaFree(total)); CUDA_CHECK(cudaFree(d));
    if (result != 10) return EXIT_FAILURE;
    std::printf("CUB sum = %d\n", result);
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 cub.cu -o cub
./cub
```

Expected output:

```text
CUB sum = 10
```

## Why it works and what to try

The query computes required storage, not the answer. Reuse scratch only after its previous operation completes; overlapping operations in different streams need independent storage or an explicit dependency. For prefix offsets use `cub::DeviceScan::ExclusiveSum`; for in-kernel collaboration use `cub::BlockReduce` with one `TempStorage` per block and a matching launch width.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cub::DeviceReduce::Sum` | Device-wide sum with explicit output and workspace query/reuse. |
| `cub::DeviceScan::ExclusiveSum` | Device-wide prefix sum excluding each current element. |
| `cub::DeviceScan::InclusiveSum` | Device-wide prefix sum including each current element. |
| `cub::DeviceRadixSort::SortKeys` | Sort supported keys with explicit input/output buffers and scratch. |
| `cub::DeviceSelect::Flagged` | Compact flagged inputs; consume the actual selected count. |
| `cub::DeviceHistogram` | Compute supported histogram layouts; configure bin/level semantics carefully. |
| `cub::BlockReduce` | Block collective with matching template/launch width and shared TempStorage. |
| `cub::BlockScan` | Block prefix collective; respect storage reuse barriers. |
| `cub::WarpReduce` | Warp collective with the documented logical-warp participation rules. |

## Further reading

[Official NVIDIA documentation](https://nvidia.github.io/cccl/unstable/cub/). See [coverage and version policy](/about) for the supported scope.
