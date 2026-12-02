# Thrust: algorithms before custom kernels

Thrust expresses common data-parallel operations with iterator ranges. This program sorts values, squares them, selects even squares, and reduces the selected range.

## Complete example

Save both <CudaDownload file="thrust.cu" label="thrust.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [thrust.cu]
#include "check.cuh"
#include <thrust/device_vector.h>
#include <thrust/sort.h>
#include <thrust/transform.h>
#include <thrust/copy.h>
#include <thrust/reduce.h>
#include <thrust/functional.h>
struct Square { __host__ __device__ int operator()(int x) const { return x * x; } };
struct Even { __host__ __device__ bool operator()(int x) const { return x % 2 == 0; } };
int main() {
    int input[] = {4, 1, 3, 2};
    thrust::device_vector<int> values(input, input + 4), selected(4);
    thrust::sort(values.begin(), values.end());
    thrust::transform(values.begin(), values.end(), values.begin(), Square{});
    auto end = thrust::copy_if(values.begin(), values.end(), selected.begin(), Even{});
    int total = thrust::reduce(selected.begin(), end, 0, thrust::plus<int>{});
    CUDA_CHECK(cudaDeviceSynchronize());
    if (total != 20) return EXIT_FAILURE;
    std::printf("even square sum = %d\n", total);
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 thrust.cu -o thrust
./thrust
```

Expected output:

```text
even square sum = 20
```

## Why it works and what to try

The sorted array is `[1, 2, 3, 4]`, its squares are `[1, 4, 9, 16]`, and the selected sum is 20. The output vector has capacity for the entire input, but only `[selected.begin(), end)` is valid output. Device vectors own and release storage. Catch `thrust::system_error` in applications that need recovery; per-element host indexing can trigger many tiny transfers.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `thrust::device_vector` | Owning device storage; host element access may trigger transfers. |
| `thrust::host_vector` | Owning host storage with range interoperability. |
| `thrust::sort` | Sort a valid range using a strict weak ordering. |
| `thrust::stable_sort` | Sort while preserving relative order of equivalent elements. |
| `thrust::transform` | Apply a device-callable operation to elements; respect overlap rules. |
| `thrust::copy` | Copy a range to an adequately sized compatible output. |
| `thrust::copy_if` | Write selected elements and return output end; allocate maximum output capacity. |
| `thrust::reduce` | Combine a range with a valid associative operation and initial value. |
| `thrust::transform_reduce` | Transform and combine without an explicit intermediate range. |
| `thrust::exclusive_scan` | Produce prefix totals excluding the current input; useful for output offsets. |
| `thrust::inclusive_scan` | Produce prefix totals including the current input. |
| `thrust::reduce_by_key` | Reduce adjacent equal-key runs; sort first for global grouping. |
| `thrust::unique` | Compact consecutive equivalent values; returns the new logical end. |
| `thrust::gather` | Read values through an index map; indices must be in range. |
| `thrust::scatter` | Write through an index map; avoid conflicting destination writes. |
| `thrust::sequence` | Fill a range with an arithmetic sequence. |
| `thrust::count_if` | Count elements satisfying a device-callable predicate. |
| `thrust::device_pointer_cast` | Wrap a raw device pointer for iterator dispatch; does not allocate or transfer. |
| `thrust::cuda::par.on` | Bind an algorithm policy to an explicit CUDA stream; completion behavior is algorithm/policy specific. |

## More ways to use algorithms

For prefix positions, `exclusive_scan` turns `[2, 0, 3]` into `[0, 2, 2]`. For grouped totals, sort keys and values together, then `reduce_by_key`; it combines adjacent runs rather than searching the whole range. Fancy iterators such as counting, transform, zip, and permutation iterators can avoid temporary arrays.

For raw `cudaMalloc` buffers, use a device iterator wrapper or an explicit device execution policy. A raw pointer’s C++ type does not encode its memory space. When integrating a stream, include the CUDA execution-policy header and pass `thrust::cuda::par.on(stream)`. Read the algorithm’s synchronization contract before treating a returned host scalar or iterator as asynchronously available.

## Further reading

[Official NVIDIA documentation](https://nvidia.github.io/cccl/unstable/thrust/). See [coverage and version policy](/about) for the supported scope.
