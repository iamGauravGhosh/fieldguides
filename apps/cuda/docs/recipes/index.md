# Worked recipes

Each recipe links to a complete program, explains the mapping from the problem to threads, validates the result, and points out where a different design is preferable.

| Goal | Program | Next variation |
| --- | --- | --- |
| Add arrays | [Vector addition](/learn/first-program) | Grid-stride indexing, then keep buffers across iterations. |
| Process a 2D layout | [Matrix addition](/recipes/matrix-add) | Pitched rows or different tile sizes. |
| Combine many values | [Block reduction](/recipes/reduction) | CUB device reduction or a second GPU phase. |
| Count categories | [Histogram](/recipes/histogram) | Per-block bins when global atomics contend. |
| Queue a pipeline | [Streamed transform](/runtime/streams) | Independent chunks on two streams with events. |
| Replay a repeated pipeline | [Captured graph](/runtime/graphs) | Compatible graph updates or recapture. |
| Transform/filter/group values | [Thrust](/library/thrust) | Scans, reduce-by-key and fancy iterators. |
| Reuse an algorithm workspace | [CUB](/library/cub) | Repeated reductions without reallocation. |
| Apply vector math | [cuBLAS SAXPY](/library/cublas) | GEMM with documented matrix layout. |
| Analyze frequencies | [cuFFT](/library/cufft) | Inverse normalization and real-input layout. |
| Draw reproducible samples | [cuRAND](/library/curand) | Independent per-worker device states. |
| Split device code across files | [Separate compilation](/nvcc/separate-compilation) | A static library with an explicit device-link stage. |

Run terminal examples on a compatible CUDA machine. This website provides explanations and arithmetic models, not an in-browser GPU execution environment. Consult [best practices](/learn/best-practices) before using teaching code in an application.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
