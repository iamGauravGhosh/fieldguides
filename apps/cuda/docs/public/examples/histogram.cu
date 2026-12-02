#include "check.cuh"
#include <vector>
__global__ void count_bins(const int* input, int* bins, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) atomicAdd(&bins[input[i]], 1);
}
int main() {
    const int n = 1003, bin_count = 16;
    std::vector<int> input(n), bins(bin_count);
    for (int i = 0; i < n; ++i) input[i] = i % bin_count;
    int *d = nullptr, *b = nullptr;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(int)));
    CUDA_CHECK(cudaMalloc(&b, bin_count * sizeof(int)));
    CUDA_CHECK(cudaMemcpy(d, input.data(), n * sizeof(int), cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemset(b, 0, bin_count * sizeof(int)));
    count_bins<<<(n + 127) / 128, 128>>>(d, b, n);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(bins.data(), b, bin_count * sizeof(int), cudaMemcpyDeviceToHost));
    for (int i = 0; i < bin_count; ++i) {
        if (bins[i] != n / bin_count + (i < n % bin_count)) return EXIT_FAILURE;
    }
    CUDA_CHECK(cudaFree(b)); CUDA_CHECK(cudaFree(d));
    std::puts("16 histogram bins verified");
}
