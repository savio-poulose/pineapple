export const jsAdvancedLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-1',
  moduleSlug: 'js-advanced',
  title: 'JavaScript Advanced',
  icon: '⚡',
  resources: [
    {
      title: 'Roadmap',
      url: 'https://roadmap.sh/javascript',
      description: 'JavaScript execution, async & advanced concepts roadmap.',
    },
    {
      title: 'JavaScript.info — Advanced Functions',
      url: 'https://javascript.info/advanced-functions',
      description: 'Closures, lexical environments, currying, and binding.',
    },
    {
      title: 'MDN — The Event Loop',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop',
      description: 'Call stack, microtasks, and concurrency model.',
    },
    {
      title: 'You Don\'t Know JS',
      url: 'https://github.com/getify/You-Dont-Know-JS',
      description: 'Deep dive into scope, closures, prototypes, and async JS.',
    },
  ],
  videos: [
    {
      title: 'Temporal Dead Zone & Hoisting in JS',
      url: 'https://www.youtube.com/watch?v=BNC6slYCj50',
      videoId: 'BNC6slYCj50',
    },
    {
      title: 'First-Class & Higher-Order Functions',
      url: 'https://www.youtube.com/watch?v=SHINoHxvTso',
      videoId: 'SHINoHxvTso',
    },
  ],
  topics: [
    {
      order: 1,
      question: 'What are JS engines?',
      answer: `JavaScript engines parse, compile, and execute JavaScript code, turning source text into machine instructions.

- **V8:** Used by Google Chrome and Node.js.
- **SpiderMonkey:** Used by Mozilla Firefox.
- **JavaScriptCore (Nitro):** Used by Apple Safari.`,
    },
    {
      order: 2,
      question: 'Explain hoisting.',
      answer: `Hoisting is JavaScript's behavior of allocating memory for variable and function declarations at the top of their scope during the creation phase:

- **Function Declarations:** Hoisted completely — you can call them before their declaration.
\`\`\`js
sayHello(); // "Hello!"
function sayHello() {
  console.log("Hello!");
}
\`\`\`
- **\`var\` Declarations:** Hoisted and initialized with \`undefined\`.
\`\`\`js
console.log(x); // undefined
var x = 5;
\`\`\`
- **\`let\` and \`const\`:** Hoisted, but left uninitialized in the **Temporal Dead Zone** until their declaration line is evaluated (\`ReferenceError\` if accessed earlier).`,
    },
    {
      order: 3,
      question: 'What is temporal dead zone?',
      videoUrl: 'https://www.youtube.com/watch?v=BNC6slYCj50',
      answer: `The **Temporal Dead Zone (TDZ)** is the period between entering a scope and the actual declaration line of a \`let\` or \`const\` variable. Accessing the variable during the TDZ throws a \`ReferenceError\`.

\`\`\`js
console.log(x); // ReferenceError: Cannot access 'x' before initialization
let x = 5;
\`\`\`

The TDZ helps catch bugs caused by using variables before they are initialized.`,
    },
    {
      order: 4,
      question: 'What is lexical environment?',
      answer: `A **lexical environment** is the internal structure JavaScript uses to store identifiers and resolve variables. It consists of:

1. **Environment Record:** Stores local variables and function declarations in the current scope.
2. **Reference to Outer Lexical Environment:** Points to the enclosing parent scope, enabling nested functions to access outer variables.

\`\`\`js
function outerFunction() {
  const outerVar = "outer";
  function innerFunction() {
    console.log(outerVar); // Found via outer environment reference
  }
  innerFunction();
}
\`\`\``,
    },
    {
      order: 5,
      question: 'What is scope chaining?',
      answer: `The **scope chain** is the hierarchy of lexical environments JavaScript walks when resolving a variable. It checks the innermost scope first and moves outward through parent scopes up to the global scope until the identifier is found (or throws a \`ReferenceError\`).

\`\`\`js
var globalVar = "global";
function outer() {
  var outerVar = "outer";
  function inner() {
    var innerVar = "inner";
    console.log(innerVar, outerVar, globalVar);
  }
  inner();
}
\`\`\``,
    },
    {
      order: 6,
      question: 'What is a closure?',
      answer: `A **closure** is a function bundled together with references to its surrounding lexical environment, allowing it to remember and access outer-scope variables even after the outer function has finished executing.

\`\`\`js
function outerFunction() {
  const outerVar = "I'm from the outer function";
  return function innerFunction() {
    console.log(outerVar);
  };
}

const closureFunction = outerFunction();
closureFunction(); // "I'm from the outer function"
\`\`\`

Closures power data encapsulation, private state, callbacks, and function factories.`,
    },
    {
      order: 7,
      question: 'What is IIFE?',
      answer: `An **IIFE (Immediately Invoked Function Expression)** is a function defined and executed right away to create an isolated scope and prevent global variable clashes.

\`\`\`js
(function () {
  var myVar = 20;
  console.log(myVar); // 20
})();

console.log(myVar); // ReferenceError: myVar is not defined
\`\`\``,
    },
    {
      order: 8,
      question: 'What is OOPs?',
      answer: `**OOP (Object-Oriented Programming)** organizes code around objects combining data (attributes) and behavior (methods).

**The Four Pillars of OOP:**
- **Encapsulation:** Bundling data and methods into one unit (like a class) while controlling access.
- **Abstraction:** Hiding complex internal details and exposing only a clean interface.
- **Inheritance:** Allowing one class/object to reuse properties and methods from another.
- **Polymorphism:** Treating different objects uniformly through a shared interface or method name.

**Cake Analogy:** A recipe is the **Class**; each baked cake is an **Object (instance)**; the combined ingredients + instructions are **Encapsulation**; not needing to know how an oven's heating coil works is **Abstraction**; a chocolate variation extending the base recipe is **Inheritance**; and calling \`bake()\` on any cake recipe is **Polymorphism**.`,
    },
    {
      order: 9,
      question: 'What are prototypes?',
      answer: `JavaScript uses **prototype-based OOP** instead of traditional class-only blueprints. Every object has an internal link to a **prototype object** from which it can inherit shared properties and methods.

\`\`\`js
const personPrototype = {
  greet() {
    console.log(\`Hello, my name is \${this.name}\`);
  },
};

const person1 = Object.create(personPrototype);
person1.name = "Alice";
person1.greet(); // "Hello, my name is Alice"
\`\`\`

**Benefits:** Memory efficiency (shared methods), dynamic runtime updates, and flexible inheritance chains.`,
    },
    {
      order: 10,
      question: 'If JavaScript OOP is Prototype-based, why does it still have classes?',
      answer: `ES6 introduced the \`class\` syntax as **syntactic sugar** over JavaScript's prototype-based inheritance:

- **Familiarity:** Easier transition for developers from Java, C++, or Python.
- **Readability:** Clear, structured syntax for constructors and methods.
- **Cleaner than Constructor Functions:** Simplifies pre-ES6 \`function Person() {}\` + \`Person.prototype\` boilerplate while still using prototypes under the hood.`,
    },
    {
      order: 11,
      question: 'What is prototype chaining?',
      answer: `**Prototype chaining** links objects together so when a property or method isn't found on an object directly, JavaScript walks up its prototype chain until it finds it (or reaches \`null\`).

\`\`\`js
function BasicObject() {
  this.basicProperty = "I am a basic property";
}
function ExtendedObject() {
  this.extendedProperty = "I am an extended property";
}

ExtendedObject.prototype = new BasicObject();
const extendedObj = new ExtendedObject();

console.log(extendedObj.extendedProperty); // From ExtendedObject
console.log(extendedObj.basicProperty); // Inherited from BasicObject
\`\`\``,
    },
    {
      order: 12,
      question: 'Explain classes, constructors, class constructors vs function constructors.',
      answer: `- **Class:** A template defining properties and methods for objects.
- **Constructor:** A special method (\`constructor()\`) executed automatically when instantiating a new object with \`new\`.

**Class Constructor:**
\`\`\`js
class Car {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }
}
const myCar = new Car("Toyota", "Camry");
\`\`\`

**Function Constructor (pre-ES6 style):**
\`\`\`js
function Car(make, model) {
  this.make = make;
  this.model = model;
}
const myCar = new Car("Toyota", "Camry");
\`\`\``,
    },
    {
      order: 13,
      question: 'What is a polyfill?',
      answer: `A **polyfill** is fallback code that implements modern JavaScript features in older environments/browsers that lack native support.

\`\`\`js
if (!Array.prototype.pop) {
  Array.prototype.pop = function () {
    const lastElement = this[this.length - 1];
    this.length--;
    return lastElement;
  };
}
\`\`\`

💡 Fact: "Polyfill" combines *poly* (many) + *fill* (filling compatibility gaps across browsers). Libraries like \`core-js\` and transpilers like Babel automate this.`,
    },
    {
      order: 14,
      question: 'What is function composition?',
      answer: `**Function composition** combines multiple small functions into a new function where the output of one becomes the input of the next.

\`\`\`js
const addTwo = (x) => x + 2;
const multiplyByThree = (x) => x * 3;
const addTwoAndMultiplyByThree = (x) => multiplyByThree(addTwo(x));

console.log(addTwoAndMultiplyByThree(5)); // 21
\`\`\``,
    },
    {
      order: 15,
      question: 'What are pure functions and side effects?',
      answer: `- **Pure Function:** Always returns the same output for the same input and produces no observable side effects.
\`\`\`js
function add(a, b) {
  return a + b;
}
\`\`\`
- **Side Effects:** Modifying external state (global variables, DOM, databases, console/network I/O) from inside a function.
\`\`\`js
let total = 0;
function addToTotal(amount) {
  total += amount; // Mutates external state
}
\`\`\``,
    },
    {
      order: 16,
      question: 'What are higher order functions?',
      answer: `A **higher-order function** either takes another function as an argument, returns a function as its result, or both.

\`\`\`js
function operate(a, b, operation) {
  return operation(a, b);
}
const add = (a, b) => a + b;
console.log(operate(3, 4, add)); // 7
\`\`\``,
    },
    {
      order: 17,
      question: 'What are first class functions?',
      videoUrl: 'https://www.youtube.com/watch?v=SHINoHxvTso',
      answer: `In JavaScript, functions are **first-class citizens**, meaning they can be treated like any other value:

- **Assigned to variables:** \`const sayHello = function() {};\`
- **Passed as arguments:** \`executeFunction(sayHello);\`
- **Returned from functions:** Higher-order factory functions.
- **Stored in data structures:** Arrays or objects containing functions.`,
    },
    {
      order: 18,
      question: 'What is a callback function?',
      answer: `A **callback function** is a function passed as an argument to another function to be invoked after an operation finishes.

\`\`\`js
function greet(name, callback) {
  console.log(\`Hello, \${name}!\`);
  callback();
}

greet("Alice", () => console.log("Goodbye!"));
\`\`\``,
    },
    {
      order: 19,
      question: 'What is a callback hell?',
      answer: `**Callback hell** (pyramid of doom) occurs when multiple dependent asynchronous operations are deeply nested inside callbacks, making code hard to read and handle errors in.

\`\`\`js
readFile('example.txt', (err, fileData) => {
  processData(fileData, (err, processedData) => {
    makeAPICall(processedData, (err, apiResponse) => {
      console.log(apiResponse);
    });
  });
});
\`\`\`

Refactor using **Promises** or **\`async/await\`**:
\`\`\`js
try {
  const fileData = await readFile('example.txt');
  const processedData = await processData(fileData);
  const apiResponse = await makeAPICall(processedData);
  console.log(apiResponse);
} catch (err) {
  console.error(err);
}
\`\`\``,
    },
    {
      order: 20,
      question: 'Differentiate synchronous vs asynchronous, single threaded vs multi-threaded. How do they relate?',
      answer: `- **Synchronous:** Tasks execute sequentially; each blocks the next until it finishes.
- **Asynchronous:** Long-running tasks (timers, network, I/O) start and let other code continue running until their result is ready.
- **Single-Threaded:** Only one call stack executes instructions at a time (how JavaScript runs user code).
- **Multi-Threaded:** Multiple threads can execute tasks concurrently/in parallel.

**How they relate:** JavaScript is **asynchronous & single-threaded** — it runs one instruction at a time on the main thread while delegating I/O and timers to the browser/Node runtime and queuing callbacks via the Event Loop.`,
    },
    {
      order: 21,
      question: 'What are promises and async/await?',
      answer: `- **Promises:** Represent a future value of an async operation in one of three states: **Pending**, **Fulfilled (Resolved)**, or **Rejected**.
\`\`\`js
fetchData()
  .then((result) => console.log(result.message))
  .catch((error) => console.error(error));
\`\`\`
- **\`async/await\`:** Syntactic sugar over Promises allowing asynchronous code to read sequentially with \`try/catch\`.
\`\`\`js
async function fetchDataAsync() {
  try {
    const result = await fetchData();
    console.log(result.message);
  } catch (error) {
    console.error(error);
  }
}
\`\`\``,
    },
    {
      order: 22,
      question: 'Explain promise methods.',
      answer: `**Instance status handlers:**
- \`.then()\`: Runs when a Promise resolves.
- \`.catch()\`: Handles rejections/errors.
- \`.finally()\`: Runs regardless of fulfillment or rejection (great for cleanup).

**Combinator methods for multiple promises:**
- **\`Promise.all([p1, p2])\`:** Waits for all to resolve; rejects immediately if any rejects.
- **\`Promise.race([p1, p2])\`:** Settles with the result/error of the first Promise to settle.
- **\`Promise.any([p1, p2])\`:** Resolves with the first fulfilled Promise (ignores rejections unless all fail).`,
    },
    {
      order: 23,
      question: 'Explain event loop, callstack, callback queue, and microtask queue.',
      answer: `- **Call Stack:** Tracks currently executing synchronous functions (LIFO).
- **Microtask Queue:** Holds Promise callbacks (\`.then\`, \`.catch\`, \`.finally\`, \`queueMicrotask\`). **Higher priority** than the callback queue.
- **Callback (Task) Queue:** Holds macrotasks like \`setTimeout\`, \`setInterval\`, and I/O callbacks.
- **Event Loop:** Continuously checks if the call stack is empty; if so, drains **all** pending microtasks before dequeuing the next macrotask.

\`\`\`js
console.log("Start");
setTimeout(() => console.log("Timeout callback"), 0);
Promise.resolve().then(() => console.log("Promise resolved"));
console.log("End");
// Order: Start -> End -> Promise resolved -> Timeout callback
\`\`\``,
    },
    {
      order: 24,
      question: 'Differentiate `Map` and `Set`.',
      answer: `- **\`Map\`:** Stores ordered **key-value pairs** where keys can be any data type (including objects).
\`\`\`js
const myMap = new Map();
myMap.set('name', 'John');
myMap.get('name'); // 'John'
\`\`\`
- **\`Set\`:** Stores a collection of **unique values** (automatically deduplicates).
\`\`\`js
const mySet = new Set([1, 2, 1]);
mySet.has(1); // true
mySet.size; // 2
\`\`\``,
    },
    {
      order: 25,
      question: 'Differentiate `WeakMap` and `WeakSet`.',
      answer: `- **\`WeakSet\`:** Stores unique **object** references held *weakly* — if no other reference exists, the object can be garbage collected.
- **\`WeakMap\`:** Stores key-value pairs where **keys must be objects** held weakly, allowing automatic garbage collection when keys are no longer referenced elsewhere.

Both are non-iterable (no \`.size\` or \`forEach\`) because garbage collection timing is non-deterministic.`,
    },
    {
      order: 26,
      question: 'What are generators?',
      answer: `**Generators** (\`function*\`) are pausable iterator functions that yield multiple values on demand using \`yield\`.

\`\`\`js
function* myGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = myGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }
\`\`\`

Great for lazy sequences and custom iteration control.`,
    },
    {
      order: 27,
      question: 'Explain currying.',
      answer: `**Currying** transforms a function taking multiple arguments into a sequence of functions each taking a single argument.

\`\`\`js
function curryAdd(x) {
  return function (y) {
    return x + y;
  };
}

const add5 = curryAdd(5);
console.log(add5(3)); // 8
\`\`\`

Currying makes it easy to specialize reusable functions by pre-filling fixed arguments.`,
    },
  ],
}
