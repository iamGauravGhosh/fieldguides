# cuFFT: Fourier transforms

A Fourier transform expresses a signal as frequency components. This four-sample complex transform starts with a constant signal; only the zero-frequency component should remain.

## Complete example

Save both <CudaDownload file="cufft.cu" label="cufft.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [cufft.cu]
#include "check.cuh"
#include <cufft.h>
#include <cmath>
void fft_check(cufftResult status) {
    if (status != CUFFT_SUCCESS) std::exit(EXIT_FAILURE);
}
int main() {
    cufftComplex host[4] = {{1, 0}, {1, 0}, {1, 0}, {1, 0}};
    cufftComplex* d = nullptr;
    cufftHandle plan;
    CUDA_CHECK(cudaMalloc(&d, sizeof(host)));
    CUDA_CHECK(cudaMemcpy(d, host, sizeof(host), cudaMemcpyHostToDevice));
    fft_check(cufftPlan1d(&plan, 4, CUFFT_C2C, 1));
    fft_check(cufftExecC2C(plan, d, d, CUFFT_FORWARD));
    CUDA_CHECK(cudaMemcpy(host, d, sizeof(host), cudaMemcpyDeviceToHost));
    for (int i = 0; i < 4; ++i) {
        float expected = i == 0 ? 4.0f : 0.0f;
        if (std::fabs(host[i].x - expected) > 1e-5f || std::fabs(host[i].y) > 1e-5f)
            return EXIT_FAILURE;
    }
    fft_check(cufftDestroy(plan)); CUDA_CHECK(cudaFree(d));
    std::puts("cuFFT spectrum verified: 4 0 0 0");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 cufft.cu -lcufft -o cufft
./cufft
```

Expected output:

```text
cuFFT spectrum verified: 4 0 0 0
```

## Why it works and what to try

Plan creation may allocate workspace and is worth reusing. The inverse transform is unnormalized: a forward/inverse pair scales values by the transform length, so divide by that length when reconstructing a signal. Real-to-complex output has a different size and layout; in-place transforms also need the documented padding. Plan parameters must match the allocation.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cufftPlan1d` | Create a 1D transform plan with length/type/batch; plan may own workspace. |
| `cufftExecC2C` | Execute complex-to-complex transform in the chosen direction; inverse is unnormalized. |
| `cufftSetStream` | Associate a transform plan with a CUDA stream. |
| `cufftDestroy` | Release a transform plan after its outstanding uses finish. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cufft/index.html). See [coverage and version policy](/about) for the supported scope.
