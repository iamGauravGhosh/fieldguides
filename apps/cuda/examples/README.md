# CUDA example programs

The manifest maps each complete single-file program to its lesson, expected output, and link libraries. Save `check.cuh` beside a downloaded `.cu` file. The separate-compilation example is under `separate/`, with its own copy of the same helper. Lessons show all commands and explain the output and pitfalls.

Examples deliberately include non-multiple input sizes, result validation, checked runtime calls, and successful-path resource cleanup. The error helper exits on failure; application code should use a deliberate recovery/RAII design. These are small teaching programs, not performance benchmarks.

Local checks use NVCC device/host syntax-only flags when available, otherwise explicitly report preprocessing-only coverage. CI compiles/links the complete programs, and the optional GPU workflow runs them and checks output. Compilation and execution are CI-only in this workspace.
