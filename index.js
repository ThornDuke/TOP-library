const mockedBooks = [
  {
    id: 'b646a361-296c-4929-a36c-6d358250ad7e',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    pageQty: 352,
    label: 'software-engineering',
    price: 44.99,
    read: true,
  },
  {
    id: 'f0b5fbd7-1c7e-4a92-9668-9d083da6980c',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    pageQty: 464,
    label: 'best-practices',
    price: 39.5,
    read: false,
  },
  {
    id: 'b5071668-9316-4dfc-b1ec-e0521a6baf56',
    title: 'Atomic Habits',
    author: 'James Clear',
    pageQty: 320,
    label: 'productivity',
    price: 21.9,
    read: false,
  },
  {
    id: 'c558b064-8d3a-4222-b6f3-9a57edd3b179',
    title: 'Dune',
    author: 'Frank Herbert',
    pageQty: 688,
    label: 'sci-fi',
    price: 16.49,
    read: true,
  },
  {
    id: '0e61cbd9-43a2-4667-886f-d1d1e0fb89f1',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    pageQty: 496,
    label: 'sci-fi',
    price: 19.99,
    read: false,
  },
  {
    id: '50c75f05-d7f7-4485-b6e7-d4bfa0984fd4',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    pageQty: 616,
    label: 'architecture',
    price: 52,
    read: true,
  },
  {
    id: 'f39ece0d-350a-4b21-ba3f-d649c20c1f25',
    title: 'The Creative Act: A Way of Being',
    author: 'Rick Rubin',
    pageQty: 432,
    label: 'design',
    price: 27.8,
    read: true,
  },
  {
    id: '10f2274e-1e05-4851-ba47-bfda47b6cf92',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    pageQty: 499,
    label: 'psychology',
    price: 18.75,
    read: false,
  },
  {
    id: '99e2c7cd-c57c-4ce5-b36f-666a10880144',
    title: 'Deep Work',
    author: 'Cal Newport',
    pageQty: 296,
    label: 'productivity',
    price: 17.25,
    read: false,
  },
  {
    id: '35baae5d-766e-45ca-ad89-a07efcffaf9f',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    pageQty: 272,
    label: 'fantasy',
    price: 14.99,
    read: true,
  },
];

function Book(title, author, pageQty, label, price) {
  if (!new.target) {
    throw Error(
      "The 'Book' constructor has to be called with the 'new' keyword.",
    );
  }

  let id = crypto.randomUUID();

  this.id = id;
  this.title = title;
  this.author = author;
  this.pageQty = pageQty;
  this.label = label;
  this.price = price;
  this.read = false;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

const library = mockedBooks.map(
  (book) =>
    new Book(book.title, book.author, book.pageQty, book.label, book.price),
);

function addBookToLibrary(title, author, pageQty, label, price) {
  let book = new Book(title, author, pageQty, label, price);
  library.unshift(book); // add at first place
}

function card(id, title, author, pageQty, label, price, read) {
  function createBookLine(classlist, key, value) {
    let explicitValue = value;
    if (key === 'Read') {
      explicitValue = value ? 'Already read' : 'Not yet read';
    }

    let bookLine = document.createElement('div');
    bookLine.classList.add(...classlist);

    let keyLine = document.createElement('p');
    keyLine.classList.add('book-key');
    keyLine.innerText = `${key}:`;
    bookLine.appendChild(keyLine);

    let valueLine = document.createElement('p');
    valueLine.classList.add('book-value');
    valueLine.innerText = explicitValue;
    bookLine.appendChild(valueLine);

    return bookLine;
  }

  let bookCard = document.createElement('div');
  bookCard.classList.add('book-card');
  bookCard.setAttribute('data-book-id', id);
  bookCard.appendChild(
    createBookLine(['book-line', 'line-title'], 'Title', title),
  );
  bookCard.appendChild(
    createBookLine(['book-line', 'line-author'], 'Author', author),
  );
  bookCard.appendChild(
    createBookLine(['book-line', 'line-label'], 'Label', label),
  );
  bookCard.appendChild(
    createBookLine(['book-line', 'line-pageQty'], 'Pages', pageQty),
  );
  bookCard.appendChild(
    createBookLine(['book-line', 'line-price'], 'Price', price),
  );
  bookCard.appendChild(
    createBookLine(['book-line', 'line-read'], 'Read', read),
  );

  let toggleBtn = document.createElement('button');
  toggleBtn.classList.add('toggle-read-book-btn');
  toggleBtn.innerText = 'Toggle Read';

  let deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-book-btn');
  deleteBtn.innerText = 'Delete';

  let btnContainer = document.createElement('div');
  btnContainer.classList.add('book-buttons');
  btnContainer.appendChild(deleteBtn);
  btnContainer.appendChild(toggleBtn);

  bookCard.appendChild(btnContainer);

  return bookCard;
}

function showBookCards(books) {
  // Creates the cards with the books
  for (let book of books) {
    let bookList = document.querySelector('#book-list');
    let bookCard = card(
      book.id,
      book.title,
      book.author,
      book.pageQty,
      book.label,
      book.price,
      book.read,
    );
    bookList.appendChild(bookCard);
  }
}

showBookCards(library);

function renderBackBookCards() {
  let bookList = document.querySelector('#book-list');
  bookList.replaceChildren();
  showBookCards(library);
}

// add event listeners to the buttons
const bookList = document.querySelector('#book-list');

bookList.addEventListener('click', (e) => {
  const toggleBtn = e.target.closest('.toggle-read-book-btn');
  const deleteBtn = e.target.closest('.delete-book-btn');
  if (toggleBtn) {
    const bookId = toggleBtn.closest('[data-book-id]').dataset.bookId;
    const book = library.find((book) => book.id === bookId);
    if (!book) return;
    book.toggleRead();
    renderBackBookCards();
  } else if (deleteBtn) {
    const bookId = deleteBtn.closest('[data-book-id]').dataset.bookId;
    const bookIndex = library.findIndex((book) => book.id === bookId);
    if (bookIndex <= -1) return;
    library.splice(bookIndex, 1);
    renderBackBookCards();
  }
});

let dialog = document.querySelector('.form-container');
let dialogForm = document.querySelector('#dialog-form');

dialog.addEventListener('toggle', (e) => {
  // reset the form on open
  if (e.newState === 'open') {
    dialogForm.reset();
  }
});

dialogForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let bookTitle = document.querySelector('#title').value;
  let bookAuthor = document.querySelector('#author').value;
  if (bookTitle !== '' && bookAuthor !== '') {
    let bookLabel = document.querySelector('#book-label').value;
    let bookPages = document.querySelector('#pages').value;
    let bookPrice = document.querySelector('#price').value;
    addBookToLibrary(bookTitle, bookAuthor, bookPages, bookLabel, bookPrice);
    renderBackBookCards();
    dialog.close();
  }
});
