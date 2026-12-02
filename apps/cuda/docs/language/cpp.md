# C++ in device code

CUDA source is C++. Templates, overloads, classes, operators, references, and compile-time calculations are useful ways to express reusable kernels. A device function can only call functions available in device compilation; including a host header does not make all its facilities device-callable.

```cpp
// Fragment: a reusable functor usable on either processor.
template<class T> struct Scale {
    T factor;
    __host__ __device__ T operator()(T value) const { return factor * value; }
};
```

`Scale<float>{2}(3)` gives 6. Thrust can apply such a functor to a whole device range. Captured pointers in a device lambda must still point to accessible, live storage. NVCC’s extended-lambda features may require `--extended-lambda`; a named functor is often easier to understand and diagnose.

Host RAII wrappers can own streams and allocations. Do not copy a host object containing CPU pointers to the GPU and expect a deep copy. Device-side dynamic allocation uses its own supported facilities/heap; it is usually a poor first choice for per-element work. Device exceptions, RTTI/dynamic casts, virtual dispatch across host/device object provenance, recursion resources, and standard-library facilities have restrictions: consult the CUDA C++ support tables.

Prefer [libcu++](/library/libcudacxx) for supported device-callable C++ facilities, [Thrust](/library/thrust) for algorithms, and [NVCC language modes](/nvcc/compiler) to make compilation choices explicit.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
