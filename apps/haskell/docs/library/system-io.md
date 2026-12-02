# System.IO

Terminal streams, files, handles, buffering, and text operations.

**Scope:** Haskell 2010. **Package:** `base`.

Text IO uses characters and an encoding policy, not raw bytes. Some convenience readers are lazy. A Handle is a resource whose lifetime must enclose consumption of its contents.

## Import and explore

```haskell
import System.IO
```

This is an import fragment. In GHCi use `:browse System.IO` to see your installed version. Examples below assume this import and Prelude.

## IO, FilePath, Handle, stdin, stdout, stderr {#entry-1}

```haskell
type FilePath = String; hPutStrLn :: Handle -> String -> IO ()
```

Identify IO actions, paths, open streams, and standard stream handles.

For example, `hPutStrLn stderr "invalid input"` gives `prints a diagnostic to standard error`.

A String path is not checked for existence or portable naming rules by its type.

## IOMode, ReadMode, WriteMode, AppendMode, ReadWriteMode, withFile {#entry-2}

```haskell
withFile :: FilePath -> IOMode -> (Handle -> IO r) -> IO r
```

Open, use, and reliably close a file within a callback.

For example, `withFile "note.txt" WriteMode (\h -> hPutStrLn h "hello")` gives `writes hello and a newline`.

WriteMode truncates existing content. Do not let lazy reads or a scoped handle escape for later use.

## openFile, hClose, hIsOpen, hIsClosed, hIsReadable, hIsWritable, hIsSeekable {#entry-3}

```haskell
openFile :: FilePath -> IOMode -> IO Handle; hClose :: Handle -> IO ()
```

Manually manage a handle or inspect its capabilities/state.

For example, `withFile "note.txt" ReadMode hIsReadable` gives `True for a readable opened file`.

Prefer withFile; state queries are observations, not locks guaranteeing future operations succeed.

## readFile, writeFile, appendFile {#entry-4}

```haskell
readFile :: FilePath -> IO String; writeFile, appendFile :: FilePath -> String -> IO ()
```

Read lazy text, replace a file's text, or append text.

For example, `writeFile "note.txt" "one\n" >> appendFile "note.txt" "two\n"` gives `writes two lines to note.txt`.

Lazy read errors can occur while consuming data. Do not lazily read and overwrite the same file in one pipeline.

## hGetChar, hGetLine, hLookAhead, hGetContents, getChar, getLine, getContents {#entry-5}

```haskell
hGetLine :: Handle -> IO String; hGetContents :: Handle -> IO String
```

Read one character, a line without newline, look ahead, or lazily read remaining text.

For example, `getLine` gives `returns the typed line without its newline`.

Reading at EOF can raise an exception. hGetContents uses a semi-closed handle; consumption controls completion.

## hPutChar, hPutStr, hPutStrLn, hPrint, putChar, putStr, putStrLn, print, interact {#entry-6}

```haskell
hPrint :: Show a => Handle -> a -> IO (); interact :: (String -> String) -> IO ()
```

Write characters/text/Show values, or transform all standard input lazily.

For example, `putStrLn "hello"` gives `prints hello without quotation marks`.

`print "hello"` includes quotation marks because it uses Show. Flush an unnewline-terminated interactive prompt when needed.

## readIO, readLn {#entry-7}

```haskell
readIO :: Read a => String -> IO a; readLn :: Read a => IO a
```

Parse a Haskell representation inside IO, optionally reading a line first.

For example, `readIO "42" :: IO Int` gives `returns 42`.

Malformed input raises an exception. Prefer readMaybe plus a domain-specific error message.

## hFileSize, hSetFileSize {#entry-8}

```haskell
hFileSize :: Handle -> IO Integer; hSetFileSize :: Handle -> Integer -> IO ()
```

Inspect or alter file size in bytes.

For example, `withFile "note.txt" ReadMode hFileSize` gives `returns its byte size`.

Byte size is not the number of Unicode characters. Resizing requires a suitable writable handle and can destroy data.

## hIsEOF, isEOF, hWaitForInput, hReady {#entry-9}

```haskell
hWaitForInput :: Handle -> Int -> IO Bool
```

Test end of input or wait for availability with a millisecond timeout.

For example, `hWaitForInput stdin 0` gives `reports whether input is immediately available`.

EOF and readiness are distinct; these operations can block or throw according to handle/device behavior. Avoid polling as synchronization.

## BufferMode, NoBuffering, LineBuffering, BlockBuffering, hSetBuffering, hGetBuffering, hFlush {#entry-10}

```haskell
hSetBuffering :: Handle -> BufferMode -> IO (); hFlush :: Handle -> IO ()
```

Control buffering and push pending output to the underlying device.

For example, `hFlush stdout` gives `flushes pending output`.

Flush is not a guarantee of durable storage. BlockBuffering takes an optional buffer size.

## HandlePosn, hGetPosn, hSetPosn, SeekMode, AbsoluteSeek, RelativeSeek, SeekFromEnd, hSeek, hTell {#entry-11}

```haskell
hSeek :: Handle -> SeekMode -> Integer -> IO (); hTell :: Handle -> IO Integer
```

Save/restore opaque positions or seek on supporting handles.

For example, `withFile "note.txt" ReadMode hTell` gives `0 at the initial position`.

Do not assume arbitrary byte offsets are valid character boundaries in encoded text. Pipes/terminals may not support seeking.

## hIsTerminalDevice, hSetEcho, hGetEcho, hShow {#entry-12}

```haskell
hSetEcho :: Handle -> Bool -> IO (); hShow :: Handle -> IO String
```

Inspect terminal status, control terminal echo, or get a debugging description.

For example, `hIsTerminalDevice stdin` gives `True when attached to a terminal`.

Restore echo with exception-safe cleanup. hShow output is diagnostic, not a stable machine format.

## fixIO {#entry-13}

```haskell
fixIO :: (a -> IO a) -> IO a
```

Tie a recursive knot through an IO computation when its result can be consumed lazily.

For example, `fixIO (\_ -> pure (7 :: Int))` gives `returns 7`.

Advanced: demanding the recursive result too early can fail or loop. Prefer ordinary explicit state for beginner code.

## Usage and best practices

For bounded line processing use hGetLine inside withFile, as in [file summary](/recipes/file-summary). Modern base adds encoding and binary-handle APIs beyond the Report. For large text/bytes, use strict or streaming APIs from text/bytestring with an explicit encoding decision.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`AbsoluteSeek` · `AppendMode` · `BlockBuffering` · `BufferMode` · `FilePath` · `Handle` · `HandlePosn` · `IO` · `IOMode` · `LineBuffering` · `NoBuffering` · `ReadMode` · `ReadWriteMode` · `RelativeSeek` · `SeekFromEnd` · `SeekMode` · `WriteMode` · `appendFile` · `fixIO` · `getChar` · `getContents` · `getLine` · `hClose` · `hFileSize` · `hFlush` · `hGetBuffering` · `hGetChar` · `hGetContents` · `hGetEcho` · `hGetLine` · `hGetPosn` · `hIsClosed` · `hIsEOF` · `hIsOpen` · `hIsReadable` · `hIsSeekable` · `hIsTerminalDevice` · `hIsWritable` · `hLookAhead` · `hPrint` · `hPutChar` · `hPutStr` · `hPutStrLn` · `hReady` · `hSeek` · `hSetBuffering` · `hSetEcho` · `hSetFileSize` · `hSetPosn` · `hShow` · `hTell` · `hWaitForInput` · `interact` · `isEOF` · `openFile` · `print` · `putChar` · `putStr` · `putStrLn` · `readFile` · `readIO` · `readLn` · `stderr` · `stdin` · `stdout` · `withFile` · `writeFile`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch41.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
