---
outline: false
---

# See the pipeline work

Change the input and inspect each intermediate value. Toggle a stage to see how the result changes. This model runs the fixed operations in your browser; it is not a compiler or an editor for arbitrary source code.

<PipelineLab />

## What to notice

Filtering can shorten the collection, mapping keeps its length, and folding produces a single total. Empty input folds to zero. The original input stays available because each enabled transformation returns a separate array.

The lab accepts up to 24 comma-separated integers between -100 and 100. These bounds keep all the displayed arithmetic exact and easy to inspect. An invalid input stops the calculation and shows a message.

The [five-language collection example](/concepts/collections) uses the default input with all stages enabled and prints `56`. Its source stays fixed when you change the lab. C’s fused loop, lazy views, generators, and array methods can produce the same result with different runtime costs.
