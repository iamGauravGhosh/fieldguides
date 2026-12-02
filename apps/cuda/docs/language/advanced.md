# Advanced features and hardware gates

These are orientation notes and source routes, not complete tuning tutorials. Establish a correct portable implementation before choosing a hardware-specific path.

| Feature | Purpose | What to check first |
| --- | --- | --- |
| Async global-to-shared copies | Pipeline movement and computation | Supported API, alignment, participant count, completion protocol; hardware acceleration typically needs Ampere-class or newer hardware. |
| `cuda::barrier` / `cuda::pipeline` | Express staged arrivals and copy completion | Scope, initialization, expected arrivals, memory lifetime, toolkit support. |
| Thread-block clusters | Cooperate across a bounded cluster of blocks | Compute capability 9.0+, cluster limits and legal launch attributes. |
| Distributed shared memory | Address shared storage in another cluster block | Cluster synchronization and all participating block lifetimes. |
| WMMA / tensor cores | Matrix tile operations | Supported architecture, shapes/types/layout, alignment, and full-warp participation. |
| Dynamic parallelism | Launch child kernels from device code | Device runtime, relocatable device code, resource/launch limits, and current restrictions. |
| Inline PTX | Access instruction-level facilities | Operand constraints, target support, compiler ordering; PTX is not a stable machine-code promise. |
| Device `printf`, `assert`, clocks | Diagnostics and instrumentation | Buffer limits, ordering and measurement scope; output is not deterministic across threads. |

Use a tuned library such as cuBLAS before implementing tensor-core matrix multiplication. Do not compare timestamps from arbitrary threads as if they were one universal clock. Do not use historical device-side `cudaDeviceSynchronize()` examples for modern dynamic parallelism: device synchronization support changed and is removed for newer targets.

For async copies, the essential invariant is: storage remains alive, producers finish their copy stage, consumers wait before reading, and the stage is not overwritten before consumption. A correct pipeline needs all four; a function name alone cannot express them.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cuda::barrier` | Scoped phase barrier; initialize expected participants and obey arrival/wait protocol. |
| `cuda::pipeline` | Track asynchronous producer/consumer stages; release only after consumption. |
| `cuda::memcpy_async` | Asynchronous copy coordinated with a supported barrier/pipeline; alignment and completion matter. |
| `nvcuda::wmma` | Warp-level matrix fragments and operations; architecture/type/layout restrictions apply. |
| `__cluster_dims__` | Declare cluster dimensions for supported cluster launches (compute capability 9.0+). |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
