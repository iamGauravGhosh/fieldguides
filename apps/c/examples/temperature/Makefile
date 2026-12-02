CC = gcc
CPPFLAGS += -Iinclude
CFLAGS += -std=c99 -Wall -Wextra -Wpedantic
OBJECTS = build/main.o build/temperature.o
PROGRAM = build/temperature-demo

.PHONY: all clean
all: $(PROGRAM)

$(PROGRAM): $(OBJECTS)
	$(CC) $(LDFLAGS) $(OBJECTS) $(LDLIBS) -o $@

build/%.o: src/%.c | build
	$(CC) $(CPPFLAGS) $(CFLAGS) -MMD -MP -c $< -o $@

build:
	mkdir -p $@

-include $(OBJECTS:.o=.d)

clean:
	$(RM) $(OBJECTS) $(OBJECTS:.o=.d) $(PROGRAM)
