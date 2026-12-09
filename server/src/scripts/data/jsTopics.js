export const jsLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-1',
  moduleSlug: 'js',
  title: 'JavaScript',
  icon: '⌨️',
  resources: [
    {
      title: 'Roadmap',
      url: 'https://roadmap.sh/javascript',
      description: 'Interactive JavaScript learning roadmap.',
    },
    {
      title: '30 Days of JavaScript',
      url: 'https://github.com/Asabeneh/30-Days-Of-JavaScript/blob/master/readMe.md',
      description: 'Step-by-step hands-on 30-day guide.',
    },
    {
      title: 'Learn X in Y Minutes Where X = JavaScript',
      url: 'https://learnxinyminutes.com/docs/javascript/',
      description: 'Quick syntax and core language tour.',
    },
    {
      title: 'MDN JavaScript Guide',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
      description: 'Official reference and conceptual guides.',
    },
  ],
  videos: [
    {
      title: 'JavaScript Tutorial for Beginners',
      url: 'https://www.youtube.com/watch?v=upDLs1sn7g4',
      videoId: 'upDLs1sn7g4',
    },
    {
      title: 'JavaScript in 100 Seconds',
      url: 'https://www.youtube.com/watch?v=DHjqpvDnNGE',
      videoId: 'DHjqpvDnNGE',
    },
  ],
  topics: [
    {
      order: 1,
      question: 'What advantages does JavaScript have over other languages?',
      videoUrl: 'https://www.youtube.com/watch?v=upDLs1sn7g4',
      answer: `JavaScript (JS) has several advantages over other programming languages, especially when it comes to web development:

- **Versatility:** JavaScript can be used for both front-end and back-end development. This means you can build entire web applications using just one language.
- **Browser Compatibility:** JS is supported by all major web browsers like Chrome, Firefox, and Safari.
- **Interactivity:** JS allows you to create interactive elements on web pages, like hover effects or pop-up notifications.
- **Asynchronous Programming:** Lets you perform tasks (like fetching data from a server) without freezing the entire webpage.
- **Large Community and Libraries:** Massive ecosystem with libraries and frameworks like React and Angular.
- **Open Source:** Many JavaScript tools and libraries are free and actively improved by contributors.
- **Cross-Platform:** With Node.js, you can build apps for servers, desktops, and mobile devices.
- **Fast Prototyping:** Simple syntax allows quick iteration and real-time testing in the browser.
- **Scalability:** Suitable for both small scripts and large-scale production applications.
- **Community Support:** Abundant forums, tutorials, and documentation.`,
    },
    {
      order: 2,
      question: 'List and explain datatypes.',
      answer: `- **Number:** Represents both integers and floating-point numbers.
\`\`\`js
let age = 25; // Integer
let price = 19.99; // Floating-point number
\`\`\`
- **String:** Used to represent text.
\`\`\`js
let name = "John Doe";
\`\`\`
- **Boolean:** Has only two values — \`true\` or \`false\`, often used for conditions.
\`\`\`js
let isStudent = true;
let isWorking = false;
\`\`\`
- **Array:** Stores a collection of values of any data type.
\`\`\`js
let fruits = ["apple", "banana", "orange"];
\`\`\`
- **Object:** Stores data in key-value pairs.
\`\`\`js
let person = { name: "Alice", age: 30, isEmployed: true };
\`\`\`
- **Undefined:** A variable declared without an assigned value has \`undefined\`.
\`\`\`js
let address;
\`\`\`
- **Null:** Deliberate absence of any object value.
\`\`\`js
let emptyValue = null;
\`\`\`
- **Function:** Blocks of reusable code.
\`\`\`js
function greet(name) {
  return "Hello, " + name + "!";
}
\`\`\`
- **Symbol:** Unique and immutable values, often used as object property keys.
\`\`\`js
const uniqueKey = Symbol("unique");
\`\`\`
- **BigInt:** Used for very large integers beyond regular \`Number\` limits.
\`\`\`js
const bigNumber = 1234567890123456789012345678901234567890n;
\`\`\``,
    },
    {
      order: 3,
      question: 'Differentiate `var` vs `let` vs `const`.',
      answer: `- **\`var\`:** Older way of declaring variables. Function-scoped (or global if outside a function). Can be redeclared and reassigned.
\`\`\`js
function example() {
  var x = 10;
  if (true) {
    var x = 20; // Reassigns the outer 'x'
  }
  console.log(x); // Outputs 20
}
\`\`\`
- **\`let\`:** Introduced in ES6 and provides block-scoping (inside \`{}\`). Can be reassigned, but cannot be redeclared in the same scope.
\`\`\`js
function example() {
  let x = 10;
  if (true) {
    let x = 20; // New 'x' in block scope
  }
  console.log(x); // Outputs 10
}
\`\`\`
- **\`const\`:** Introduced in ES6 and provides block-scoping. Cannot be reassigned after initialization.
\`\`\`js
function example() {
  const x = 10;
  if (true) {
    const x = 20; // New 'x' in block scope
  }
  console.log(x); // Outputs 10
}
\`\`\`
**Summary:** Use \`const\` by default when the binding shouldn't change, \`let\` when reassignment is needed, and avoid \`var\` in modern JavaScript.`,
    },
    {
      order: 4,
      question: 'What is meant by dynamically typed?',
      answer: `Dynamically typed means that the data type of a variable is determined at **runtime**, not at the time of declaration. You don't have to explicitly specify a type when creating a variable.

\`\`\`js
var x = 5; // x holds a number
x = "Hello"; // Now x holds a string
\`\`\`

In statically typed languages like Java or C++, once a variable is declared as an integer, it can only hold integers. Dynamic typing offers flexibility, though it requires care to avoid unexpected type bugs.`,
    },
    {
      order: 5,
      question: 'What is type coercion?',
      answer: `Type coercion is when JavaScript automatically converts one data type into another during an operation involving mixed types.

\`\`\`js
var x = 5; // number
var y = "10"; // string
var result = x + y; // x is converted to "5" and concatenated
console.log(result); // "510"
\`\`\`

Type coercion can make code concise, but implicit conversions can produce surprising results if you aren't careful.`,
    },
    {
      order: 6,
      question: 'Differentiate `==` and `===` operators.',
      answer: `- **\`==\` (Equality Operator):** Compares values after performing type coercion. Example: \`5 == "5"\` is \`true\`.
- **\`===\` (Strict Equality Operator):** Compares both **value and data type** without type coercion. Example: \`5 === "5"\` is \`false\`.

**Analogy:** \`==\` is like saying an apple and an orange are equal because both are fruit; \`===\` requires both to be the exact same type of fruit.

In most cases, prefer \`===\` to avoid unexpected type coercion bugs.`,
    },
    {
      order: 7,
      question: "What is `'use strict'`?",
      answer: `'use strict'\` is a directive that enforces stricter parsing and error handling in JavaScript, helping catch common mistakes early.

- **Prevents accidental globals:**
\`\`\`js
'use strict';
x = 10; // ReferenceError: x is not defined
\`\`\`
- **Disallows octal literals:** \`0123\` throws a SyntaxError in strict mode.
- **Disallows deleting variables/non-configurable properties:** \`delete person.name\` or deleting plain identifiers throws an error.
- **Protects immutable globals:** Assigning to \`undefined\`, \`NaN\`, or \`Infinity\` throws a TypeError.`,
    },
    {
      order: 8,
      question: '`undefined` vs `not defined`.',
      answer: `- **\`undefined\`:** A declared variable that has not yet been assigned a value.
\`\`\`js
let x;
console.log(x); // undefined
\`\`\`
- **\`not defined\`:** Trying to access a variable that has never been declared anywhere in scope throws a \`ReferenceError\`.
\`\`\`js
console.log(z); // ReferenceError: z is not defined
\`\`\``,
    },
    {
      order: 9,
      question: 'Explain spread and rest operators.',
      answer: `- **Spread Operator (\`...\`):** Expands an iterable (like an array or object) into individual elements.
\`\`\`js
const originalArray = [1, 2, 3];
const copiedArray = [...originalArray];
const mergedArray = [...originalArray, 4, 5];
\`\`\`
- **Rest Operator (\`...\`):** Collects multiple function arguments into a single array.
\`\`\`js
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3)); // 6
\`\`\``,
    },
    {
      order: 10,
      question: 'Explain shallow copy and deep copy.',
      answer: `- **Shallow Copy:** Copies top-level properties, but nested objects/arrays still share the same memory references as the original.
\`\`\`js
const original = { numbers: [1, 2, 3] };
const shallowCopy = { ...original };
shallowCopy.numbers.push(4);
console.log(original.numbers); // [1, 2, 3, 4]
\`\`\`
- **Deep Copy:** Creates a completely independent copy including all nested objects and arrays.
\`\`\`js
const original = { numbers: [1, 2, 3] };
const deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.numbers.push(4);
console.log(original.numbers); // [1, 2, 3]
\`\`\``,
    },
    {
      order: 11,
      question: 'What is JSON? What are JSON methods?',
      answer: `**JSON (JavaScript Object Notation)** is a lightweight, language-independent data interchange format using double-quoted key-value pairs.

\`\`\`json
{
  "name": "John Doe",
  "age": 30,
  "isStudent": false,
  "hobbies": ["reading", "coding"]
}
\`\`\`

- **\`JSON.stringify()\`:** Converts a JavaScript value/object into a JSON string.
\`\`\`js
const jsonString = JSON.stringify({ name: "John Doe", age: 30 });
\`\`\`
- **\`JSON.parse()\`:** Parses a JSON string back into a JavaScript object.
\`\`\`js
const person = JSON.parse('{"name":"John Doe","age":30}');
\`\`\``,
    },
    {
      order: 12,
      question: 'List and explain the various Math functions.',
      answer: `- \`Math.round(4.7)\` → \`5\` (rounds to nearest integer)
- \`Math.ceil(4.2)\` → \`5\` (always rounds up)
- \`Math.floor(4.9)\` → \`4\` (always rounds down)
- \`Math.abs(-7)\` → \`7\` (absolute value)
- \`Math.random()\` → random decimal between \`0\` (inclusive) and \`1\` (exclusive)
- \`Math.min(3, 7, 1, 9)\` → \`1\` (smallest value)
- \`Math.max(3, 7, 1, 9)\` → \`9\` (largest value)
- \`Math.pow(2, 3)\` → \`8\` (exponentiation)
- \`Math.sqrt(16)\` → \`4\` (square root)
- \`Math.PI\` → \`3.141592653589793\` (constant π)`,
    },
    {
      order: 13,
      question: 'Differentiate `indexOf`, `typeof`, and `instanceof`.',
      answer: `- **\`indexOf\`:** Finds the first index of an element in an array or substring in a string, returning \`-1\` if not found.
\`\`\`js
['apple', 'banana', 'cherry'].indexOf('banana'); // 1
'This is a simple sentence.'.indexOf('simple'); // 10
\`\`\`
- **\`typeof\`:** Operator returning a string indicating a value's primitive/object type (\`"number"\`, \`"string"\`, \`"boolean"\`, \`"object"\`, etc.). Note \`typeof []\` returns \`"object"\` — use \`Array.isArray()\` for arrays.
- **\`instanceof\`:** Checks whether an object is an instance of a specific constructor or class.
\`\`\`js
const myCar = new Car('Toyota', 'Camry');
console.log(myCar instanceof Car); // true
\`\`\``,
    },
    {
      order: 14,
      question: 'What are the array in-built methods in JS?',
      answer: `- \`push()\`: Adds element(s) to the end of an array.
- \`pop()\`: Removes and returns the last element.
- \`unshift()\`: Adds element(s) to the beginning.
- \`shift()\`: Removes and returns the first element.
- \`concat()\`: Merges arrays into a new array.
- \`slice(start, end)\`: Returns a shallow slice without mutating the original array.
- \`indexOf()\`: Returns the first matching index, or \`-1\`.
- \`forEach()\`: Runs a callback once per element.
- \`map()\`: Returns a new array of transformed elements.
- \`filter()\`: Returns a new array of elements passing a condition.`,
    },
    {
      order: 15,
      question: 'What are Object in-built methods?',
      answer: `- **\`Object.keys(obj)\`:** Returns an array of the object's own enumerable property names.
- **\`Object.values(obj)\`:** Returns an array of the object's own enumerable property values.
- **\`Object.entries(obj)\`:** Returns an array of \`[key, value]\` pairs.

\`\`\`js
const person = { firstName: "John", lastName: "Doe", age: 30 };
Object.keys(person); // ["firstName", "lastName", "age"]
Object.values(person); // ["John", "Doe", 30]
Object.entries(person); // [["firstName", "John"], ["lastName", "Doe"], ["age", 30]]
\`\`\`

💡 Tip: You can check if an object is empty using \`Object.keys(obj).length === 0\`.`,
    },
    {
      order: 16,
      question: 'What are object methods?',
      answer: `Object methods are functions stored as properties on an object that operate on the object's data.

\`\`\`js
const person = {
  firstName: "John",
  lastName: "Doe",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

console.log(person.fullName()); // "John Doe"
\`\`\``,
    },
    {
      order: 17,
      question: 'What is object shorthand?',
      answer: `Object shorthand lets you omit repeating the property value when a variable name matches the object key.

\`\`\`js
const name = "John";
const age = 30;

// Without shorthand
const person1 = { name: name, age: age };

// With shorthand
const person2 = { name, age };
\`\`\``,
    },
    {
      order: 18,
      question: 'Differentiate regular functions vs arrow functions.',
      answer: `- **Syntax:** Regular functions use \`function fn() {}\`; arrow functions use \`const fn = () => {}\`.
- **\`this\` Binding:** Regular functions have their own dynamic \`this\` depending on how they're called. Arrow functions inherit \`this\` lexically from their surrounding scope.
\`\`\`js
const obj = {
  name: "John",
  regular: function () { console.log(this.name); }, // "John"
  arrow: () => { console.log(this.name); }, // undefined (lexical outer scope)
};
\`\`\`
- **\`arguments\` Object:** Regular functions have an \`arguments\` object; arrow functions do not (\`ReferenceError\`).

Use regular functions when you need dynamic \`this\` or \`arguments\`; use arrow functions for concise callbacks and preserving outer \`this\`.`,
    },
    {
      order: 19,
      question: 'What is optional chaining?',
      answer: `Optional chaining (\`?.\`) safely reads nested properties or calls optional methods without throwing if an intermediate reference is \`null\` or \`undefined\` — it short-circuits to \`undefined\`.

\`\`\`js
const person = { name: 'John', address: { city: 'Exampleville' } };
const city = person.address?.city; // "Exampleville"
const zip = person.contact?.zip; // undefined (no error)

const userEmail = user.getProfile?.().email;
\`\`\``,
    },
    {
      order: 20,
      question: 'What is nullish coalescing?',
      answer: `Nullish coalescing (\`??\`) returns the right-hand fallback **only** when the left-hand side is \`null\` or \`undefined\` (unlike \`||\`, it preserves \`0\`, \`""\`, and \`false\`).

\`\`\`js
const user = { name: null, count: 0 };
const displayName = user.name ?? "Guest"; // "Guest"
const itemCount = user.count ?? 10; // 0
\`\`\``,
    },
    {
      order: 21,
      question: 'What is scope? Differentiate local/global/block scopes.',
      answer: `Scope defines where variables and functions are accessible in your code:

- **Local (Function) Scope:** Declared inside a function; accessible only within that function.
- **Global Scope:** Declared outside any function or block; accessible everywhere.
- **Block Scope:** Introduced in ES6 (\`let\` and \`const\`); accessible only inside the enclosing \`{}\` block (such as \`if\` or \`for\`).

\`\`\`js
const globalVar = "global";
function demo() {
  const localVar = "local";
  if (true) {
    let blockVar = "block";
    console.log(globalVar, localVar, blockVar);
  }
}
\`\`\``,
    },
    {
      order: 22,
      question: 'Explain the `this` keyword. How it changes in different contexts.',
      answer: `\`this\` refers to the current execution context and changes based on how a function is called:

1. **Global Context:** Refers to the global object (\`window\` in browsers, \`global\` in Node.js; \`undefined\` in strict mode functions).
2. **Method Context:** Inside an object method, \`this\` refers to the object the method was called on.
3. **Constructor Context:** Inside \`new Dog('Buddy')\`, \`this\` refers to the newly created instance.
4. **Explicit Binding:** Can be manually set using \`call\`, \`apply\`, or \`bind\`.
5. **Arrow Functions:** Capture \`this\` lexically from the enclosing scope.`,
    },
    {
      order: 23,
      question: 'Differentiate `call`, `apply`, and `bind`.',
      answer: `- **\`call\`:** Invokes a function immediately with a specified \`this\` and comma-separated arguments.
\`\`\`js
person.greet.call(anotherPerson, "Hello!");
\`\`\`
- **\`apply\`:** Invokes a function immediately with a specified \`this\` and an **array** of arguments.
\`\`\`js
person.greet.apply(anotherPerson, ["Hello!"]);
\`\`\`
- **\`bind\`:** Returns a **new function** permanently bound to the specified \`this\` (and optional preset arguments) to be called later.
\`\`\`js
const greetAlice = person.greet.bind(anotherPerson);
greetAlice("Hello!");
\`\`\``,
    },
    {
      order: 24,
      question: 'Explain DOM and BOM.',
      answer: `- **DOM (Document Object Model):** Tree representation of the HTML page's elements (headings, paragraphs, buttons) allowing JS to read and modify content, structure, and styles.
\`\`\`js
const paragraph = document.getElementById("myParagraph");
paragraph.textContent = "This is the new text!";
\`\`\`
- **BOM (Browser Object Model):** Tools provided by the browser to interact with the browser window itself (\`window.open\`, \`window.location\`, \`window.alert\`, timers, storage).`,
    },
    {
      order: 25,
      question: 'How can DOM be accessed and manipulated?',
      answer: `- **Accessing Elements:** \`getElementById\`, \`getElementsByClassName\`, \`getElementsByTagName\`, \`querySelector\`, \`querySelectorAll\`.
- **Manipulating Elements:**
\`\`\`js
const el = document.querySelector('.myClass');
el.textContent = 'New Text';
el.innerHTML = '<strong>New Content</strong>';
el.setAttribute('src', 'new-image.jpg');
el.classList.add('newClass');
\`\`\`
- **Creating & Appending:** \`document.createElement('div')\` and \`parentElement.appendChild(newDiv)\`.
- **Events:** \`element.addEventListener('click', handler)\` and \`removeEventListener\`.`,
    },
    {
      order: 26,
      question: 'Explain events and event handling.',
      answer: `Events are signals detected by the browser when something happens (clicks, key presses, mouse movement). Event handling registers listeners to react to them:

\`\`\`js
const myButton = document.getElementById('myButton');
myButton.addEventListener('click', function () {
  alert('Button clicked!');
});
\`\`\``,
    },
    {
      order: 27,
      question: 'Explain event propagation (bubbling vs capturing).',
      answer: `Event propagation describes the order in which DOM elements receive an event:

- **Event Capturing (Trickling):** Starts at the root and travels down to the target element (enabled by passing \`true\` as the third argument to \`addEventListener\`).
- **Event Bubbling (default):** Starts at the target element and bubbles up through ancestor elements to the root.

\`\`\`js
outer.addEventListener("click", () => console.log("Capturing"), true);
inner.addEventListener("click", () => console.log("Bubbling"));
\`\`\``,
    },
    {
      order: 28,
      question: 'Explain event delegation.',
      answer: `Event delegation attaches a single event listener to a parent element instead of attaching listeners to every child element, checking \`event.target\` inside the handler.

\`\`\`js
const itemList = document.getElementById('itemList');
itemList.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    console.log('You clicked on: ' + event.target.innerText);
  }
});
\`\`\`

This reduces memory usage and automatically works for dynamically added child items.`,
    },
    {
      order: 29,
      question: 'Differentiate event handler vs event listener.',
      answer: `- **Event Handler (\`element.onclick = fn\`):** Assigns a function directly to an event property. Only **one** handler per event per element can exist at a time.
- **Event Listener (\`element.addEventListener('click', fn)\`):** Attaches callbacks via the DOM API, allowing **multiple** listeners for the same event on one element (and control over capturing/once options).

If both are present, the inline/property event handler executes before listeners added later.`,
    },
    {
      order: 30,
      question: 'Differentiate `setTimeout()` and `setInterval()`.',
      answer: `- **\`setTimeout(fn, delay)\`:** Executes \`fn\` **once** after the specified delay (in milliseconds).
- **\`setInterval(fn, interval)\`:** Repeatedly executes \`fn\` every \`interval\` milliseconds until stopped.

\`\`\`js
setTimeout(() => console.log("Runs once after 2s"), 2000);

let count = 0;
const id = setInterval(() => {
  count++;
  if (count >= 5) clearInterval(id);
}, 1000);
\`\`\``,
    },
    {
      order: 31,
      question: 'How to stop a `setTimeout()` or `setInterval()`.',
      answer: `Both \`setTimeout()\` and \`setInterval()\` return a unique timer ID that you pass to \`clearTimeout()\` or \`clearInterval()\`.

\`\`\`js
const timeoutId = setTimeout(() => console.log("After 3s"), 3000);
clearTimeout(timeoutId);

const intervalId = setInterval(() => console.log("Every 2s"), 2000);
clearInterval(intervalId);
\`\`\``,
    },
    {
      order: 32,
      question: 'Explain the `window` object.',
      answer: `The \`window\` object represents the browser window or tab in the BOM:

- **Global Scope:** Top-level \`var\` and \`function\` declarations attach to \`window\`.
- **Browser Control:** \`window.open()\`, \`window.location.href\`.
- **Timers:** \`setTimeout\`, \`setInterval\`.
- **Client Storage:** \`window.localStorage\` and \`window.sessionStorage\`.`,
    },
    {
      order: 33,
      question: 'What is jQuery?',
      answer: `jQuery is a classic JavaScript library that simplified DOM traversal, event handling, animations, and AJAX requests across older browsers.

\`\`\`js
$(document).ready(function () {
  $("#myButton").click(function () {
    alert("Button clicked!");
  });
});
\`\`\``,
    },
    {
      order: 34,
      question: 'How to style console logs?',
      answer: `Use \`%c\` placeholders in \`console.log()\` followed by CSS style strings:

\`\`\`js
console.log(
  '%cStyled Log',
  'color: blue; background: yellow; font-size: 16px; font-weight: bold;'
);
console.log('%cHello', 'color: blue;', '%cWorld', 'color: red;');
\`\`\``,
    },
    {
      order: 35,
      question: 'How to create a custom event in JS?',
      answer: `Use the \`CustomEvent\` constructor with an event name and optional \`detail\` payload, then dispatch it on a DOM element:

\`\`\`js
const customEvent = new CustomEvent('myCustomEvent', {
  detail: { message: 'Hello from custom event!' },
});

const targetElement = document.getElementById('myElement');
targetElement.addEventListener('myCustomEvent', (event) => {
  console.log('Received custom event:', event.detail.message);
});

targetElement.dispatchEvent(customEvent);
\`\`\``,
    },
    {
      order: 36,
      question: 'What is new in ES6?',
      answer: `ES6 (ECMAScript 2015) introduced major improvements to JavaScript:

- **\`let\` and \`const\`:** Block-scoped variable declarations.
- **Arrow Functions:** \`(a, b) => a + b\` with lexical \`this\`.
- **Template Literals:** Multi-line strings and interpolation with \`\${}\`.
- **Destructuring:** Extract values from objects/arrays into variables.
- **Default Parameters:** \`function greet(name = "Guest") {}\`.
- **Spread & Rest (\`...\`):** Expand iterables or gather remaining args.
- **Classes:** Cleaner syntax over prototype-based OOP.
- **Promises:** Structured handling of asynchronous operations.`,
    },
    {
      order: 37,
      question: 'Differentiate `defer` and `async`.',
      answer: `Both attributes download \`<script>\` files asynchronously without blocking HTML parsing, but differ in **when** they execute:

- **\`defer\`:** Waits until HTML parsing finishes and executes scripts **in document order** right before \`DOMContentLoaded\`. Best when script order matters.
- **\`async\`:** Executes **immediately** as soon as the script finishes downloading, pausing HTML parsing. Scripts may run out of order — best for independent scripts (like analytics).

\`\`\`html
<script src="app.js" defer></script>
<script src="analytics.js" async></script>
\`\`\``,
    },
  ],
}
