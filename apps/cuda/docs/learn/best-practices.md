# Build habits that prevent GPU bugs

Start with a CPU implementation and a tiny hand-checkable case. Test sizes 1, 31, 32, 33, and a size that is not divisible by your block width. Handle an empty input on the host: a zero-block launch is invalid. Make every output element’s writer explicit.

Keep buffers alive until their last asynchronous user finishes. Write down whether a number is bytes, elements, rows, or a byte pitch. Check multiplication overflow before allocating untrusted sizes. Prefer an owning host wrapper around raw runtime allocations in application code.

Make synchronization part of the algorithm. Threads that participate in a block collective must reach it consistently. Blocks cannot implement a reliable global barrier by spinning on a counter in an ordinary launch.

Optimize a correct baseline: reuse allocations, reduce unnecessary transfers, arrange adjacent threads to access adjacent data, and profile before adding shared memory. Try a library implementation and include transfer/initialization costs in end-to-end comparisons. Treat occupancy as a diagnostic rather than a score.

For floating-point results, define absolute/relative tolerances and test representative ranges. Reordering sums, changing precision, and enabling fast math can change results. Record the GPU, toolkit, inputs, flags, and timing method with performance claims.

Continue with [profiling](/nvcc/profiling), [coalescing](/language/memory-spaces), and the [example recipes](/recipes/).

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-best-practices-guide/index.html). See [coverage and version policy](/about) for the supported scope.
