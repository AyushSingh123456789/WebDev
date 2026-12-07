// function uploadFile(callback){
//     console.log('Step 1: Uploading file...')
//     setTimeout(() => {
//         callback() // call the next step after 1 second
//     }, 1000)
// }

// function processFile(callback){
//     console.log('Step 2: Processing file...')
//     setTimeout(() => {
//         callback() // call the next step after 1 second
//     }, 1000)
// }

// function notifyUser(callback){
//     console.log('Step 3: Notifying user...')
//     setTimeout(() => {
//         callback() // call the next step after 1 second
//     }, 1000)
// }


// uploadFile(() => 
//     processFile(() =>
//         notifyUser(
//             () => console.log('All steps completed!')
//         )
//     )
// )


//       SOLUTION:

function uploadFile() {
    return new Promise((resolve, reject) => {
        console.log('Step 1: Uploading file...')
        setTimeout(() => {
            resolve() // call the next step after 1 second
        }, 1000)
    })
}

function processFile() {
    return new Promise((resolve, reject) => {
        console.log('Step 2: Processing file...')
        setTimeout(() => {
            resolve() // call the next step after 1 second
        }, 1000)
    })
}

function notifyUser() {
    return new Promise((resolve, reject) => {
        console.log('Step 3: Notifying user...')
        setTimeout(() => {
            resolve() // call the next step after 1 second
        }, 1000)
    })
}

try {
    await uploadFile()
    await processFile()
    await notifyUser()
    console.log('All steps completed!')
} catch (error) {
    console.log(error)
}