// 1
const slider = document.querySelector(".slider");
const sliderInput = slider.querySelector(".slider__input");
const sliderImage = slider.querySelector(".slider__image");

sliderInput.value = sliderInput.getAttribute("value");
const sliderDelay = (e) => {
    let iValue = e.target.value;
    console.log(iValue*2)
    sliderImage.style.maxWidth = iValue*2 + "%";
};

sliderInput.addEventListener("input", _.debounce(sliderDelay, 100));