# Streams and asynchronous work

A stream is an ordered queue of GPU work. Here a host-to-device transfer, a kernel, and a device-to-host transfer share one nonblocking stream.

## Complete example

Save both <CudaDownload file="streams.cu" label="streams.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [streams.cu]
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
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 streams.cu -o streams
./streams
```

Expected output:

```text
1003 streamed values verified
```

## Why it works and what to try

Pinned host memory supports genuinely asynchronous host transfers. Keep the host allocation alive and unchanged until the transfer completes; do not even read the output early. A second independent stream can process another chunk, but concurrency depends on hardware and resources. Order work across streams with events, not assumptions about submission order.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaStreamCreateWithFlags` | Create an explicit stream, e.g. cudaStreamNonBlocking to avoid legacy default-stream coupling. |
| `cudaStreamDestroy` | Release a stream handle; explicitly wait before releasing user resources. |
| `cudaStreamSynchronize` | Wait on the host for preceding work in one stream; check execution errors. |
| `cudaStreamQuery` | Nonblocking completion query; cudaErrorNotReady is a pending state. |
| `cudaStreamWaitEvent` | Enqueue a dependency on a previously recorded event without making the host wait. |
| `cudaLaunchHostFunc` | Schedule a host callback after prior stream work; callbacks must not call CUDA APIs. |

## Default stream behavior

The legacy default stream can introduce implicit dependencies with blocking streams. Per-thread default-stream mode changes those semantics. Prefer explicit streams at API boundaries; do not mix modes casually across translation units. A nonblocking stream opts out of the legacy stream’s implicit synchronization, which also means it needs explicit dependencies for shared data.

[`Async` does not always mean host-nonblocking](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/api-sync-behavior.html): pageable memory may be staged and API behavior depends on arguments. Check the documented synchronization rules rather than measuring correctness from one observed run.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__STREAM.html). See [coverage and version policy](/about) for the supported scope.
