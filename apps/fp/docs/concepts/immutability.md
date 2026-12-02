# Immutable data

An immutable update produces a new value instead of changing a value that another part of the program may still be using. Keeping both versions makes the data flow easier to follow.

## The same idea in five languages

Each tab is a complete program. See [setup](/learn/setup) for commands.

::: code-group

```c [C]
#include <stdio.h>

typedef struct { int x; int y; } Point;
static Point move_x(Point point, int distance) {
    point.x += distance; /* Only the local value copy changes. */
    return point;
}

int main(void) {
    const Point original = {3, 4};
    const Point moved = move_x(original, 5);
    printf("%d %d\n", original.x, moved.x);
    return 0;
}
```

```cpp [C++]
#include <iostream>

struct Point { int x; int y; };
Point move_x(Point point, int distance) {
    point.x += distance;
    return point;
}

int main() {
    const Point original{3, 4};
    const auto moved = move_x(original, 5);
    std::cout << original.x << ' ' << moved.x << '\n';
}
```

```haskell [Haskell]
module Main where

data Point = Point { x :: Integer, y :: Integer }

moveX :: Point -> Integer -> Point
moveX point distance = point { x = x point + distance }

main :: IO ()
main = do
    let original = Point 3 4
        moved = moveX original 5
    putStrLn (show (x original) ++ " " ++ show (x moved))
```

```python [Python]
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Point:
    x: int
    y: int

def move_x(point, distance):
    return replace(point, x=point.x + distance)

original = Point(3, 4)
moved = move_x(original, 5)
print(original.x, moved.x)
```

```ts [TypeScript]
type Point = Readonly<{ x: number; y: number }>;

function moveX(point: Point, distance: number): Point {
  return { ...point, x: point.x + distance };
}

const original: Point = { x: 3, y: 4 };
const moved = moveX(original, 5);
console.log(original.x, moved.x);
```

:::

Expected output:

```text
3 8
```

## Read the result

The output `3 8` shows the old x coordinate followed by the new one. In C and C++, the parameter is a value copy of a small struct. Haskell record update creates a new value. Python uses a frozen dataclass and `replace`; TypeScript uses an object spread and a readonly type.

## Shallow is not deep

A record containing a pointer, list, or nested object can still share underlying data. Copying its outer structure does not necessarily copy its children. Similarly, TypeScript `Readonly<T>` and Python’s frozen dataclasses do not recursively freeze every reachable object.

Persistent data structures preserve old versions by sharing unchanged pieces. Ordinary array copying is a different technique with different costs. Do not assume a shallow copy is a persistent collection or that copying is always cheap.

## Try it

Add a nested list of tags to the point. Can changing the tags through the new value affect the old one? Draw which values are shared, then decide whether the contract permits that sharing.
