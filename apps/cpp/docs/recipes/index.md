# Practical C++ recipes

Complete, small programs combining language features and standard-library tools.

| Task | What you practice |
| --- | --- |
| [Parse a number](/recipes/parse-number) | from_chars, expected errors, complete-input validation |
| [Count words](/recipes/word-count) | streams, unordered maps, sorting for stable output |
| [Sort and search records](/recipes/sort-records) | projections, comparators, preconditions |
| [Read a text file](/recipes/read-file) | RAII, streams, explicit failure paths |
| [Coordinate a work queue](/recipes/work-queue) | mutex, condition variable, shutdown, joining |

Compile named examples using `g++ -std=c++20 -Wall -Wextra -Wpedantic -pthread file.cpp -o app`, except where a C++23 label requires `-std=c++23` and a supporting library. Some recipes accept command-line arguments; their pages show how to use them. In this workspace, executable validation runs in CI only.
