# Cooperative Groups

Cooperative Groups names the threads participating in an operation. This improves the readability of algorithms that otherwise hide a required block or warp behind a helper function.

```cpp
#include <cooperative_groups.h>
namespace cg = cooperative_groups;
// Fragment: launch a block whose size is a multiple of 32.
__global__ void group_example(int* output) {
    auto block = cg::this_thread_block();
    auto tile = cg::tiled_partition<32>(block);
    int value = tile.shfl(7, 0);
    output[block.thread_rank()] = value;
}
```

Every thread in each tile calls the shuffle. The output is 7 in every launched position. Allocate enough output for the whole launch. `block.sync()` coordinates the block; `tile.sync()` coordinates its tile. Passing a group into a helper makes the expected participants explicit.

`this_grid().sync()` is different: it requires a valid cooperative launch and a launch size satisfying residency constraints. Query support, compute a legal grid, and use `cudaLaunchCooperativeKernel`; an ordinary `<<<...>>>` launch does not provide a grid barrier. Prefer separate kernels if a cooperative grid is unnecessary. Cooperative multi-device launch APIs have version/deprecation constraints; build new multi-GPU designs around explicit device ownership and supported communication facilities.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cooperative_groups::this_thread_block` | Obtain the current block group. |
| `cooperative_groups::tiled_partition` | Partition a parent group; all required parent participants must cooperate. |
| `cooperative_groups::this_grid` | Grid group; grid synchronization requires a cooperative launch. |
| `cudaLaunchCooperativeKernel` | Launch a kernel with cooperative-grid constraints; query device support and residency limits. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
