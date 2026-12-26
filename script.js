// JavaScript DOM 1

const button_1 = document.querySelector('.button_1');
const button_2 = document.querySelector('.button_2');
const button_3 = document.querySelector('.button_3');

const paragraphs = document.querySelectorAll('.text');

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

const user_title = document.querySelector('#title');
const user_paragraph = document.querySelector('#paragraph');
const form_button = document.querySelector('form button');
const article_section = document.querySelector('.article_section');

form_button.addEventListener('click', () => {

    const title_value = user_title.value.trim();
    const paragraph_value = user_paragraph.value.trim();

    if (title_value === '' || paragraph_value === '') {
        alert('Title and paragraph are required.');
    } else {
        const article = document.createElement('article');
        article.innerHTML = `<h2>${title_value}</h2>
        <p>${paragraph_value}</p>`;
        article_section.appendChild(article);

        user_title.value = '';
        user_paragraph.value = '';
    }
})