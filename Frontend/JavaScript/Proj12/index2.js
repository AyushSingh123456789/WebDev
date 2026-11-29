import { propertyForSaleArr } from "./properties/propertyForSaleArr.js"

const containers = document.querySelectorAll('.resultant-container')

const cardStyles = [
    'border: 2px solid blue',
    'display: flex',
    'flex-direction: column',
    'justify-content: center',
    'align-items: center',
    'text-align: center',
    'gap: 5px'
].join('; ')

const cards = propertyForSaleArr.map(property => `
    <section class="card">
        <img src="./images/${property.image}" alt="${property.propertyLocation}">
        <div class="card-right">
            <h2>${property.propertyLocation}</h2>
            <h3>$${property.priceGBP}</h3>
            <p>${property.comment}</p>
            <h3>${property.roomsM2.reduce((total, room) => total + room, 0)}m2</h3>
        </div>
    </section>
`)

containers.forEach((container, i) => {
    container.innerHTML = cards[i]
    container.style.cssText = cardStyles

    if (i === 0) container.style.marginTop = '5px'
    if (i === containers.length - 1) container.style.marginBottom = '5px'
})
