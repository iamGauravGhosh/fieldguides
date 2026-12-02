# CUDA Fieldguide

A VitePress reference for CUDA C++ with NVIDIA NVCC: 53 guides, 177 searchable feature/API entries, and 18 complete programs including a separate-compilation project. It uses the shared Fieldguides theme, local search, a responsive CUDA homepage, an API explorer, and an interactive thread-index model. Existing language apps remain independent.

The documentation baseline is CUDA Toolkit 13.0, C++17, and an illustrative `sm_75` target. Select an architecture supported by your toolkit and GPU. The guide covers core language extensions, runtime operations, libcu++, Thrust, CUB, cuBLAS, cuFFT, cuRAND, best practices, debugging, and profiling. Specialized runtime families and advanced hardware features have source maps and explicitly limited orientation coverage. It is not an exhaustive overload-by-overload reference. See [coverage and sources](docs/about.md).

From the workspace root:

```sh
pnpm install
pnpm dev:cuda
pnpm --filter @apps/cuda check
pnpm check
```

The app reserves port **5176**. Do not start another dev server if one is already running. The shared VitePress configuration supplies full-text local search, dark/light mode, code highlighting/copy, heading outlines, and previous/next navigation.

Local validation renders Markdown and Vue templates, checks routes/anchors and the API catalog, exercises component interactions and SSR, checks example/source/download parity, and performs host/device syntax checks when NVCC supports `--fdevice-syntax-only`. This flag is newer than CUDA 13.0. An older compiler explicitly reports preprocessing-only coverage; missing NVCC is reported as skipped locally and fails CUDA CI. No local compiler check creates object code or runs a GPU program. The GNU host syntax flag requires a GNU-compatible host compiler.

Set `NVCC` to choose the CUDA compiler, `CUDA_HOST_CXX` for a supported host compiler, and `CUDA_ARCH` for a real target such as `sm_75`. CUDA CI is separate from the general workspace job so that non-CUDA validation does not require a toolkit. The general job explicitly sets `CUDA_SKIP_COMPILER=1`, while the CUDA job requires NVCC and does not skip compiler validation. CI compiles/links all examples using CUDA 13.0; no GPU is needed for that job. The manually dispatched GPU job requires a configured self-hosted Linux x64 runner labeled `gpu`, a compatible toolkit/driver/device, Node 22+, and PNPM 10.33.0. Select its target with the workflow input, then it runs every program and verifies expected output. GPU execution is not implied by a successful compile-only job.

Builds and example compilation/execution are CI-only:

```sh
# CI only:
pnpm --filter @apps/cuda ci:compile
pnpm --filter @apps/cuda ci:gpu
```

The example sources live in `examples/`; downloadable copies in `docs/public/examples/` must remain identical to their lessons. `examples/check.cuh` is the shared checked-error helper. The web app never executes CUDA in the browser. CUDA-specific components and styles stay in this app; no GPU dependency is needed to read the reference.
