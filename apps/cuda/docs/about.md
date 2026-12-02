# Coverage, versions, and sources

This independent reference teaches CUDA C++ for NVIDIA’s NVCC compiler. CUDA is not an ISO language with a single standard library. The guides distinguish CUDA language extensions, the Runtime API, CCCL, and specialized toolkit libraries.

## Coverage you can rely on

| Area | Coverage here |
| --- | --- |
| Beginner path | Setup, complete first program, visual thread arithmetic, errors, glossary, best practices. |
| Core language | Execution qualifiers, launches, 1D/2D/grid-stride indexing, memory spaces, barriers, atomics, warp collectives, Cooperative Groups, device C++. |
| Runtime | Memory/copies, managed memory, streams/events, graphs, devices, pools, textures/surfaces, occupancy, peer access. |
| Core libraries | libcu++ standard-family map, Thrust algorithm families, CUB device/block/warp primitives. |
| Toolkit examples | cuBLAS, cuFFT and cuRAND with error handling and checked outputs. |
| Advanced | Orientation and hardware gates for clusters, async copy/pipelines, tensor operations, dynamic parallelism, inline PTX. |
| Specialized APIs | Runtime-family and library maps route to vendor references; interop, IPC, sparse solvers, NPP, NCCL, and runtime compilation are not fully taught here. |

This is broad practical coverage, **not an exhaustive function/overload-by-overload replacement** for NVIDIA’s manuals. The searchable index contains explained operations and family-level entries. Some advanced guides intentionally provide orientation rather than complete programs.

## Version policy

The stable documentation baseline is **CUDA Toolkit 13.0**, **C++17**, and **sm_75** for basic examples. Hardware support is feature-specific; select your actual target. Newer compiler/checker facilities and language modes are labeled. CCCL’s linked development documentation may be newer than the bundled headers: check your installed version before using additions.

The examples favor small deterministic inputs, integer correctness checks, explicit resource ownership, and edge sizes. All programs use a shared error helper. In this workspace, local checks validate links, Vue/Markdown, catalog routes, source/download parity, and compiler syntax when supported. CI compiles and links against CUDA 13.0 without a GPU; an optional GPU workflow executes programs and checks output. Neither static checking nor compilation proves GPU behavior on an untested machine.

## Primary sources

- [CUDA 13.0 Programming Guide](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html).
- [CUDA 13.0 Runtime API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/index.html) and [Driver API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-driver-api/index.html).
- [CUDA 13.0 NVCC manual](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-compiler-driver-nvcc/index.html).
- [CUDA 13.0 Best Practices](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-best-practices-guide/index.html).
- [CCCL documentation](https://nvidia.github.io/cccl/unstable/) and [versioned source/releases](https://github.com/NVIDIA/cccl).
- [CUDA Math API](https://docs.nvidia.com/cuda/cuda-math-api/index.html).
- [Compute Sanitizer](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html).

Explanations and examples are written for this Fieldguide. Linked vendor documentation remains authoritative for signatures, support/deprecation, numeric behavior, and platform constraints. This site is not affiliated with NVIDIA.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
