function getImagePromise(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const img = new Image()
            img.src = url
            img.alt = 'scenic image'
            img.addEventListener('load', () => resolve(img))
            img.addEventListener('error', () => reject(new Error('Failed')))
        }, 500)
    })
}

const images = [
    'https://search.brave.com/images?q=mountain+image&context=W3sic3JjIjoiaHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLTE3NjAzMDEyNjk0NDctZmJjODJiNWE4ZDE0P2ZtPWpwZyZxPTYwJnc9MzAwMCZhdXRvPWZvcm1hdCZmaXQ9Y3JvcCZpeGxpYj1yYi00LjEuMCZpeGlkPU5Id3hNakEzZkRBPSIsInRleHQiOiJNYWplc3RpYyBtb3VudGFpbiBwZWFrIGlsbHVtaW5hdGVkIGJ5IHN1bnJpc2UgbGlnaHQiLCJwYWdlX3VybCI6Imh0dHBzOi8vdW5zcGxhc2guY29tL3MvcGhvdG9zL21vdW50YWluIn1d&sig=be61733fc2a5da9fd590c4bd81515e7bfc961155ee884807856d45acd2918e51&nonce=3f5e9bc9f7842b3b06e7a92de40fb59f&source=imageCluster',

    'https://search.brave.com/images?q=valley+image&context=W3sic3JjIjoiaHR0cHM6Ly90My5mdGNkbi5uZXQvanBnLzEyLzU0LzczLzQyLzM2MF9GXzEyNTQ3MzQyMTBfSndCSHE1ZnFvMFdSSVh5Nmk4WjdZekZmbzI1bUwzbWEuanBnIiwidGV4dCI6IkEgY3J5c3RhbCBjbGVhciByaXZlciBmbG93cyBpbiBhIGx1c2ggZ3JlZW4gdmFsbGV5IHdpdGggbGFyZ2UgbW91bnRhaW5zIiwicGFnZV91cmwiOiJodHRwczovL3N0b2NrLmFkb2JlLmNvbS9zZWFyY2g_az0lMjJtb3VudGFpbityaXZlcit2YWxsZXklMjIifV0%3D&sig=bcb8ce59c2c93d8411c50d882f52820e8f54a1a0add724f33bc7b70ed11e6488&nonce=db3ea0c38d4bd713f8ce72e36eca9b6e&source=imageCluster',

    'https://search.brave.com/images?q=coast+image&context=W3sic3JjIjoiaHR0cHM6Ly90NC5mdGNkbi5uZXQvanBnLzAxLzkzLzE1LzE3LzM2MF9GXzE5MzE1MTcxMl9JajZLQnVLZ1hzNUlMbWNSN21pcTJSdHhSSEE4c1VaMS5qcGciLCJ0ZXh0IjoiQmlnIFN1ciBjb2FzdGxpbmUgcGFub3JhbWEgYXQgc3Vuc2V0LCBDYWxpZm9ybmlhLCBVU0EiLCJwYWdlX3VybCI6Imh0dHBzOi8vc3RvY2suYWRvYmUuY29tL3NlYXJjaD9rPWNvYXN0bGluZSJ9XQ%3D%3D&sig=607bfc1bea55c7ff8864a5df037643e1a54621316e8dac35f7a382fcebc46f74&nonce=3e0154258f697884190959b5ec907acb&source=imageCluster'
]

async function preloadImages(imageUrlsArr) {
    const imgContainer = document.getElementById('img-container')
    const uploadContainer = document.getElementById('upload-container')
    try {
        const promise1 = getImagePromise(imageUrlsArr[0])
        const promise2 = getImagePromise(imageUrlsArr[1])
        const promise3 = getImagePromise(imageUrlsArr[2])
        const promises = [promise1, promise2, promise3]

        const result = await Promise.all(promises)
        console.log('All images loaded successfuly!')
        uploadContainer.textContent = ""
        result.map((x) => {
            imgContainer.innerHTML = `<img src=${x} alt="beautiful scene">`
        })
    } catch (err) {
        console.log(err)
    }
}

document.getElementById('submit-imgs').addEventListener('click', () => preloadImages(images))