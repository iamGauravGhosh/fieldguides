#include "check.cuh"
__global__ void square(int* values, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) values[i] *= values[i];
}
int main() {
    int* values = nullptr;
    CUDA_CHECK(cudaMallocManaged(&values, 8 * sizeof(int)));
    for (int i = 0; i < 8; ++i) values[i] = i;
    square<<<1, 32>>>(values, 8);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaDeviceSynchronize()); // Before the CPU reads values.
    for (int i = 0; i < 8; ++i) {
        if (values[i] != i * i) return EXIT_FAILURE;
    }
    CUDA_CHECK(cudaFree(values));
    std::puts("8 managed squares verified");
}
