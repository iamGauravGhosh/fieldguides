# Kernel launch configuration

The launch expression is `kernel<<<grid, block, sharedBytes, stream>>>(arguments)`. Grid and block are `dim3` values (or integers for one dimension). Omitted shared bytes mean zero; an omitted stream uses the default stream.

```cpp
// Fragment: kernel declaration and device pointers must already exist.
dim3 block(16, 16);
dim3 grid((width + 15) / 16, (height + 15) / 16);
// image_kernel<<<grid, block, 0, stream>>>(pixels, width, height);
```

The product `block.x * block.y * block.z` must fit the device and kernel limits. Shared memory, registers, and launch bounds may impose tighter limits. The launch passes pointer values; it neither copies pointed-to host memory nor validates your array dimensions.

After launch, inspect the launch error, then wait at the actual dependency boundary. A successful launch check is not proof of a successful calculation. Reject zero or invalid dimensions before launching; handle zero work directly on the host. Wide arithmetic is needed when multiplying large grid dimensions.

Dynamic shared memory is declared as `extern __shared__ T data[]` and sized in bytes by the third argument. Do not request more than the device/kernel configuration supports. See [shared-memory reduction](/recipes/reduction), [matrix indexing](/recipes/matrix-add), and [occupancy](/runtime/occupancy).


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `dim3` | Three unsigned dimensions; omitted y and z default to 1. |
| `threadIdx` | Thread coordinates within its block. |
| `blockIdx` | Block coordinates within its grid. |
| `blockDim` | Dimensions of the block. |
| `gridDim` | Dimensions of the grid. |
| `__launch_bounds__` | Annotate intended launch resource bounds; launch must satisfy the stated thread bound. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
