# Discover and select devices

Device identifiers are process-visible ordinals; they are not stable physical identities across machines or visibility settings. Query first and select the device before creating resources that belong to it.

```cpp
// Fragment in a host function with check.cuh.
int count = 0;
CUDA_CHECK(cudaGetDeviceCount(&count));
if (count == 0) { std::fprintf(stderr, "No CUDA GPU available\n"); std::exit(EXIT_FAILURE); }
CUDA_CHECK(cudaSetDevice(0));
cudaDeviceProp info{};
CUDA_CHECK(cudaGetDeviceProperties(&info, 0));
std::printf("%s: compute capability %d.%d\n", info.name, info.major, info.minor);
```

Output depends on the installed GPU. Log its name, compute capability, and toolkit/driver versions with bug reports. Query relevant attributes before using managed-memory concurrency, cooperative launch, memory pools, or peer access. Marketing names are not a reliable feature test.

A host thread has a current device; explicitly select it in each worker thread that performs CUDA work. A pointer allocated on one device does not automatically become valid on another. Avoid `cudaDeviceReset` in reusable library code: it destroys process resources associated with that device and can invalidate other code’s state. See [multi-GPU ownership](/runtime/multi-gpu).


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaGetDeviceCount` | Report available CUDA devices or a diagnostic error. |
| `cudaGetDeviceProperties` | Query a selected ordinal’s properties into cudaDeviceProp. |
| `cudaDeviceGetAttribute` | Query one capability/limit; check availability and error return. |
| `cudaSetDevice` | Set the calling host thread’s current device. |
| `cudaGetDevice` | Read the calling thread’s selected device ordinal. |
| `cudaDeviceSynchronize` | Wait for prior work on the current device; reports asynchronous errors. |
| `cudaDeviceReset` | Destroy the current device’s process state; avoid in shared library cleanup. |
| `cudaDriverGetVersion` | Query driver CUDA compatibility version; not the installed compiler version. |
| `cudaRuntimeGetVersion` | Query the runtime API version used by this application. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__DEVICE.html). See [coverage and version policy](/about) for the supported scope.
