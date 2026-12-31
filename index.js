const library = [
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
}

function addBookToLibrary(title, author, pageQty, label, price) {
  let book = new Book(title, author, pageQty, label, price);
  library.push(book);
}
