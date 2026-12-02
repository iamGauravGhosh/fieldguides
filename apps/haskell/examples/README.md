# Worked Haskell examples

These files match the complete source fences in the documentation. Do not paste GHCi transcript prompts into source files. Compiler and IO assumptions are described in each guide.

For learning outside this workspace's validation workflow, load a standalone file with `ghci programs/SortRecords.hs`, or use `runghc programs/SortRecords.hs`. FileSummary expects a file named `sample.txt` in the working directory; CLI and interactive examples need the inputs shown in the guide. The hello-guide folder contains a complete Cabal package.

Inside this repository, local automated checks are syntax/type checks only: `pnpm --filter @apps/haskell check:examples --require-ghc`. Compiled example execution and production site builds are CI-only. The execution harness uses temporary working directories and validates stdout, stderr, input rejection, and exit status.
