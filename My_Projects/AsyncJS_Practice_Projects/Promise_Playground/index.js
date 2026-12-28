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

// async function loadData() {
//   try {
//     const promise1 = getData(0, 2000, true);
//     const promise2 = getData(1, 2500, false);
//     const promise3 = getData(2, 3000, false);
//     const promises = [promise1, promise2, promise3];
//     const result = await Promise.all(promises);
//     // const result = await Promise.allSettled(promises);
//     // const result = await Promise.any(promises);
//     // const result = await Promise.race(promises);
//     console.log(result);
//   } catch (err) {
//     console.log(err.message);
//   }
// }
// console.log("after");
// loadData();

// Concurrent Promise Composition/ Parallel Asynchronous Execution:

// const promises = [
//   getData(0, 2000, true),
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

// Sequential Promise Chaining/ Serial Asynchronous Execution/ Sequential Async Composition:

getData(0, 2000, false)
  .then((result) => {
    console.log(result);
    return getData(1, 2500, false);
  })
  .then((result) => {
    console.log(result);
    return getData(2, 3000, false);
  })
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("after");
  });
