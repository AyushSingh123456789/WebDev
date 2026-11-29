import { placeholderPropertyObj } from "./properties/placeholderPropertyObject.js"
import { propertyForSaleArr } from "./properties/propertyForSaleArr.js"

const container = document.querySelectorAll('.resultant-container')

const img = [
    {
        src: './images/cottage.jpg',
        alt: 'kensington London House Image'
    },

    {
        src: './images/desres.jpg',
        alt: 'Wirral Liverpool House Image'
    },

    {
        src: './images/hut.jpg',
        alt: 'Beach Brighton House Image'
    },

    {
        src: './images/scot.jpg',
        alt: 'HighLands Scotland House Image'
    }
]

const totalSize = [
    {
        size: '62m2'
    },

    {
        size: '116m2'
    },

    {
        size: '5m2'
    },

    {
        size: '8m2'
    }
]


function getPropertyHtml() {
    for (let i = 0; i < propertyForSaleArr.length; i++) {
        container[i].innerHTML = `
            <section class="card">
                <img src = "${img[i].src}">
                <div class="card-right">
                    <h2> ${propertyForSaleArr[i].propertyLocation} </h2>
                    <h3> $${propertyForSaleArr[i].priceGBP} </h3>
                    <p> ${propertyForSaleArr[i].comment} </p>
                    <h3> ${totalSize[i].size} </h3>
                </div>
            </section>
        `
        container[i].style.border = "2px solid blue"
        container[i].style.display = "flex"
        container[i].style.flexDirection = "column"
        container[i].style.justifyContent = "center"
        container[i].style.alignItems = "center"
        container[i].style.textAlign = "center"
        container[i].style.gap = "5px"

        if (i === 0) container[i].style.marginTop = "5px"
        else if (i === propertyForSaleArr.length - 1) container[i].style.marginBottom = "5px"

    }
}

getPropertyHtml()