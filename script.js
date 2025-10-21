const myLibrary = [];
const titleDisplay = document.querySelector('.titleDisplay');
const authorDisplay = document.querySelector('.authorDisplay');
const pagesDisplay = document.querySelector('.pagesDisplay');
const readDisplay = document.querySelector('.readStatus');
const removeDisplay = document.querySelector('.remove')
const form = document.querySelector('form')

class Book {
    constructor(title,author,pages) {
        this.title = title;
        this.author = author;
        this.pages = pages
    }
    id = crypto.randomUUID();
}

function addBookToLibrary(title,author,pages) {
    const newBook = new Book(title,author,pages);
    myLibrary.push(newBook);
    return newBook
}

function delBook(e) {
    const targetID = e.target.id;
    removeDisplay.removeChild(e.target)
    for (let title of titleDisplay.children) {
        if (title.id === targetID) {
            titleDisplay.removeChild(title);
        }
    }

    for (let author of authorDisplay.children) {
        if (author.id === targetID) {
            authorDisplay.removeChild(author);
        }
    }

    for (let pages of pagesDisplay.children) {
        if (pages.id === targetID) {
            pagesDisplay.removeChild(pages);
        }
    }

    for (let readStatus of readDisplay.children) {
        if (readStatus.id === targetID) {
            readDisplay.removeChild(readStatus);
        }
    }

    for (let book of myLibrary) {
        if (book.id === target.id) {
            myLibrary.splice(myLibrary.indexOf(book),1)
        }
    }
}

function changeStatus(e) {
    if (e.target.textContent === 'not read') {
        e.target.textContent = 'read';
        e.target.style.backgroundColor = '#97CD97'
    } else {
        e.target.textContent = 'not read';
        e.target.style.backgroundColor = '#BB6C43'
    }
}

function displayBooks(book) {
    const newTitle = document.createElement('p');
    const newAuthor = document.createElement('p');
    const newPages = document.createElement('p');
    const readStatus = document.createElement('button');
    const removeBtn = document.createElement('img')

    newTitle.textContent = book.title;
    newAuthor.textContent = book.author;
    newPages.textContent = book.pages;
    readStatus.textContent = 'not read';
    removeBtn.src = './images/icons8-trash-36.png'

    newTitle.id = book.id;
    newAuthor.id = book.id;
    newPages.id = book.id;
    readStatus.id = book.id;
    removeBtn.id = book.id;

    titleDisplay.appendChild(newTitle);
    authorDisplay.appendChild(newAuthor);
    pagesDisplay.appendChild(newPages);
    readDisplay.appendChild(readStatus);
    removeDisplay.appendChild(removeBtn);

    removeDisplay.removeEventListener('click', delBook);
    removeDisplay.addEventListener('click', delBook);

    readStatus.removeEventListener('click', changeStatus);
    readStatus.addEventListener('click', changeStatus);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    displayBooks(addBookToLibrary(form.title.value, form.author.value, form.pages.value));
    form.reset();
})