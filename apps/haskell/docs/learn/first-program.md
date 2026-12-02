# Your first Haskell program

GHC is the Glasgow Haskell Compiler. GHCi is its interactive environment. Cabal manages packages and projects; it is a separate tool, not the language itself.

## Install and check the tools

Use the platform instructions on [GHCup](https://www.haskell.org/ghcup/). Install a supported GHC and Cabal; an editor can use Haskell Language Server when a matching version is available. Check in a terminal:

```sh
ghc --version
ghci --version
cabal --version
```

The examples use explicit Haskell 2010 unless marked otherwise. You do not need to select the newest release to learn these fundamentals.

## Try an expression

Start `ghci`, then type:

```text [GHCi transcript]
ghci> 6 * 7
42
ghci> map (* 2) [1, 2, 3]
[2,4,6]
ghci> :type not
not :: Bool -> Bool
ghci> :quit
```

`map` applies a function to each list element. `(* 2)` means “multiply the supplied value by two.” The [functions guide](../language/functions) explains these operator sections.

## Save a program

```haskell [Hello.hs]
module Main where

main :: IO ()
main = do
  putStrLn "What is your name?"
  name <- getLine
  putStrLn ("Hello, " ++ name ++ "!")
```

`module Main` names the executable's entry module. `main :: IO ()` says that `main` is an action which returns no interesting result. `do` sequences actions. `<-` names an action's result; `++` joins lists, including strings.

Run `runghc Hello.hs`, type `Ada`, and press Enter:

```text
What is your name?
Ada
Hello, Ada!
```

`Ada` is your input; the program prints the other two lines. For an executable use `ghc -XHaskell2010 -Wall Hello.hs -o hello`, then `./hello` (Windows: `hello.exe`). To check without producing an executable: `ghc -XHaskell2010 -Wall -fno-code Hello.hs`.

## Change it

Try an empty name: the program prints `Hello, !`. Add an `if null name then ... else ...` expression to choose a default name. Both branches must produce the same type, here `String` inside the `putStrLn` call.

Prefer `getLine` plus [safe parsing](../recipes/parse-input) to `readLn` for untrusted input. EOF is an IO exception, not an empty line. See [IO errors](../library/system-io-error).
