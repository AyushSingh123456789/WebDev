async function getData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({                        // converts javascript object into json string
                title: 'Holiday',
                body: 'WOW',
                userId: 101,
            })
        })

        if (!response.ok) {
            throw new Error(`Something wrong with the API, Status: ${response.status}`)
        }
        const data = await response.json() //converts json string into javascript object
        console.log(data)
    }

    catch (error) {
        console.log("Error: ", error)
    }
    finally {
        console.log("The Operation Completes!")
    }
}

getData()