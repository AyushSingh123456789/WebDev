function getData(id, delay, shouldFail) {
  return new Promise((resolve, reject) => {
    if (!shouldFail) {
      resolve("Operation successful");
    } else {
      reject("Operation failed");
    }
  });
}

try {
  const response1 = await getData(0, 100, true);
  const response2 = await getData(1, 0, false);
  const response3 = await getData(2, 1000, false);
  const responses = [response1, response2, response3];
  const result = await Promise.all(responses);
  console.log(result);
} catch (err) {
  console.log(err.message);
}
