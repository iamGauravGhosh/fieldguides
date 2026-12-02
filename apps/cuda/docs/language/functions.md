# Functions and execution qualifiers

An execution qualifier describes where code runs. It does not move arguments or make a host pointer GPU-accessible.

```cpp
// Fragment: place these definitions in a .cu translation unit.
__host__ __device__ int twice(int x) { return x * 2; }
__global__ void transform(const int* input, int* output, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) output[i] = twice(input[i]);
}
```

`twice(7)` can be called on the CPU and returns 14. `transform<<<blocks, threads>>>(...)` runs many GPU instances. A `__global__` kernel returns `void`; results go through accessible memory. A plain unannotated function is host code. A `__device__` function is called from device code.

Both versions of a `__host__ __device__` function must obey the facilities available in their compilation pass. Do not put a host-only stream, file operation, or ordinary host-only container call in its device path. Use `__CUDA_ARCH__` only for device-pass specialization, not for detecting the installed GPU at runtime.

`__forceinline__` and `__noinline__` influence inlining; tune them only with evidence. Keep kernels thin enough that bounds, ownership, and synchronization remain reviewable. See the complete [vector-add program](/learn/first-program).


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `__global__` | GPU kernel entry; launch with execution configuration, return void. |
| `__device__` | Device-only function or device storage, depending on declaration. |
| `__host__` | Host function; may combine with __device__ for two compilation paths. |
| `__forceinline__` | Request inlining of a function; not a correctness tool. |
| `__CUDA_ARCH__` | Device-pass target macro; undefined in the host compilation pass. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
