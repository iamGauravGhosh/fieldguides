# Measure before optimizing

First ask where total time goes: initialization, CPU work, transfers, synchronization, or kernels. Use Nsight Systems to inspect the timeline and Nsight Compute to investigate a particular kernel’s resource and memory behavior.

```sh
nsys profile --trace=cuda,nvtx -o timeline ./vector-add
ncu --set basic ./vector-add
```

Tool availability and permissions depend on the environment; GPU performance-counter access may be restricted. Add NVTX ranges around meaningful stages, then capture a representative steady-state workload. Do not report a profiler-instrumented run as ordinary wall-clock throughput.

For GPU intervals use [events](/runtime/events) in the measured stream, warm up initialization/JIT first, repeat enough work, and synchronize the stop event before reading elapsed time. For end-to-end latency use a host timer around the full task including its completion wait. The numbers answer different questions.

Reduce large transfers or repeated allocation before tuning a handful of instructions. Compare adjacent-access layout, block sizes, and library implementations while keeping result validation enabled. Report the GPU, toolkit, flags, data size, warmup, repetitions, median/spread, and whether transfers are included. A single tiny vector-add launch is a teaching example, not evidence of GPU speedup.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/nsight-systems/UserGuide/index.html). See [coverage and version policy](/about) for the supported scope.
