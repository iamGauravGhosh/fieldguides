# Concurrency in GHC

Concurrency is not part of Haskell 2010's portable core library. GHC's `base` provides threads and synchronization; packages such as `async` and `stm` provide higher-level tools.

```haskell [Threads.hs]
module Main where

import Control.Concurrent (forkIO, newEmptyMVar, putMVar, takeMVar)

main :: IO ()
main = do
  result <- newEmptyMVar
  _ <- forkIO (putMVar result (sum [1..100] :: Integer))
  total <- takeMVar result
  print total
```

Output is `5050`. `takeMVar` waits for a value; the main thread does not exit before receiving it. This teaching example does not propagate child exceptions: if the worker throws before `putMVar`, the main thread can block. In application code prefer scoped workers and exception propagation, for example the separate `async` package.

## Concurrency versus parallelism

Concurrency structures overlapping tasks. Parallelism executes work simultaneously on multiple cores. Use a threaded executable and an appropriate RTS capability setting (`-threaded -rtsopts`, then `+RTS -N2`) when the workload benefits. Laziness may defer work until the receiving thread; sending a thunk does not guarantee computation happened in the worker.

`MVar` is a synchronized mutable cell. `IORef` is a mutable reference but ordinary read/write pairs are not atomic transactions. STM uses `TVar` values and `atomically` for composable transactions; it is in package `stm`, not the Report library.

Always design cancellation, exception propagation, and worker lifetime. Do not coordinate correctness using `threadDelay`; elapsed time is not evidence a worker finished.
