# Threads, blocks, and grids

Think of an array as a row of numbered tasks. A thread is a worker running your kernel. A block groups threads that can cooperate through shared memory and block barriers. A grid contains all blocks from one launch. Blocks may run in any order; your algorithm must work when only some blocks are resident.

For a one-dimensional launch, `i = blockIdx.x * blockDim.x + threadIdx.x`. With 128 threads per block, block 1 starts at element 128. A ceiling division launches enough threads; a bounds check prevents extras from touching memory.

<CudaLaunchLab />

The explorer is an arithmetic model, not a GPU simulator or a prediction of scheduling. It shows the first 64 launched threads and counts all active and guarded threads.

A block size is a resource choice. Start with 128 or 256 threads for simple linear work, check the device and kernel limits, then measure. More threads do not automatically mean more throughput. Learn [grid-stride loops](/language/indexing) to decouple input size from launch size, and [warps](/language/warps) before introducing lane collectives.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
