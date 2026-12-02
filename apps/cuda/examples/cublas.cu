#include "check.cuh"
#include <cublas_v2.h>
void blas_check(cublasStatus_t status) {
    if (status != CUBLAS_STATUS_SUCCESS) {
        std::fprintf(stderr, "cuBLAS status %d\n", int(status));
        std::exit(EXIT_FAILURE);
    }
}
int main() {
    float x[] = {1, 2, 3, 4}, y[] = {10, 20, 30, 40};
    float *dx = nullptr, *dy = nullptr, alpha = 2;
    cublasHandle_t handle;
    CUDA_CHECK(cudaMalloc(&dx, sizeof(x))); CUDA_CHECK(cudaMalloc(&dy, sizeof(y)));
    CUDA_CHECK(cudaMemcpy(dx, x, sizeof(x), cudaMemcpyHostToDevice));
    CUDA_CHECK(cudaMemcpy(dy, y, sizeof(y), cudaMemcpyHostToDevice));
    blas_check(cublasCreate(&handle));
    blas_check(cublasSaxpy(handle, 4, &alpha, dx, 1, dy, 1));
    CUDA_CHECK(cudaMemcpy(y, dy, sizeof(y), cudaMemcpyDeviceToHost));
    for (int i = 0; i < 4; ++i) if (y[i] != 12.0f * (i + 1)) return EXIT_FAILURE;
    blas_check(cublasDestroy(handle)); CUDA_CHECK(cudaFree(dy)); CUDA_CHECK(cudaFree(dx));
    std::puts("cuBLAS SAXPY verified: 12 24 36 48");
}
