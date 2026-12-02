# Capture and replay a CUDA graph

A graph records a dependency structure so repeated batches can be submitted with less CPU launch work. Allocate resources before capture; capture is not the place for arbitrary blocking API calls.

## Complete example

Save both <CudaDownload file="graphs.cu" label="graphs.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [graphs.cu]
#include "check.cuh"
#include <initializer_list>
__global__ void increment(int* value) { ++*value; }
int main() {
    int *host = nullptr, *device = nullptr;
    cudaStream_t stream;
    cudaGraph_t graph;
    cudaGraphExec_t executable;
    CUDA_CHECK(cudaMallocHost(&host, sizeof(int)));
    CUDA_CHECK(cudaMalloc(&device, sizeof(int)));
    CUDA_CHECK(cudaStreamCreateWithFlags(&stream, cudaStreamNonBlocking));
    CUDA_CHECK(cudaStreamBeginCapture(stream, cudaStreamCaptureModeGlobal));
    CUDA_CHECK(cudaMemcpyAsync(device, host, sizeof(int), cudaMemcpyHostToDevice, stream));
    increment<<<1, 1, 0, stream>>>(device);
    CUDA_CHECK(cudaGetLastError());
    CUDA_CHECK(cudaMemcpyAsync(host, device, sizeof(int), cudaMemcpyDeviceToHost, stream));
    CUDA_CHECK(cudaStreamEndCapture(stream, &graph));
    CUDA_CHECK(cudaGraphInstantiate(&executable, graph, 0));
    for (int input : {4, 9}) {
        *host = input;
        CUDA_CHECK(cudaGraphLaunch(executable, stream));
        CUDA_CHECK(cudaStreamSynchronize(stream));
        if (*host != input + 1) return EXIT_FAILURE;
    }
    CUDA_CHECK(cudaGraphExecDestroy(executable)); CUDA_CHECK(cudaGraphDestroy(graph));
    CUDA_CHECK(cudaStreamDestroy(stream)); CUDA_CHECK(cudaFree(device));
    CUDA_CHECK(cudaFreeHost(host));
    std::puts("2 graph replays verified");
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 graphs.cu -o graphs
./graphs
```

Expected output:

```text
2 graph replays verified
```

## Why it works and what to try

The two-input loop reuses the same captured memory addresses. Captured pointers must remain valid for every replay. You may change values behind a host pointer after the previous replay finishes; changing the pointer itself requires an appropriate graph update or recapture. Measure repeated workloads to decide whether instantiation cost is worthwhile.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaStreamBeginCapture` | Begin recording supported stream operations; obey capture mode restrictions. |
| `cudaStreamEndCapture` | End capture and return a graph; handle capture invalidation errors. |
| `cudaGraphInstantiate` | Create an executable graph from a graph definition; overloads differ by toolkit. |
| `cudaGraphLaunch` | Enqueue an instantiated graph on a stream; captured resources must still be valid. |
| `cudaGraphExecUpdate` | Attempt a compatible executable update; inspect update result and recapture if required. |
| `cudaGraphExecDestroy` | Release executable graph resources after launches complete. |
| `cudaGraphDestroy` | Release a graph definition; separately manage its executable instances. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__GRAPH.html). See [coverage and version policy](/about) for the supported scope.
