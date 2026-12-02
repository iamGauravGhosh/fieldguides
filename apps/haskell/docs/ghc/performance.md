# Performance: measure time and retained memory

Start with a correct program and representative input. Lists, laziness, numeric types, and IO buffering all affect performance; one small timing in GHCi is not a useful benchmark.

## Basic runtime statistics

For your own Haskell program:

```sh
ghc -O2 -rtsopts Main.hs -o app
./app +RTS -s
```

The runtime summary includes allocation and garbage collection information. High allocation and high residency are different problems: temporary objects can allocate heavily without staying live. `-O2` changes optimization, not correctness requirements.

## A useful investigation order

1. Check asymptotic cost: repeated list indexing or appending can dominate everything else.
2. Check data representation: use a map for lookup, packed text for large textual data, bytes for binary files.
3. Check retained references and deferred accumulators.
4. Profile before introducing strict fields or specialized low-level code.

Cost-center profiling may require profiling versions of libraries and different build options. Heap profiles describe retained data over time. Event logs help inspect runtime/concurrency behavior. Use the [versioned GHC profiling guide](https://downloads.haskell.org/ghc/9.12.2/docs/users_guide/profiling.html) for flags supported by your toolchain.

A strict fold is not a universal memory fix; it forces only the accumulator's outer form. Parallelism is not a universal speedup; scheduling, allocation, and evaluating thunks in the wrong thread can dominate small tasks.
