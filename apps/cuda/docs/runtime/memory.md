# Allocation, copies, and ownership

Use explicit allocations when you want a clear boundary between host and device storage. A pointer returned by `cudaMalloc` is for device-accessible memory; do not dereference it as an ordinary CPU pointer.

```cpp
// Fragment inside a host function; include check.cuh.
int* device = nullptr;
int input[4] = {2, 4, 6, 8};
CUDA_CHECK(cudaMalloc(&device, sizeof(input)));
CUDA_CHECK(cudaMemcpy(device, input, sizeof(input), cudaMemcpyHostToDevice));
int output[4] = {};
CUDA_CHECK(cudaMemcpy(output, device, sizeof(output), cudaMemcpyDeviceToHost));
CUDA_CHECK(cudaFree(device));
```

The output equals the input. Counts and copy offsets are bytes, not element counts. Copy direction describes the source and destination; validate that the pointers and allocation extents match it. `cudaMemset` fills bytes: zero is useful, but filling bytes with 1 does not create integer values of 1.

Pinned host allocations must be released with `cudaFreeHost`. Device and managed allocations use `cudaFree`. Register/unregister existing host storage as a matched pair. Keep every buffer alive until outstanding users complete; an asynchronous call’s return does not release that obligation.

Use [pitched allocations](/runtime/families) for layouts that need row strides, [managed memory](/runtime/managed-memory) for a shared address, and [pools](/runtime/pools) to avoid repeated synchronized allocation. The complete [first program](/learn/first-program) shows two inputs and one output.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaMalloc` | Allocate device bytes; writes an owning pointer through the output argument; free with cudaFree. |
| `cudaFree` | Release a matching allocation only when its users have completed; do not rely on it as your dependency design. |
| `cudaMemcpy` | Copy a byte count between matching spaces; blocking behavior depends on transfer direction. |
| `cudaMemcpyAsync` | Enqueue a copy of bytes in a stream; host lifetime and pinned-memory rules apply. |
| `cudaMemset` | Set each byte to the supplied low byte; not typed element initialization. |
| `cudaMemsetAsync` | Enqueue byte initialization in a stream. |
| `cudaMallocHost` | Allocate pinned host bytes; release with cudaFreeHost. |
| `cudaFreeHost` | Release a pinned host allocation after all asynchronous uses finish. |
| `cudaHostRegister` | Pin an existing supported host range; ownership stays with the original allocator. |
| `cudaHostUnregister` | Unregister a previously registered host range after GPU uses finish. |
| `cudaMallocPitch` | Allocate pitched 2D device storage; returned pitch is bytes per row. |
| `cudaMemcpy2D` | Copy rows with source/destination byte pitches and byte width. |
| `cudaMemcpy3D` | Copy 3D regions using a fully initialized parameter structure. |
| `cudaPointerGetAttributes` | Inspect pointer attributes; address identity alone does not establish CPU accessibility. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__MEMORY.html). See [coverage and version policy](/about) for the supported scope.
