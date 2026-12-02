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
