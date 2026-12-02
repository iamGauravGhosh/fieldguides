# libcu++: C++ facilities on host and device

libcu++ provides CUDA-aware C++ facilities. This example uses a fixed-size array and a tuple inside a kernel. A `cuda::std` container does not automatically allocate or move data between CPU and GPU.

## Complete example

Save both <CudaDownload file="libcudacxx.cu" label="libcudacxx.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [libcudacxx.cu]
#include "check.cuh"
#include <cuda/std/array>
#include <cuda/std/tuple>
__global__ void compute(int* result) {
    cuda::std::array<int, 3> values{2, 4, 6};
    auto pair = cuda::std::make_tuple(values[0] + values[1], values[2]);
    *result = cuda::std::get<0>(pair) + cuda::std::get<1>(pair);
}
int main() {
    int *d = nullptr, result = 0;
    CUDA_CHECK(cudaMalloc(&d, sizeof(int)));
    compute<<<1, 1>>>(d); CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(&result, d, sizeof(int), cudaMemcpyDeviceToHost));
    CUDA_CHECK(cudaFree(d));
    if (result != 12) return EXIT_FAILURE;
    std::printf("libcu++ result = %d\n", result);
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 libcudacxx.cu -o libcudacxx
./libcudacxx
```

Expected output:

```text
libcu++ result = 12
```

## Why it works and what to try

Use `<cuda/std/...>` for supported C++ Standard Library counterparts and `<cuda/...>` for extensions such as scoped atomics and barriers. Availability depends on the bundled CCCL version, language mode, and target. A host `std::vector` is not a GPU vector. For bulk parallel algorithms use Thrust; for non-owning views, use supported span/mdspan facilities with the required C++ mode.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cuda::std::array` | Fixed-size aggregate storage; location follows the containing object. |
| `cuda::std::tuple` | Heterogeneous values with supported host/device operations. |
| `cuda::std::pair` | Two values; memory location follows its object. |
| `cuda::std::optional` | Optional in-place value; access only when engaged. |
| `cuda::std::span` | Non-owning view with C++20 mode/support; does not extend memory lifetime. |
| `<cuda/std/type_traits>` | Compile-time type queries; inspect bundled CCCL support. |
| `cuda::std::complex` | Supported complex-number representation/operations; not a parallel algorithm. |

## Standard-library family map

| Family | Examples and use |
| --- | --- |
| Algorithms / numerics | Supported sequential operations on accessible values; use Thrust for bulk GPU algorithms. |
| Containers / views | Fixed-size array, span, mdspan where available; views do not own storage. |
| Type support / concepts | Traits, limits, type relations, compile-time constraints. |
| Utilities | Tuples, pairs, optional values, forwarding, move and exchange. |
| Synchronization / time | Supported atomics, barriers, semaphores and time facilities with device constraints. |
| C compatibility / math | Supported numeric, byte and math facilities; no assumption of host I/O availability. |
| Execution / ranges | Availability depends on CCCL release and language mode; consult your installed version. |

The [official family matrix](https://nvidia.github.io/cccl/unstable/libcudacxx/standard_api.html) covers current development documentation, which may be ahead of CUDA 13.0. Check installed headers and release notes before adopting a newer facility. Host `std::thread`, filesystem access, and an ordinary `std::vector` are not made GPU-callable by including a `cuda/std` header.

## Further reading

[Official NVIDIA documentation](https://nvidia.github.io/cccl/unstable/libcudacxx/). See [coverage and version policy](/about) for the supported scope.
