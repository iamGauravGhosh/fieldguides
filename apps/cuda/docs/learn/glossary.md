# A plain-language GPU glossary

| Term | Meaning |
| --- | --- |
| Host | The CPU side of the program and its memory. |
| Device | The GPU selected for an operation. |
| Kernel | A device function launched across a grid of threads. |
| SM | A GPU processor that runs resident warps and owns resources such as registers/shared memory. |
| Warp / lane | A group of 32 threads / one thread’s position in that group. |
| Block / grid | A cooperating group of threads / all blocks in a kernel launch. |
| Stream | An ordered queue; different queues need explicit dependencies. |
| Event | A marker in a queue, useful for waiting and timing. |
| Pinned memory | Host memory held in place for transfers; a limited host resource. |
| Coalescing | Combining neighboring lanes’ memory requests into efficient transactions. |
| Divergence | Lanes in a warp taking different control-flow paths. |
| PTX / cubin | A virtual GPU instruction format / machine code for a target architecture. |
| Compute capability | A hardware feature/version identifier, not the installed toolkit version. |
| Occupancy | Resident active warps as a fraction of the SM’s supported maximum. |
| Race | Conflicting accesses without the required ordering or atomic operation. |
| CCCL | CUDA Core Compute Libraries: libcu++, Thrust, and CUB. |

Use [threads and blocks](/learn/threads) for a visual introduction and [NVCC targets](/nvcc/architectures) to translate hardware capability into flags.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
