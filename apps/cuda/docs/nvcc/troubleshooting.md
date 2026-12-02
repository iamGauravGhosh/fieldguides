# Troubleshoot common CUDA failures

| Symptom | Check and next action |
| --- | --- |
| `nvcc: command not found` | Toolkit installation and PATH; the driver alone does not install NVCC. |
| Unsupported host compiler | Use a host compiler in this toolkit’s supported matrix and select it with `-ccbin`. |
| Unsupported `gpu-architecture` | Inspect `--list-gpu-arch`/`--list-gpu-code`; select a supported toolkit/target pair. |
| No kernel image for device | Binary lacks a suitable cubin/PTX path; rebuild for the installed GPU. |
| Driver version insufficient | Align driver/runtime/toolkit requirements; report all three versions. |
| Invalid configuration | Zero/oversized grid or block, excessive shared memory, or violated launch constraints. |
| Illegal memory access | Bounds, byte counts, dangling buffers, wrong device pointer, or a race. Debug the first failing kernel. |
| Unspecified launch failure | Check earlier errors, synchronization misuse, resource failures, and sanitizer output. |
| Undefined device symbol | Missing definition, incompatible target, or missing relocatable device/device-link step. |
| Undefined `cublas*`/`cufft*`/`curand*` symbol | Link the matching library and ensure headers and library paths belong to compatible installations. |
| Output is stale or intermittent | Missing inter-stream dependency, early host access, uninitialized data, or conflicting writers. |
| Managed example unexpectedly slow | Migration and CPU/GPU ping-pong; compare explicit transfers and a persistent GPU working set. |

Record the minimal input and exact command, capture the first error, and check [device/toolkit versions](/runtime/devices). Do not fix a race by adding arbitrary sleeps. A compiler succeeding only proves the translation was accepted; it does not prove memory ownership or runtime feature support.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-compiler-driver-nvcc/index.html). See [coverage and version policy](/about) for the supported scope.
