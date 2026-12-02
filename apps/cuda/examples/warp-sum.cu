#include "check.cuh"
__global__ void sum_lanes(int* result) {
    int lane = threadIdx.x;
    int value = lane;
    for (int offset = 16; offset > 0; offset /= 2)
        value += __shfl_down_sync(0xffffffffu, value, offset);
    if (lane == 0) *result = value;
}
int main() {
    int* d = nullptr;
    CUDA_CHECK(cudaMalloc(&d, sizeof(int)));
    sum_lanes<<<1, 32>>>(d);
    CUDA_CHECK(cudaGetLastError());
    int result = 0;
    CUDA_CHECK(cudaMemcpy(&result, d, sizeof(int), cudaMemcpyDeviceToHost));
    CUDA_CHECK(cudaFree(d));
    if (result != 496) return EXIT_FAILURE;
    std::printf("warp sum = %d\n", result);
}
