import { propertyForSaleArr } from "./properties/propertyForSaleArr.js"
import { placeholderPropertyObj } from "./properties/placeholderPropertyObject.js"

const containers = document.querySelectorAll('.resultant-container')
const alternateChoice = document.getElementById('NONE')

const cardStyles = [
    'border: 2px solid blue',
    'display: flex',
    'flex-direction: column',
    'justify-content: center',
    'align-items: center',
    'text-align: center',
    'gap: 5px'
].join('; ')

const cards = propertyForSaleArr.map(properties => `
    <section class="cards">
        <img src="./images/${properties.image}" alt="Beautiful House">
        <div class="card-right">
            <h2> ${properties.propertyLocation} </h2>
            <h3> ${properties.priceGBP} </h3>
            <p> ${properties.comment} </h3>
            <h3> ${properties.roomsM2.reduce((total, room) => total + room, 0)}m2 </h3>
        </div>
    </section>
`)

containers.forEach((container, i) => {
    container.innerHTML = cards[i]
    container.style.cssText = cardStyles

    if (i === 0) container.style.marginTop = "5px"
    if (i === propertyForSaleArr.length - 1) container.style.marginBottom = "5px"
})

let cards2 = ""

alternateChoice.addEventListener('click', function () {
    cards2 = `
        <section class="cards">
            <img src="./images/${placeholderPropertyObj.image}" alt="HA HA HA">
            <div class="card-right">
                <h2>${placeholderPropertyObj.propertyLocation}</h2>
                <h3>${placeholderPropertyObj.priceGBP}</h3>
                <p> ${placeholderPropertyObj.comment}</p>
                <h3>${placeholderPropertyObj.roomsM2.reduce((total, i) => total + i, 0)}m2 </h3>
            </div>
        </section>
    `

    containers.forEach((container, i) => {
        container.innerHTML = ""
        container.innerHTML = cards2[i]
        container.style.cssText = cardStyles

        if (i === 0) container.style.marginTop = "5px"
        if (i === propertyForSaleArr.length - 1) container.style.marginBottom = "5px"
    })
})