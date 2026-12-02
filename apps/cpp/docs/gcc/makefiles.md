# Build a C++ project with GNU Make

Make records which files depend on which other files and rebuilds what is needed.

## A complete Makefile

Run this from the [multi-file example](/learn/multiple-files). Recipe indentation below uses real tab characters.

```makefile [Makefile]
CXX = g++
CPPFLAGS = -Iinclude
CXXFLAGS = -std=c++20 -Wall -Wextra -Wpedantic -g
SOURCES = src/main.cpp src/stats.cpp
OBJECTS = $(SOURCES:src/%.cpp=build/%.o)
DEPS = $(OBJECTS:.o=.d)

.PHONY: all clean
all: build/stats-demo

build/stats-demo: $(OBJECTS)
	$(CXX) $(LDFLAGS) $(OBJECTS) $(LDLIBS) -o $@

build/%.o: src/%.cpp | build
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -MMD -MP -c $< -o $@

build:
	mkdir -p $@

-include $(DEPS)

clean:
	$(RM) -r build
```

`CPPFLAGS` supplies include paths and preprocessor options. `CXXFLAGS` controls C++ compilation. `LDFLAGS` supplies link options; `LDLIBS` contains libraries and comes after objects. CXX is set to g++ in this teaching example, and a command-line `CXX=g++-14` overrides it.

`-MMD -MP` writes dependencies for included project headers. Including the generated `.d` files makes header edits rebuild dependent `.cpp` files. The order-only `| build` prerequisite creates the output directory without making its timestamp force recompilation.

## Use it in your own learning copy

```sh
make
./build/stats-demo
make clean
```

Run `make -n` to inspect planned commands. After a successful build, `make -n -W include/stats.hpp` should plan recompilation of both translation units.

Do not hand-maintain a list of transitive header dependencies for a larger project. Do not set `CC` for a C++ build and expect CXX recipes to change. This workspace performs executable builds in CI only; the commands above document how learners use the example elsewhere.
