const promise = new Promise((resolve, reject) => {
    const success = Math.random() > 0.5  // 50% chance of resolve, 50% chance of reject(boolean value).
    if (success) {
        resolve('Operation successful')
    }
    else {
        reject('Operation failed')
    }

})

// promise.then(response => console.log(response))
try {
    const response = await promise
    console.log(response)
} catch (error) {
    console.log(error)
}