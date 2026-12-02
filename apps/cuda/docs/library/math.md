# Device math, intrinsics, and numeric choices

Device math covers common transcendental, rounding, classification, and bit operations. Select a type deliberately: the `f` suffix usually chooses a float routine, while an unsuffixed literal such as `0.5` is double.

```cpp
// Fragment: a device helper called by a kernel.
#include <cmath>
__device__ float magnitude(float x, float y) {
    return sqrtf(fmaf(x, x, y * y));
}
```

For `(3, 4)` this returns 5. `fmaf` performs a fused multiply-add with one rounding of the fused operation; this can differ from a separately rounded multiply plus add. For extreme magnitudes, `hypotf` is a better starting point than manually squaring values, because intermediate squares may overflow/underflow.

Use `isfinite`/`isnan` where appropriate and decide how the algorithm should handle invalid inputs, infinities, signed zero, and overflow. Fast intrinsics such as `__sinf` trade accuracy/behavior for speed; `--use_fast_math` changes multiple options at once. Validate a numeric error budget before enabling it.

Integer intrinsics help with population counts, bit scans, and byte manipulation, but their argument widths and zero-input contracts differ. Half/bfloat16/vector packed types have separate headers and architecture constraints; storage precision and accumulation precision should be chosen separately.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `sqrtf` | Single-precision square root; define behavior for negative/invalid inputs. |
| `sinf` | Single-precision sine with ordinary math accuracy contract. |
| `cosf` | Single-precision cosine. |
| `expf` | Single-precision exponential; check overflow/underflow for your input range. |
| `logf` | Single-precision natural logarithm; inputs need the intended domain. |
| `fmaf` | Fused float multiply-add with one fused rounding. |
| `hypotf` | Compute a float hypotenuse with a range-aware library implementation. |
| `__sinf` | Fast device sine intrinsic with different accuracy characteristics. |
| `__popc` | Count set bits in an unsigned 32-bit value. |
| `__clz` | Count leading zeros of a 32-bit argument; use the documented zero-input result. |
| `__ffs` | One-based least-significant set-bit position; returns zero when input is zero. |
| `__half` | Half-precision storage/arithmetic type; include cuda_fp16.h and check operation support. |
| `__nv_bfloat16` | Bfloat16 type; include cuda_bf16.h and check hardware/operation support. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/cuda-math-api/index.html). See [coverage and version policy](/about) for the supported scope.
