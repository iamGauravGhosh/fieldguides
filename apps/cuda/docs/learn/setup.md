# Set up the toolkit and GPU

You need three separate things: a compatible NVIDIA GPU, a working NVIDIA driver, and a CUDA Toolkit containing NVCC and headers. A C++ host compiler is also required. Installing a toolkit does not prove that a GPU or usable driver exists.

```sh
nvidia-smi
nvcc --version
nvcc --list-gpu-code
```

`nvidia-smi` reports the driver and its CUDA compatibility ceiling; its “CUDA Version” is not the installed NVCC version. `nvcc --version` identifies the compiler you are actually using. If it is missing, check your toolkit installation and `PATH`.

This guide uses CUDA Toolkit 13.0 as its documentation baseline, C++17, and a Turing `sm_75` teaching target. Choose the architecture that matches your GPU; do not blindly use the examples’ target. Older GPUs may require an older toolkit. Verify supported operating systems and host compiler versions against your selected toolkit’s installation guide.

On Linux, use NVIDIA’s distribution-specific installation instructions. On Windows, use a supported Visual Studio C++ toolchain and an appropriately configured developer terminal. WSL needs NVIDIA’s WSL-specific driver setup. Avoid mixing installation methods.

Once the tools are available, continue with [your first program](/learn/first-program). If compilation works but execution fails, check [troubleshooting](/nvcc/troubleshooting).

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/cuda-installation-guide-linux/index.html). See [coverage and version policy](/about) for the supported scope.
