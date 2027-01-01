Questa pagina html

```html
<!doctype html>
<html lang="it">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TOP Library</title>
    <link rel="stylesheet" href="style.css" />
    <script src="./index.js" defer></script>
  </head>
  <body>
    <h1>My Library</h1>
    <div class="app-container">
      <div class="control-panel">
        <p>Add a new book</p>
        <button
          id="new-book-btn"
          command="show-modal"
          commandfor="form-modal-dialog"
        >
          Create!
        </button>
      </div>
      <dialog class="form-container" id="form-modal-dialog">
        <form action="#">
          <div id="title-input">
            <label for="title">Title</label>
            <input type="text" name="title" id="title" required />
          </div>
          <div id="author-input">
            <label for="author">Author</label>
            <input type="text" name="author" id="author" required />
          </div>
          <div id="label-input">
            <label for="book-label">Label</label>
            <input type="text" name="label" id="book-label" />
          </div>
          <div id="pages-input">
            <label for="pages">Pages</label>
            <input type="number" name="pages" id="pages" />
          </div>
          <div id="price-input">
            <label for="price">Price</label>
            <input type="tel" name="price" id="price" />
          </div>
          <div id="buttons-input">
            <button type="submit">Ok</button>
            <button type="reset">Reset</button>
            <button
              type="button"
              commandfor="form-modal-dialog"
              command="close"
            >
              Cancel
            </button>
          </div>
        </form>
      </dialog>
      <div class="book-list">
        <div class="book-card">
          <div class="line-title">
            <p class="book-key">Title:</p>
            <p class="book-value">The Pragmatic Programmer</p>
          </div>
          <div class="line-author">
            <p class="book-key">Author:</p>
            <p class="book-value">Andrew Hunt & David Thomas</p>
          </div>
          <div class="line-label">
            <p class="book-key">Label:</p>
            <p class="book-value">software-engineering</p>
          </div>
          <div class="line-pageQty">
            <p class="book-key">Pages:</p>
            <p class="book-value">152</p>
          </div>
          <div class="line-price">
            <p class="book-key">Price:</p>
            <p class="book-value">29.5</p>
          </div>
          <div class="line-read">
            <p class="book-key">Read:</p>
            <p class="book-value">Has been read</p>
          </div>
          <div class="book-buttons" bookId="the id of the book">
            <button class="toggle-read-book-btn">Toggle Read</button>
            <button class="delete-book-btn">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
```

è stilizzata da questo file css

```css
/* Styles for TOP Library */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: whitesmoke;
  font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
  min-height: 100vh;
}

h1 {
  margin: 20px;
}

.app-container {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 20px;
}

.control-panel {
  display: flex;
  align-items: center;
  gap: 20px;
  width: 40%;
  padding: 40px;
  background-color: antiquewhite;
  border: 1px outset darkgray;
  border-radius: 15px;
}

#new-book-btn {
  padding: 5px 15px;
}

.form-container {
  position: absolute;
  top: 33%;
  left: 50%;
  transform: translate(-50%, -50%);
}

form {
  display: grid;
  grid-template-columns: repeat(2, min-content);
  grid-template-rows: repeat(3, min-content);
  background-color: beige;
}

.form-container div {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 5px;
  margin: 20px;
}

.form-container label {
  user-select: none;
}

.form-container input {
  border: 1px inset rgb(255, 209, 109);
  padding: 3px 5px;
}

#title-input {
  grid-column: 1 / 2;
  grid-row: 1 / 2;
}

#author-input {
  grid-column: 2 / 3;
  grid-row: 1 / 2;
}

#label-input {
  grid-column: 1 / 2;
  grid-row: 2 / 3;
}

#pages-input {
  grid-column: 2 / 3;
  grid-row: 2 / 3;
}

#price-input {
  grid-column: 1 / 2;
  grid-row: 3 / 4;
}

#buttons-input {
  grid-column: 2 / 3;
  grid-row: 3 / 4;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: flex-end;
  gap: 15px;
}

#buttons-input button {
  padding: 5px 0;
  width: 80px;
}

.book-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 66%;
}

.book-card {
  display: grid;
  grid-template-columns: 1fr 1fr 150px;
  grid-template-rows: repeat(3, 1fr);
  row-gap: 5px;
  border: 2px outset #ffb121;
  background-color: #f4ffc2;
  border-radius: 20px;
  padding: 15px 5px;
}

.book-card div {
  border: 2px solid red;
}

.line-title {
  grid-column: 1 / 2;
  grid-row: 1 / 2;
}

.line-author {
  grid-column: 2 / 3;
  grid-row: 1 / 2;
}

.line-label {
  grid-column: 1 / 2;
  grid-row: 2 / 3;
}

.line-pageQty {
  grid-column: 2 / 3;
  grid-row: 2 / 3;
}

.line-price {
  grid-column: 1 / 2;
  grid-row: 3 / 4;
}

.line-read {
  grid-column: 2 / 3;
  grid-row: 3 / 4;
}

.book-buttons {
  grid-column: 3 / 4;
  grid-row: 1 / 4;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  padding: 20px;
}

.book-card div {
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
}

.book-key {
  width: 33%;
}

.book-value {
  flex-grow: 1;
  font-weight: bold;
}
```

Il problema è che nonostante la div `.book-buttons` abbia `flex-direction: column', i bottoni all'interno compaiono uno a fianco all'altro sulla stessa riga.

Quale può essere il problema?
