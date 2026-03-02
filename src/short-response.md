# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector('#my-button').style.color = 'red';
```

But an error is thrown.

1. What is the error (be specific)?
2. Why does this error occur?
3. What can be done to fix it?

**Your Answer:**

The error is a TypeError: `Cannot read properties of null (reading 'style')`. This happens because `document.querySelector('#my-button')` returns `null`, and then the code tries to access `.style` on that null value.

This error occurs because the browser runs `index.js` as soon as it encounters the `<script>` tag in the `<head>`, before the DOM has finished parsing the `<button id="my-button">` in the `<body>`. Since the button doesn’t exist in the DOM yet, `querySelector` can’t find it.

To fix it, load the script after the DOM is available by adding `defer` to the script tag (e.g. `<script src="index.js" defer></script>`) or by moving the `<script>` tag to the end of the `<body>`. Either way ensures the element exists before you try to style it.

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id='button-container'>
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector('#button-container');
div.addEventListener('click', (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.


**Your Answer:**

When the button is clicked, `event.target` refers to the actual element that triggered the event, which in this case is the `<button>`. In contrast, `event.currentTarget` refers to the element that the event listener is attached to, which is the `<div id="button-container">`.

They are different because of event bubbling. The click originates on the button (`event.target`) and then bubbles up to the div, where the listener is registered (`event.currentTarget`). This distinction matters with event delegation, because the element you listen on is not always the element the user actually clicked.

## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: 'iPhone 17',
  price: 1099.99,
  img: './images/iphone17.png'
}

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?


**Your Answer:**

The issue is that although the elements are created and their properties are set, they are never appended to the `productCard` div. Only the empty `productCard` is appended to `document.body`, so the image, name, and price are not part of the DOM.

To fix this, append `productImage`, `productName`, and `productPrice` to `productCard` (for example, `productCard.append(productImage, productName, productPrice)`) before appending `productCard` to the body. If you don’t attach the child nodes to the parent element, they won’t render.


## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class='description'>Walk the dog</p>
    <p class='is-complete'>✅</p>
  </li>
  <li id="todo-2">
    <p class='description'>Take out the trash</p>
    <p class='is-complete'>❌</p>
  </li>
  <li id="todo-3">
    <p class='description'>Wash the dishes</p>
    <p class='is-complete'>❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector('#todo-list');
todoList.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');

  if (!clickedLi) return;

  clickedLi.querySelector('.is-complete').textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?
2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach.


**Your Answer:**

This approach is called event delegation. The alternative is adding a separate click event listener to every `<li>` individually, which is more repetitive and doesn’t automatically handle new list items added later.

`event.target.closest('li')` walks up the DOM from the element that was actually clicked to find the nearest ancestor `<li>`. It’s essential because the user might click a nested `<p>` inside the `<li>`, and `closest('li')` reliably identifies which todo item should be updated.

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:**

`querySelector()` returns only the first element that matches a CSS selector, while `querySelectorAll()` returns all matches as a `NodeList`. You’d use `querySelectorAll()` when you need to grab multiple elements, like selecting all `.playlist-card` items so you can loop through them and add behavior.

A `NodeList` looks like an array (it’s iterable and has `length`), but it’s not a true array and doesn’t automatically have methods like `map()` or `filter()` unless you convert it (e.g. `Array.from(nodeList)` or `[...nodeList]`). Knowing the difference matters so you don’t call array-only methods on a `NodeList` and trigger runtime errors.
