# Debug memory and synchronization

Compile with `-lineinfo` first so diagnostics can name source locations. Keep a small input with a known answer. Use `-G` with cuda-gdb for device stepping; debug instrumentation changes execution and performance.

```sh
compute-sanitizer --tool memcheck ./vector-add
compute-sanitizer --tool racecheck ./block-reduce
compute-sanitizer --tool initcheck ./vector-add
compute-sanitizer --tool synccheck ./block-reduce
```

Memcheck looks for invalid memory accesses and related errors; racecheck focuses on shared-memory hazards; initcheck checks uninitialized device global-memory reads; synccheck finds invalid synchronization usage. These tools have distinct coverage and do not prove every inter-stream or global-memory algorithm correct.

When a later copy reports an illegal access, inspect the earlier kernel. Check bounds, element/byte counts, live allocations, and the correct current device. `CUDA_LAUNCH_BLOCKING=1` is useful as a diagnostic run to localize asynchronous errors, but is not a fix for a dependency bug.

Host AddressSanitizer/UndefinedBehaviorSanitizer can help with host C++ mistakes through supported toolchain settings. They do not replace GPU memory checking. Verify the CPU answer and test non-multiple sizes after every fix. Device `printf` is useful sparingly; thread output order is not deterministic.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html). See [coverage and version policy](/about) for the supported scope.
