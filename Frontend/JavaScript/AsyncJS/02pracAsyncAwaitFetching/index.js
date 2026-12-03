// fetch('https://bored-api.appbrewery.com/random')
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(err => {
//         console.log('Error: ', err)
//     })
//     .finally(() => console.log('The operation completed.'))

// async function getActivity() {
//     const response = await fetch('https://bored-api.appbrewery.com/random')
//     const data = await response.json()
//     console.log(data)
// }


const getActivity = async () => {
    try {
        const response = await fetch(
            'https://bored-api.appbrewery.com/random'
        )
        if (!response.ok) {
            throw new Error('There was a problem with the API') // this thrown Error gets caught by the catch block.
        }

        const data = await response.json()
        console.log(data)
    }

    catch (error) {
        console.log("Error: ", error)
    }

    finally {
        console.log("Task completed!")
    }
}

getActivity()