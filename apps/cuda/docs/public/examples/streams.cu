#include "check.cuh"
__global__ void twice(int* values, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) values[i] *= 2;
}
int main() {
    const int n = 1003;
    const size_t bytes = n * sizeof(int);
    int *host = nullptr, *device = nullptr;
    cudaStream_t stream;
    CUDA_CHECK(cudaMallocHost(&host, bytes));
    CUDA_CHECK(cudaMalloc(&device, bytes));
    CUDA_CHECK(cudaStreamCreateWithFlags(&stream, cudaStreamNonBlocking));
    for (int i = 0; i < n; ++i) host[i] = i;
    CUDA_CHECK(cudaMemcpyAsync(device, host, bytes, cudaMemcpyHostToDevice, stream));
    twice<<<(n + 127) / 128, 128, 0, stream>>>(device, n);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpyAsync(host, device, bytes, cudaMemcpyDeviceToHost, stream));
    CUDA_CHECK(cudaStreamSynchronize(stream));
    for (int i = 0; i < n; ++i) if (host[i] != 2 * i) return EXIT_FAILURE;
    CUDA_CHECK(cudaStreamDestroy(stream));
    CUDA_CHECK(cudaFree(device)); CUDA_CHECK(cudaFreeHost(host));
    std::puts("1003 streamed values verified");
}
