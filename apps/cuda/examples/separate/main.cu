#include "check.cuh"
#include "math.cuh"
__global__ void compute(int* output) { *output = square(7); }
int main() {
    int *device = nullptr, result = 0;
    CUDA_CHECK(cudaMalloc(&device, sizeof(int)));
    compute<<<1, 1>>>(device); CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(&result, device, sizeof(int), cudaMemcpyDeviceToHost));
    CUDA_CHECK(cudaFree(device));
    if (result != 49) return EXIT_FAILURE;
    std::printf("separate result = %d\n", result);
}
