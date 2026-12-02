# Laziness, sharing, and strictness

Haskell is non-strict: an argument need not be evaluated unless the result needs it. GHC usually implements this with shared deferred computations called thunks.

```text [GHCi transcript]
ghci> take 3 [1..]
[1,2,3]
ghci> const 7 (error "unused")
7
ghci> False && error "unused"
False
```

The unused expressions are never demanded. Replacing `False &&` with `True &&` would demand the error and throw an exception.

## Outer shape versus the entire value

Weak head normal form (WHNF) means enough evaluation to know the outer constructor. `(1, error "later")` is already a pair in WHNF; its second field is not evaluated. `seq a b` demands `a` to WHNF before yielding `b`. It is not a general “fully evaluate everything” instruction, and it is not an IO sequencing operation.

`$!` is strict application: `f $! x` demands `x` to WHNF. Bang patterns require GHC's `BangPatterns` extension. Deep evaluation uses `deepseq` and `NFData`, a separate package, rather than `seq`.

## The accumulator trap

`foldl (+) 0 xs` can build a long chain of pending additions. For a finite numeric list, prefer `foldl' (+) 0 xs` from `Data.List`. It forces each intermediate accumulator to WHNF. A tuple or record accumulator may still contain deferred fields.

## Sharing can retain memory

Keeping a reference to the start of a large list can keep its consumed prefix alive. Producing a lazy file result inside `withFile` and consuming it after the handle closes is another common mistake. Consume the result within the resource scope; use strict text/bytes APIs when appropriate.

Measure realistic inputs with GHC's [runtime and profiling tools](../ghc/performance). Do not add strictness everywhere: it can evaluate unused work, change termination behavior, and damage streaming.
