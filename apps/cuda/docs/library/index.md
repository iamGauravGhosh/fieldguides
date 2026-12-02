# Choose the right CUDA library

There is no single ISO “CUDA standard library.” CUDA C++ uses the host C++ library, supported device math/intrinsics, the runtime/driver APIs, CCCL, and specialized toolkit libraries. Knowing which layer owns an operation prevents many mistakes.

| You want to… | Start here |
| --- | --- |
| Use device-callable arrays, tuples, traits, atomics | [libcu++](/library/libcudacxx) |
| Sort, transform, filter, scan, or reduce ranges | [Thrust](/library/thrust) |
| Control workspace or compose block/warp collectives | [CUB](/library/cub) |
| Evaluate math or bit operations in a kernel | [Math and intrinsics](/library/math) |
| Multiply dense matrices or apply vector BLAS | [cuBLAS](/library/cublas) |
| Transform frequency-domain signals | [cuFFT](/library/cufft) |
| Generate random samples | [cuRAND](/library/curand) |
| Find sparse solvers, images, communication, runtime compilation | [Library map](/library/ecosystem) |

The complete examples show buffer setup, library-specific errors, computation, result checks, and cleanup. Compiled toolkit libraries need their link flags; CCCL is primarily template/header based. Their own version numbers can differ from the toolkit version.

<CudaExplorer />

## Further reading

[Official NVIDIA documentation](https://nvidia.github.io/cccl/unstable/cccl/index.html). See [coverage and version policy](/about) for the supported scope.
