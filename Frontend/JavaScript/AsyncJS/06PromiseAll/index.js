function createPromise() {
    return new Promise((resolve, reject) => {
        const success = Math.random() > 0.5
        if (success) {
            resolve("Operation Successful!")
        }
        else {
            reject("Operation failed.")
        }
    })
}

try {
    const promise1 = createPromise()
    const promise2 = createPromise()
    const promise3 = createPromise()
    const promises = [promise1, promise2, promise3]
    const result = await Promise.all(promises) // the output of Promise.all is always an array of resolved promises.
    console.log(result)
} catch (err) {
    console.log(err)
}