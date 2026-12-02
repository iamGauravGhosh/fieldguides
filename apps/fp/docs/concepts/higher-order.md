# Higher-order functions

A higher-order function takes a function as an argument or returns a function. It lets you separate a reusable pattern from the particular behavior you want today.

## Pass behavior in

The [composition example](/concepts/composition) takes two functions. C passes function pointers; C++ accepts callables; Haskell, Python, and TypeScript treat functions as values. The same idea powers `map`: the collection traversal stays the same while its element transformation changes.

```ts
// Fragment: a reusable traversal over a read-only input.
function transform<A, B>(values: readonly A[], f: (a: A) => B): B[] {
  return values.map(f);
}

const lengths = transform(["map", "filter"], text => text.length); // [3, 6]
```

## Return behavior

A closure pairs a function with the environment it uses. For example, `makeAdder(3)` can return a function that adds three to its argument. C99 has function pointers but no built-in closures; an explicit struct containing a callback and context can model this pattern.

In C++, capture a value when the returned lambda should own it; a captured reference can dangle after its owner dies. In Python and TypeScript, a captured mutable object can change the function’s behavior later. A closure is not a purity guarantee.

## Currying and partial application

Currying represents a multi-argument function as a sequence of one-argument functions. Haskell functions are curried: `add a b` can be read as `(add a) b`. Partial application supplies some arguments now to obtain a function for the rest. You can use partial application without making every API curried.

```haskell
-- Fragment to try in GHCi.
let add a b = a + b
let addThree = add 3
addThree 10 -- 13
```

## Try it

Modify the [composition program](/concepts/composition) to accept a different second function. Then consider a callback that increments a global counter. Is the higher-order operation still a pure calculation? Explain the difference between passing a function and guaranteeing its behavior.
