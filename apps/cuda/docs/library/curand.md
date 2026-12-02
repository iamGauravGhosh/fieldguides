# cuRAND: reproducible random streams

cuRAND supplies random generators. This host API example fills device memory with single-precision uniform samples, copies them back, and verifies the documented range.

## Complete example

Save both <CudaDownload file="curand.cu" label="curand.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [curand.cu]
#include "check.cuh"
#include <curand.h>
#include <vector>
void random_check(curandStatus_t status) {
    if (status != CURAND_STATUS_SUCCESS) std::exit(EXIT_FAILURE);
}
int main() {
    const int n = 1024;
    float* d = nullptr;
    curandGenerator_t generator;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(float)));
    random_check(curandCreateGenerator(&generator, CURAND_RNG_PSEUDO_DEFAULT));
    random_check(curandSetPseudoRandomGeneratorSeed(generator, 1234ULL));
    random_check(curandGenerateUniform(generator, d, n));
    std::vector<float> samples(n);
    CUDA_CHECK(cudaMemcpy(samples.data(), d, n * sizeof(float), cudaMemcpyDeviceToHost));
    for (float x : samples) if (!(x > 0.0f && x <= 1.0f)) return EXIT_FAILURE;
    random_check(curandDestroyGenerator(generator)); CUDA_CHECK(cudaFree(d));
    std::puts("1024 samples verified in (0, 1]");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 curand.cu -lcurand -o curand
./curand
```

Expected output:

```text
1024 samples verified in (0, 1]
```

## Why it works and what to try

Pin the generator type, seed, ordering, offset, and library version for reproducibility. Do not assume a seed alone makes different APIs or architectures produce identical streams. Normal-generation routines have additional count constraints. For random numbers inside a kernel, use the device API with an independent sequence/subsequence per logical worker and preserve state between launches.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `curandCreateGenerator` | Create a generator with a selected algorithm. |
| `curandSetPseudoRandomGeneratorSeed` | Set the pseudorandom seed; other generator settings also affect reproducibility. |
| `curandGenerateUniform` | Generate float samples in (0, 1] into device output. |
| `curandSetStream` | Associate host-API generation with an explicit stream. |
| `curand_init` | Device API state initialization; choose independent logical sequences. |
| `curandDestroyGenerator` | Release the generator after outstanding uses finish. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/curand/index.html). See [coverage and version policy](/about) for the supported scope.
