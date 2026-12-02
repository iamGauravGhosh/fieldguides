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
