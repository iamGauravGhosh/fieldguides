# Events and GPU timing

Events record positions in a stream. Synchronizing the stop event waits for preceding work in that stream and makes elapsed-time measurement valid.

## Complete example

Save both <CudaDownload file="events.cu" label="events.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [events.cu]
#include "check.cuh"
__global__ void set_one(int* value) { *value = 1; }
int main() {
    int* d = nullptr;
    cudaEvent_t start, stop;
    CUDA_CHECK(cudaMalloc(&d, sizeof(int)));
    CUDA_CHECK(cudaEventCreate(&start)); CUDA_CHECK(cudaEventCreate(&stop));
    set_one<<<1, 1>>>(d); // Warm up before timing.
    CUDA_CHECK(cudaGetLastError()); CUDA_CHECK(cudaDeviceSynchronize());
    CUDA_CHECK(cudaEventRecord(start));
    for (int i = 0; i < 100; ++i) set_one<<<1, 1>>>(d);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaEventRecord(stop)); CUDA_CHECK(cudaEventSynchronize(stop));
    float milliseconds = 0;
    CUDA_CHECK(cudaEventElapsedTime(&milliseconds, start, stop));
    int value = 0;
    CUDA_CHECK(cudaMemcpy(&value, d, sizeof(int), cudaMemcpyDeviceToHost));
    if (value != 1 || milliseconds < 0) return EXIT_FAILURE;
    CUDA_CHECK(cudaEventDestroy(stop)); CUDA_CHECK(cudaEventDestroy(start));
    CUDA_CHECK(cudaFree(d));
    std::puts("100 timed launches verified");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 events.cu -o events
./events
```

Expected output:

```text
100 timed launches verified
```

## Why it works and what to try

The program validates timing without asserting a machine-specific duration. Print `milliseconds / 100` to inspect the average. This includes gaps between launches on the stream; it is not a pure instruction benchmark. Use disable-timing events for dependencies, and `cudaStreamWaitEvent` to connect a producer stream to a consumer stream.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaEventCreate` | Create a timing-capable event; destroy after its users finish. |
| `cudaEventCreateWithFlags` | Create an event with flags; disable timing for dependency-only events. |
| `cudaEventRecord` | Place an event marker after preceding work in the specified stream. |
| `cudaEventSynchronize` | Block the host until the recorded event completes. |
| `cudaEventQuery` | Query completion without waiting; distinguish cudaErrorNotReady from failure. |
| `cudaEventElapsedTime` | Read milliseconds between completed timing-capable events. |
| `cudaEventDestroy` | Release an event handle; manage dependent work lifetimes explicitly. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__EVENT.html). See [coverage and version policy](/about) for the supported scope.
