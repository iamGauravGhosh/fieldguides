# Start learning CUDA

CUDA C++ puts ordinary C++ host code and GPU kernels in one program. You need basic variables, functions, loops, arrays, and pointers; the guide explains the GPU concepts as they appear. If C++ is new, keep the workspace’s C++ guide nearby.

1. [Set up NVCC](/learn/setup): identify the toolkit, driver, and GPU.
2. [Run vector addition](/learn/first-program): follow every allocation, copy, launch, and cleanup.
3. [Understand threads](/learn/threads): change a launch and see which elements each thread handles.
4. [Handle errors](/learn/errors): distinguish launch errors from execution failures.
5. [Use memory deliberately](/runtime/memory): learn bytes, ownership, and transfer directions.
6. [Choose a library](/library/): reach for an algorithm before writing a kernel.
7. [Improve a correct program](/learn/best-practices): measure and compare against a CPU answer.

Every complete program has a source download, a compile command, expected output, and a check of its computed values. Small code fragments elsewhere illustrate one idea and are labeled as fragments. The web app teaches CUDA; it does not compile or execute GPU code in your browser.

Already experienced? Use the [API explorer](/library/symbols), [language map](/language/), or [NVCC reference](/nvcc/).

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
