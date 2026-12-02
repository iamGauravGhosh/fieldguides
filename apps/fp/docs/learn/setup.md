# Set up your language

Each example is a complete, independent program using only its language’s standard library. Save the selected source under the filename shown. Run commands in a temporary folder; C/C++ commands create a local executable, and TypeScript emits JavaScript into `out`.

## C

Baseline: **C99**. Save as `main.c`.

```sh
gcc -std=c99 -Wall -Wextra -pedantic main.c -o demo && ./demo
```

## C++

Baseline: **C++20**. Save as `main.cpp`.

```sh
g++ -std=c++20 -Wall -Wextra -pedantic main.cpp -o demo && ./demo
```

## Haskell

Baseline: **Haskell 2010**. Save as `Main.hs`.

```sh
runghc -XHaskell2010 Main.hs
```

## Python

Baseline: **Python 3.12+**. Save as `main.py`.

```sh
python3 main.py
```

## TypeScript

Baseline: **TypeScript 5.9+ / ES2020**. Save as `main.ts`.

```sh
pnpm exec tsc --strict --target ES2020 --module commonjs main.ts --outDir out && node out/main.js
```

For TypeScript, use a project with a locally installed TypeScript compiler: `pnpm add -D typescript@5.9.3`. The browser examples do not install or execute compilers. Haskell requires GHC/runghc; Python requires python3; C and C++ require GCC and g++ or equivalent toolchains.

Open the [example explorer](/examples/) to copy a full program and its expected output. The [coverage page](/about) explains validation and numeric limits.
