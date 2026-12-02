# Practical Haskell recipes

Each recipe combines a small pure calculation with a complete program, representative input/output, and limits. Start with [your first program](/learn/first-program) if the command-line steps are unfamiliar.

| Task | Recipe | Ideas practiced |
| --- | --- | --- |
| Accept a positive count | [Parse input](./parse-input) | readMaybe, Either, guards, retrying IO. |
| Process a file one line at a time | [File summary](./file-summary) | withFile, EOF, strict accumulation. |
| Sort domain records | [Sort records](./sort-records) | ADTs, records, comparing, stable sorting. |
| Count word occurrences | [Word frequency](./word-frequency) | normalize, sort/group, transformations. |
| Validate arguments | [Command-line program](./cli) | getArgs, pattern matching, stderr, exit codes. |
| Combine optional lookups | [Optional workflow](./optional-workflow) | Maybe, fmap, Applicative, Monad. |

All programs use Haskell 2010 and base unless an extension is shown. The examples directory also includes the complete Cabal project and the multi-module lesson. Commands in these guides are for running the example as a learner; the workspace's automated local checks only type-check.
