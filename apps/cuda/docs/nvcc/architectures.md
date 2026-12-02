# Choose GPU targets and PTX fallback

Compute capability describes hardware features. NVCC’s `sm_XX` target selects real GPU machine code; `compute_XX` selects a virtual architecture for PTX. The driver may JIT suitable PTX on a compatible newer GPU, subject to driver/PTX-version compatibility.

```sh
# Inspect what this compiler can target.
nvcc --list-gpu-arch
nvcc --list-gpu-code

# Example: real code for Turing plus a forward PTX path.
nvcc -std=c++17 vector-add.cu -o vector-add   -gencode arch=compute_75,code=sm_75   -gencode arch=compute_75,code=compute_75
```

This is an illustrative distribution choice, not the best target set for every application. Add real targets for GPUs you actually support; test each supported class. Newer instructions require the appropriate virtual and real target and cannot appear merely because you included PTX for an older feature set.

`-arch=native` can be convenient for a local machine with a visible GPU, but a binary built that way is not a deliberate portable distribution. Toolkit releases can remove old targets. Do not infer NVCC’s installed version from the driver’s reported compatibility value.

For 9.0 clusters, tensor-core variants, or architecture-specific suffix targets, read the relevant feature’s compatibility requirements and build a fallback. A newer driver cannot turn an older GPU into a device supporting those instructions.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-compiler-driver-nvcc/index.html). See [coverage and version policy](/about) for the supported scope.
