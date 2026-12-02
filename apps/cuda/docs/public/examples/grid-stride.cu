#include "check.cuh"
#include <vector>
__global__ void fill(int* output, int n) {
    for (int i = blockIdx.x * blockDim.x + threadIdx.x;
         i < n; i += blockDim.x * gridDim.x) output[i] = 2 * i;
}
int main() {
    const int n = 1003;
    int* d = nullptr;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(int)));
    fill<<<2, 128>>>(d, n);
    CUDA_CHECK(cudaGetLastError());
    std::vector<int> output(n);
    CUDA_CHECK(cudaMemcpy(output.data(), d, n * sizeof(int), cudaMemcpyDeviceToHost));
    for (int i = 0; i < n; ++i) if (output[i] != 2 * i) return EXIT_FAILURE;
    CUDA_CHECK(cudaFree(d));
    std::puts("1003 grid-stride values verified");
}
