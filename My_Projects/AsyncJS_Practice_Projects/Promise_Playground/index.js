import { promiseAll } from "./promiseAll.js";

console.log("before");
function getData(id, delay, shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("inside");
      if (shouldFail) {
        reject(new Error(`No for id: ${id}`));
      } else {
        resolve(`Yes for id: ${id}`);
      }
    }, delay);
  });
}

// (Concurrent Promise Composition/ Parallel Asynchronous Execution)

// Concurrent Promise Composition with async/await:

async function loadData() {
  try {
    const result = await Promise.allSettled([
      getData(0, 2000, true),
      getData(1, 2500, false),
      getData(2, 3000, false),
    ]);
    // const result = await Promise.allSettled(promises);
    // const result = await Promise.any(promises);
    // const result = await Promise.race(promises);
    console.log(result);
  } catch (err) {
    console.log(err.message);
  } finally {
    console.log("after");
  }
}
// await loadData();

// Concurrent Promise Composition with .then:

// const promises = [
//   getData(0, 2000, false),
//   getData(1, 2500, false),
//   getData(2, 3000, false),
// ];
//
// Promise.all(promises)
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err.message);
//   })
//   .finally(() => {
//     console.log("after");
//   });

// (Sequential Promise Chaining/ Serial Asynchronous Execution/ Sequential Async Composition)

// Sequential Promise Chaining with .then:

// getData(0, 2000, false)
//   .then((result) => {
//     console.log(result);
//     // getData(1, 2500, false);
//     return getData(1, 2500, false);
//   })
//   .then((result) => {
//     // throw new Error("wow")
//     console.log(result);
//     return getData(2, 3000, false);
//   })
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally(() => {
//     console.log("after");
//   });

// Sequential Promise Chaining with async/await method:

// async function run() {
//   try {
//     const first = await getData(0, 2000, false);
//     console.log(first);
//     const second = await getData(1, 2500, false);
//     console.log(second);
//     const third = await getData(2, 3000, false);
//     console.log(third);
//     // const result = await Promise.all([first, second, third]) // only necessary when await not used above, that'll also result in pending promises logged in.
//   } catch (err) {
//     console.log(err);
//   } finally {
//     console.log("after");
//   }
// }
// run();

// End note: With delay 0:
//Delay 0 gives the same order as longer delays. Each timer callback logs 'inside' and resolves its promise. The .then handler then runs as a microtask, logs the result and starts the next call.

async function testPromiseAll() {
  try {
    const result = await promiseAll([
      getData(0, 2000, false),
      getData(1, 2500, true),
      getData(2, 3000, false),
    ]);
    console.log("resolved: ", result);
  } catch (err) {
    console.log("rejected: ", err.message);
  } finally {
    console.log("test done");
  }
}
await testPromiseAll();
