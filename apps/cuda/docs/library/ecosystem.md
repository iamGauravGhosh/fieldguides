# CUDA library and tool map

Choose a library by the operation, data layout, and precision you need. Installation, licensing, supported hardware, and versioning vary; not every NVIDIA library is bundled with every toolkit.

| Library/tool | What it provides | Starting contract |
| --- | --- | --- |
| [libcu++](/library/libcudacxx) | Device-aware C++ facilities | Header, language mode, accessible memory. |
| [Thrust](/library/thrust) | Range-based parallel algorithms | Valid iterators, dispatch, output capacity. |
| [CUB](/library/cub) | Device/block/warp primitives | Workspace, collective participation, stream lifetime. |
| [cuBLAS / cuBLASLt](/library/cublas) | Dense vector/matrix operations | Layout, dimensions, precision, handle/workspace. |
| [cuFFT](/library/cufft) | Fourier transforms | Plan, transform shape, layout, normalization. |
| [cuRAND](/library/curand) | Random-number generation | Generator, state, sequence separation, distribution. |
| [cuSPARSE](https://docs.nvidia.com/cuda/cusparse/) | Sparse linear algebra | Sparse format, index base/width, descriptors and workspace. |
| [cuSOLVER](https://docs.nvidia.com/cuda/cusolver/) | Factorizations and numerical solvers | Matrix properties, workspace, convergence/info outputs. |
| [NPP](https://docs.nvidia.com/cuda/npp/) | Image/signal primitives | Pixel type, region of interest, byte pitch, stream context. |
| [NCCL](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/) | Multi-GPU collectives | Matching participants, counts/types, communication order. |
| [NVRTC](https://docs.nvidia.com/cuda/nvrtc/) | Compile device source at runtime | Compile log, target, generated image, driver loading. |
| [nvJitLink](https://docs.nvidia.com/cuda/nvjitlink/) | Link supported device images at runtime | Compatible input format, target, lifetime, link logs. |
| [cuDNN](https://docs.nvidia.com/deeplearning/cudnn/) | Deep-learning primitives | Tensor descriptors, layouts and engine support; separate product. |
| [CUTLASS](https://github.com/NVIDIA/cutlass) | Template building blocks for GEMM | Architecture/layout expertise; not a beginner replacement for cuBLAS. |
| [NVTX](https://nvidia.github.io/NVTX/) | Annotated profiling ranges | CPU-side range lifetime; annotations do not synchronize GPU work. |

These specialized entries are orientation routes. Use the complete examples for the six core/toolkit library guides, then consult each product’s reference for the exact operations you need.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/index.html). See [coverage and version policy](/about) for the supported scope.
