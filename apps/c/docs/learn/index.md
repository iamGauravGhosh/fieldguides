# Learn C, one idea at a time

C lets you work closely with data and memory. It also asks you to be precise: the compiler cannot protect you from every mistake. This path starts with **ISO C99 and GCC**, then introduces advanced tools as you need them.

## A route that builds on itself

| Step | Read | You will be able to |
| --- | --- | --- |
| Get something running | [Your first program](./first-program) | Compile a source file and understand each line. |
| Represent your data | [Types](../language/types), [operators](../language/operators) | Choose types and predict calculations. |
| Name and initialize types | [Typedef](../language/typedef), [qualifiers](../language/qualifiers), [initialization](../language/initialization) | Read aliases and qualifiers and give objects valid starting values. |
| Make decisions | [Control flow](../language/control-flow), [functions](../language/functions) | Break a problem into understandable steps. |
| Work with collections | [Arrays](../language/arrays), [pointers](../language/pointers) | Pass data safely and understand bounds. |
| Model a problem | [Structs, unions, enums](../language/aggregates) | Give related data a useful shape. |
| Work with real input | [stdio](../library/stdio), [stdlib](../library/stdlib) | Read files, parse numbers, and handle errors. |
| Use more than one source file | [Your first multi-file program](./multiple-files) | Create a header, compile implementations, and link calls between files. |
| Organize a growing project | [Project layout](./project-layout), [GNU Make](../gcc/makefiles) | Separate public/private interfaces and rebuild when headers change. |
| Design reusable modules | [Opaque types and inline](../language/modules), [storage and linkage](../language/storage) | Keep implementation details private and define shared objects correctly. |
| Go deeper | [Object model](../language/object-model), [advanced C](../language/advanced) | Reason about aliasing, alignment, and concurrency. |

Spend time changing each example. Predict the output, run it, then explain why your prediction was right or wrong. Try empty input, a single item, and the largest value your program promises to support.

## How this reference is written

Each library guide groups related operations, explains their contracts and failure cases, then shows complete programs or labeled fragments. Read the plain-language description first. Use the [symbol index](../library/symbols) when you already know a name.

Language keywords have their own [searchable index](../language/symbols); the [coverage map](../language/coverage) explains which topics have dedicated examples and which remain overviews.

**C99** means the feature is standard starting in C99. A C11 or C23 badge means you must select that version and have a supporting implementation. GNU examples explicitly use `gnu99`; they are outside portable ISO C99.

Next: [write and compile your first program](./first-program).
