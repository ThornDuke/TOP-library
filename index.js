const library = [];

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
