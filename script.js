// JavaScript DOM 1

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

// JavaScript DOM 2

let user_title = document.querySelector('#title');
let user_paragraph = document.querySelector('#paragraph');
let form_button = document.querySelector('form button');
let article = document.querySelector('article');

form_button.addEventListener('click', () => {

    let title_value = user_title.value.trim();
    let paragraph_value = user_paragraph.value.trim();

    if (title_value === "" || paragraph_value === "") {
        alert("Insert a valid title and text");
    } else {
        let article_title = document.createElement("h2");
        article_title.textContent = title_value;
        article.appendChild(article_title);

        let article_paragraph = document.createElement("p");
        article_paragraph.textContent = paragraph_value;
        article.appendChild(article_paragraph);

        user_title.value = "";
        user_paragraph.value = "";
    }
})