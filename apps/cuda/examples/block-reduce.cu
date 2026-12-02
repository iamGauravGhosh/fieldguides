#include "check.cuh"
#include <vector>
__global__ void block_sum(const int* input, int* partial, int n) {
    __shared__ int tile[128];
    int t = threadIdx.x;
    int i = blockIdx.x * blockDim.x + t;
    tile[t] = i < n ? input[i] : 0;
    __syncthreads();
    for (int offset = 64; offset > 0; offset /= 2) {
        if (t < offset) tile[t] += tile[t + offset];
        __syncthreads();
    }
    if (t == 0) partial[blockIdx.x] = tile[0];
}
int main() {
    const int n = 1003, blocks = (n + 127) / 128;
    std::vector<int> input(n, 1), partial(blocks);
    int *d = nullptr, *p = nullptr;
    CUDA_CHECK(cudaMalloc(&d, n * sizeof(int)));
    CUDA_CHECK(cudaMalloc(&p, blocks * sizeof(int)));
    CUDA_CHECK(cudaMemcpy(d, input.data(), n * sizeof(int), cudaMemcpyHostToDevice));
    block_sum<<<blocks, 128>>>(d, p, n); // This kernel requires exactly 128 threads.
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(partial.data(), p, blocks * sizeof(int), cudaMemcpyDeviceToHost));
    int total = 0;
    for (int value : partial) total += value;
    CUDA_CHECK(cudaFree(p)); CUDA_CHECK(cudaFree(d));
    if (total != n) return EXIT_FAILURE;
    std::printf("sum = %d\n", total);
}
