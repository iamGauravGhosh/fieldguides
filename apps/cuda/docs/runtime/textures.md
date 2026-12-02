# Texture and surface objects

A texture object defines how a kernel reads a resource. This example uses exact integer fetches from a linear float allocation. Filtering and normalized coordinates require a different resource/configuration.

## Complete example

Save both <CudaDownload file="texture.cu" label="texture.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [texture.cu]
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
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 texture.cu -o texture
./texture
```

Expected output:

```text
4 texture fetches verified
```

## Why it works and what to try

The object does not own its resource: destroy it only after all kernels using it finish, then free the backing allocation. A CUDA array supports image-oriented layouts and filtering. Surface operations write supported array resources; surface x coordinates are byte offsets, unlike ordinary element indexing. Prefer ordinary loads unless a texture’s sampling behavior fits the task.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaCreateTextureObject` | Create a sampling handle over a compatible resource and descriptors. |
| `cudaDestroyTextureObject` | Release the handle after kernel users complete; backing resource remains separately owned. |
| `tex1Dfetch` | Integer-index fetch from a supported linear texture resource. |
| `cudaCreateSurfaceObject` | Create a surface handle over a compatible CUDA array. |
| `surf2Dwrite` | Write a surface value; horizontal coordinate is measured in bytes. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__TEXTURE__OBJECT.html). See [coverage and version policy](/about) for the supported scope.
