# Promise.all Stretch Goal Progress

## Goal

Build a simplified `Promise.all` from scratch in `promiseAll.js`, step by step, with explanations and tests.

## Implemented in `promiseAll.js`

- Accepts an iterable and converts it with `Array.from(iterable)`.
- Empty input resolves immediately with `[]`.
- Wraps each input with `Promise.resolve(item)`, supporting Promises, thenables, and plain values.
- Preserves input order by writing to `results[index]`.
- Tracks pending inputs with `remaining` and resolves when it reaches `0`.
- Rejects immediately with the first rejection reason.
- Uses two-argument `.then(onFulfilled, onRejected)` to handle both paths.

## Verified behavior

- Success path: three `getData` calls resolve in input order despite different delays:
  `['Yes for id: 0', 'Yes for id: 1', 'Yes for id: 2']`.
- Failure path: one failing input rejects immediately at its failure time with the original error;
  other inputs still run, and the outer promise stays rejected.

## Current step (Step 7)

Edge-case tests were added to `index.js`:

```js
// await testPromiseAll();

console.log("empty:", await promiseAll([]));
console.log("mixed:", await promiseAll([1, Promise.resolve(2), 3]));

const thenable = {
  then(resolve) {
    setTimeout(() => resolve("from thenable"), 500);
  },
};

console.log("thenable:", await promiseAll([thenable, "plain"]));
```

Expected output:

```text
empty: []
mixed: [ 1, 2, 3 ]
thenable: [ 'from thenable', 'plain' ]
```

## Next steps

1. Review the Step 7 edge-case test output.
2. Fix a subtle mismatch with native `Promise.all`:
   `Array.from` accepts non-iterable array-like objects and some non-iterables
   (and can return `[]` for values like numbers), whereas native `Promise.all`
   rejects non-iterable inputs.
   Consider `const items = [...iterable];` instead of `Array.from(iterable)`
   so only iterables are accepted.
3. Re-test success, failure, empty, mixed, thenable, and non-iterable inputs.
4. Decide whether any further behavior is needed for the simplified version.
