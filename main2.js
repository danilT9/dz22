// 2
const box = document.getElementById("box");

const moveBox = (e) => {
    let mouseX = e.clientX - 15
    let mouseY = e.clientY - 15
    box.style.left = mouseX + "px"
    box.style.top = mouseY + "px"
}
document.addEventListener("mousemove", _.debounce(moveBox, 20));