# Several GPUs and peer memory

Treat each device as a separate owner with its own allocations, streams, and completion events. Partition the input, select the owning device in the host thread, and create resources for that device. First get one partition correct before adding communication.

```cpp
// Fragment: validate that device ordinals 0 and 1 exist first.
int can_access = 0;
CUDA_CHECK(cudaDeviceCanAccessPeer(&can_access, 0, 1));
// If supported, select device 0 and enable its access to device 1.
// CUDA_CHECK(cudaSetDevice(0));
// CUDA_CHECK(cudaDeviceEnablePeerAccess(1, 0));
```

Peer access is directional and topology-dependent. An address being numerically identical does not prove that another device may dereference it. Explicit peer copies use source/destination device ordinals; establish producer completion and destination consumer ordering. Host-staged copies provide a fallback when direct peer access is unavailable.

For reductions or broadcasts across many GPUs, use an appropriate communication library such as NCCL and its supported topology/stream rules. NVLink availability is not a universal promise of peer accessibility. Record device identities and partition sizes when checking results. Multi-process sharing adds separate IPC/ownership constraints and is outside this guide’s complete examples.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaDeviceCanAccessPeer` | Query directional peer access capability between device ordinals. |
| `cudaDeviceEnablePeerAccess` | Enable current device access to a peer when supported. |
| `cudaMemcpyPeerAsync` | Enqueue a copy with explicit source/destination devices; order producers and consumers. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__PEER.html). See [coverage and version policy](/about) for the supported scope.
