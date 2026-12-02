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
