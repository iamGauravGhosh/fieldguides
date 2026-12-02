# Coverage and sources

This is a practical introduction to functional programming across five languages, with eight concept guides, five language notes, 25 complete programs, exercises with solutions, and an interactive pipeline model. It is a learning guide, not an exhaustive language reference or a complete account of functional programming theory.

## Teaching baselines

Examples target C99, C++20, Haskell 2010, Python 3.12+, and TypeScript 5.9+ with ES2020. They use standard libraries and no application framework. Exact tool installation varies by operating system; [setup](/learn/setup) shows the commands after tools are installed.

The programs use deliberately small inputs. C/C++ integer examples assume their results fit in `int`; TypeScript integer examples assume safe integers. The division example assumes finite inputs and handles a zero denominator. Local syntax checks do not prove every possible input meets these contracts.

## How examples are checked

The app checks Markdown links and anchors, navigation targets, Markdown/Vue compilation, component server rendering, interactive state, example consistency, and supported compiler syntax. Local compiler checks do not create executables. CI executes all 25 programs and checks their expected output, then builds the documentation. The pipeline lab evaluates fixed JavaScript operations; it does not run the C, C++, Haskell, Python, or TypeScript programs.

## Primary sources

These sources provide language semantics and further reading. The guide’s explanations and worked examples are written for this cross-language learning path.

- [C99 committee draft N1256](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf): function pointers, value passing, and qualifiers.
- [C++ Core Guidelines, F.8](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rf-pure): guidance on pure functions.
- [C++ working draft, ranges](https://eel.is/c++draft/ranges): views and range adaptors.
- [Haskell 2010 Report](https://www.haskell.org/onlinereport/haskell2010/): the language and its core libraries.
- [Python 3.12 Functional Programming HOWTO](https://docs.python.org/3.12/howto/functional.html): iterators, generators, and functional tools.
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html): functions, unions, and read-only types.
- [TypeScript object types](https://www.typescriptlang.org/docs/handbook/2/objects.html): the limits of `readonly`.

## What comes next

After these foundations, explore algebraic data types, property-based testing, persistent collections, effect systems, functor/applicative/monad laws, and performance profiling. Keep those topics grounded in a program you can explain and test.
