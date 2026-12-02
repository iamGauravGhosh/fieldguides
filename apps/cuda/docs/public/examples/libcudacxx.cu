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
