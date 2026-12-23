let button_1 = document.querySelector(".button_1");
let button_2 = document.querySelector(".button_2");
let button_3 = document.querySelector(".button_3");

let paragraphs = document.querySelectorAll(".text");

function randomColors() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
};

button_1.addEventListener('click', () => {
    paragraphs.forEach((paragraph) => {
        paragraph.style.color = randomColors();
    })
})

button_2.addEventListener('click', () => {
    paragraphs.forEach((paragraph) => {
        paragraph.style.fontWeight = 'bold';
    })
})

button_3.addEventListener('click', () => {
    paragraphs.forEach((paragraph) => {
        if (paragraph.style.display !== 'none') {
            paragraph.style.display = 'none';
        } else {
            paragraph.style.display = 'block';
        }
    })
})