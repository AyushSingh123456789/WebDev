function getData(id, delay, shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject("No");
      } else {
        resolve("yes");
      }
    }, 1000);
  });
}

async function loadData() {
  try {
    const promise1 = getData(0, 2000, 0);
    const promise2 = getData(1, 2500, 0);
    const promise3 = getData(2, 3000, 0);
    const promises = [promise1, promise2, promise3];
    const result = await Promise.all(promises);
    console.log(result);
  } catch (err) {
    console.log(err);
  }
}
loadData();
