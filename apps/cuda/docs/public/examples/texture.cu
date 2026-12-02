#include "check.cuh"
__global__ void fetch(cudaTextureObject_t texture, float* output) {
    int i = threadIdx.x;
    output[i] = tex1Dfetch<float>(texture, i);
}
int main() {
    float host[] = {2, 4, 6, 8}, result[4] = {};
    float *d = nullptr, *out = nullptr;
    CUDA_CHECK(cudaMalloc(&d, sizeof(host))); CUDA_CHECK(cudaMalloc(&out, sizeof(result)));
    CUDA_CHECK(cudaMemcpy(d, host, sizeof(host), cudaMemcpyHostToDevice));
    cudaResourceDesc resource{};
    resource.resType = cudaResourceTypeLinear;
    resource.res.linear.devPtr = d;
    resource.res.linear.desc = cudaCreateChannelDesc<float>();
    resource.res.linear.sizeInBytes = sizeof(host);
    cudaTextureDesc description{};
    description.readMode = cudaReadModeElementType;
    cudaTextureObject_t texture;
    CUDA_CHECK(cudaCreateTextureObject(&texture, &resource, &description, nullptr));
    fetch<<<1, 4>>>(texture, out); CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpy(result, out, sizeof(result), cudaMemcpyDeviceToHost));
    for (int i = 0; i < 4; ++i) if (result[i] != host[i]) return EXIT_FAILURE;
    CUDA_CHECK(cudaDestroyTextureObject(texture));
    CUDA_CHECK(cudaFree(out)); CUDA_CHECK(cudaFree(d));
    std::puts("4 texture fetches verified");
}
