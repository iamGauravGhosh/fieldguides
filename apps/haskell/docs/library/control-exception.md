# Control.Exception

Typed exceptions and reliable acquisition/release in modern base.

**Scope:** Modern base. **Package:** `base`.

Use exceptions for exceptional failure, and Maybe/Either for expected outcomes. The exception type determines what a handler catches.

## Import and explore

```haskell
import Control.Exception
```

This is an import fragment. In GHCi use `:browse Control.Exception` to see your installed version. Examples below assume this import and Prelude.

## Exception, IOException, SomeException, throwIO, try, catch, handle {#entry-1}

```haskell
try :: Exception e => IO a -> IO (Either e a)
```

Raise or catch a specific exception in IO; SomeException can represent any exception.

For example, `try (pure 3) :: IO (Either IOException Int)` gives `returns Right 3`.

Avoid catching SomeException and silently continuing: it includes cancellation/asynchronous failures.

## bracket, bracket_, finally, onException {#entry-2}

```haskell
bracket :: IO a -> (a -> IO b) -> (a -> IO c) -> IO c
```

Acquire a resource, release it reliably, and scope the action that uses it.

For example, `bracket (pure ()) (const (pure ())) (const (pure 7))` gives `returns 7`.

Release runs when use exits normally or exceptionally after successful acquisition; it does not validate the resource itself.

## evaluate, mask, mask_ {#entry-3}

```haskell
evaluate :: a -> IO a
```

Force a value to WHNF in IO; masking controls delivery of asynchronous exceptions around critical transitions.

For example, `evaluate (Just (error "later"))` gives `returns a Just without forcing its payload`.

Use deepseq when full evaluation is required. mask does not prevent every interruptible blocking operation from receiving an exception.

## Usage and best practices

The [exceptions guide](/language/exceptions) explains lazy result timing and cleanup. Prefer higher-level with-style APIs over hand-written exception masking.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Control-Exception.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
