# CUDA C++ language reference

CUDA extends C++ with execution-space annotations, a kernel launch expression, thread indices, memory-space qualifiers, and GPU communication operations. Ordinary C++ syntax and fundamentals still matter; the CUDA extensions describe GPU execution and memory.

| Topic | Read this when you need to… |
| --- | --- |
| [Functions and qualifiers](/language/functions) | Decide where a function executes and who may call it. |
| [Indexing](/language/indexing) | Map threads to one or many elements. |
| [Launch configuration](/language/launches) | Choose dimensions, shared bytes, and stream. |
| [Memory spaces](/language/memory-spaces) | Understand registers, shared, local, global, and constant storage. |
| [Synchronization](/language/synchronization) | Coordinate memory access correctly. |
| [Atomics](/language/atomics) | Update shared counters or publish state. |
| [Warps](/language/warps) | Exchange lane values safely. |
| [Cooperative Groups](/language/cooperative-groups) | Express participating groups explicitly. |
| [Device C++](/language/cpp) | Use templates, lambdas, classes, and supported libraries. |
| [Advanced features](/language/advanced) | Find clusters, async copies, tensor operations, dynamic launches, and PTX. |

The [coverage page](/about) distinguishes detailed guides from orientation-only advanced topics. Hardware features are never guaranteed merely because a name compiles.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
