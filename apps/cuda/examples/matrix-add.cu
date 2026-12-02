#include "check.cuh"
#include <vector>
__global__ void add_matrix(const int* a, const int* b, int* c, int rows, int cols) {
    int x = blockIdx.x * blockDim.x + threadIdx.x;
    int y = blockIdx.y * blockDim.y + threadIdx.y;
    if (x < cols && y < rows) {
        int i = y * cols + x;
        c[i] = a[i] + b[i];
    }
}
int main() {
    const int rows = 5, cols = 7, n = rows * cols;
    const size_t bytes = n * sizeof(int);
    std::vector<int> a(n, 4), b(n, 7), c(n);
    int *da = nullptr, *db = nullptr, *dc = nullptr;
    CUDA_CHECK(cudaMalloc(&da, bytes)); CUDA_CHECK(cudaMalloc(&db, bytes));
    CUDA_CHECK(cudaMalloc(&dc, bytes));
    CUDA_CHECK(cudaMemcpy(da, a.data(), bytes, cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemcpy(db, b.data(), bytes, cudaMemcpyHostToDevice));
    dim3 block(16, 16);
    dim3 grid((cols + block.x - 1) / block.x, (rows + block.y - 1) / block.y);
    add_matrix<<<grid, block>>>(da, db, dc, rows, cols);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(c.data(), dc, bytes, cudaMemcpyDeviceToHost));
    for (int value : c) if (value != 11) return EXIT_FAILURE;
    CUDA_CHECK(cudaFree(dc)); CUDA_CHECK(cudaFree(db)); CUDA_CHECK(cudaFree(da));
    std::puts("5 x 7 matrix verified");
}
