function preLoadImg(url) {
    return new Promise((resolve, reject) => {
        const img = new Image() // can also use: const image = document.createElement('img')
        img.src = url
        img.alt = 'a beautiful scenery!'
        img.addEventListener('load', () => resolve(img))
        img.addEventListener('error', () => reject('Image failed to load'))
    })
}

try {
    const results = await preLoadImg('https://scrimba.ams3.cdn.digitaloceanspaces.com/assets/courses/gadvancedjs/scenic1.jpg')
    console.log(results)
    document.getElementById('img-container').appendChild(results)
} catch (error) {
    console.log(error)
}