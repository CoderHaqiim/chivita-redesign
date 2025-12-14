const slider = document.querySelector(".slides")
const slides = [...document.querySelectorAll(".slide")]
const slidesPoints = [...document.querySelectorAll(".slide-point")]
const btnLeft = document.querySelector(".btn-left")
const slider2 = document.querySelector(".slider2")
const btnRight = document.querySelector(".btn-right")
let slideCount = 0

const slideSlider = () => {
    slidesPoints.forEach(item => {
        item.classList.contains("slide-point-selected") && item.classList.remove("slide-point-selected")
    })

    if(slideCount >= slides.length - 1){
        slider.scrollBy({left: -1*(window.innerWidth * slides.length - 1 ), behavior: "auto"})
        slideCount = 0
        slidesPoints[slideCount].classList.add("slide-point-selected")
    }else{
        slider.scrollBy({left: window.innerWidth, behavior: "smooth"})
        slideCount ++
        slidesPoints[slideCount].classList.add("slide-point-selected")
    }
}

btnLeft.onclick = () => {
    innerWidth > 760?
    slider2.scrollBy({left: 600, behavior: "smooth"})
    : slider2.scrollBy({left: 290, behavior: "smooth"})
}

btnRight.onclick = () => {
     innerWidth > 760?
    slider2.scrollBy({left: -600, behavior: "smooth"})
    : slider2.scrollBy({left: -290, behavior: "smooth"})
}

setInterval(slideSlider, 5000)