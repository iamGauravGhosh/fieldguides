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
