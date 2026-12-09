function getImagePromise(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const img = new Image()
            img.addEventListener('load', () => resolve(img))
            img.addEventListener('error', () => reject(new Error('Failed')))
            img.src = url
            img.alt = 'scenic image'
        }, 500)
    })
}

const images = [
    'https://imgs.search.brave.com/gs4J4VjTTcpW23WTB_YO35k3PZcAcDcKzV74jTPItWU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE3/NjAzMDEyNjk0NDct/ZmJjODJiNWE4ZDE0/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU5Id3hNakEzZkRB/PQ',

    'https://imgs.search.brave.com/sis-FxjErgA_gqlUtmA4-Ct8qFvYRpXH2thXZiS9hqE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEyLzU0LzczLzQy/LzM2MF9GXzEyNTQ3/MzQyMTBfSndCSHE1/ZnFvMFdSSVh5Nmk4/WjdZekZmbzI1bUwz/bWEuanBn',

    'https://imgs.search.brave.com/VUDdA52YcfVXFW-iyevyRMG5KaYlLkq_mhzXt8lGEbc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAxLzkzLzE1LzE3/LzM2MF9GXzE5MzE1/MTcxMl9JajZLQnVL/Z1hzNUlMbWNSN21p/cTJSdHhSSEE4c1Va/MS5qcGc'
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
        imgContainer.textContent = ""
        uploadContainer.textContent = ""

        images.forEach((src) => {
            const img2 = document.createElement('img')
            img2.src = src
            imgContainer.appendChild(img2)
        })
    } catch (err) {
        console.log(err)
    }
}

document.getElementById('submit-imgs').addEventListener('click', () => preloadImages(images))