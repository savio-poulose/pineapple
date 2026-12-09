export const nodeExpressLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-2',
  moduleSlug: 'nodejs-and-express',
  title: 'Node.js & Express',
  icon: '🚀',
  resources: [
    {
      title: 'Roadmap',
      url: 'https://roadmap.sh/nodejs',
      description: 'Node.js backend roadmap and core concepts.',
    },
    {
      title: 'Introduction to NodeJS',
      url: 'https://www.freecodecamp.org/news/get-started-with-nodejs/',
      description: 'Beginner-friendly Node.js overview.',
    },
    {
      title: 'Express/Node Introduction (MDN Web Docs)',
      url: 'https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs/Introduction',
      description: 'Official MDN Express & Node guide.',
    },
  ],
  videos: [
    {
      title: 'REST API Concepts Explained',
      url: 'https://www.youtube.com/watch?v=SLwpqD8n3d0',
      videoId: 'SLwpqD8n3d0',
    },
    {
      title: 'MVC Design Pattern Explained',
      url: 'https://www.youtube.com/watch?v=DUg2SWWK18I',
      videoId: 'DUg2SWWK18I',
    },
  ],
  topics: [
    {
      order: 1,
      question: 'Explain HTTP.',
      answer: `**HTTP (Hypertext Transfer Protocol)** is the stateless application-layer protocol powering client-server communication on the web.

- **Request-Response Model:** Clients send requests (method + URL + headers + optional body); servers reply with status codes, headers, and response bodies.
- **Common Methods:** \`GET\` (read), \`POST\` (create), \`PUT\` (replace), \`PATCH\` (partial update), \`DELETE\` (remove).
- **Common Status Codes:** \`200\` OK, \`404\` Not Found, \`500\` Internal Server Error.
- **State:** HTTP itself is stateless; cookies, sessions, and tokens maintain user state across requests.`,
    },
    {
      order: 2,
      question: 'Differentiate HTTP vs HTTPs.',
      answer: `- **Security & Encryption:** **HTTP** sends data in plain text; **HTTPS** encrypts traffic using **SSL/TLS** so attackers cannot intercept or tamper with sensitive data.
- **Ports:** HTTP uses port \`80\`; HTTPS uses port \`443\`.
- **Certificates:** HTTPS requires an SSL/TLS certificate from a Certificate Authority (CA) to verify server identity (shown via the browser padlock).
- **SEO & Trust:** Search engines and modern browsers favor HTTPS.`,
    },
    {
      order: 3,
      question: 'Explain CORS.',
      answer: `**CORS (Cross-Origin Resource Sharing)** is a browser security mechanism controlling whether a web page at one origin can request resources from a server at a different origin.

Servers opt in by sending CORS response headers:
\`\`\`js
response.setHeader('Access-Control-Allow-Origin', 'https://www.websiteA.com');
response.setHeader('Access-Control-Allow-Methods', 'GET, POST');
response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
response.setHeader('Access-Control-Allow-Credentials', 'true');
\`\`\``,
    },
    {
      order: 4,
      question: 'What is preflight request?',
      answer: `A **preflight request** is an automatic HTTP \`OPTIONS\` request sent by the browser before certain cross-origin requests (e.g., \`PUT\`, \`DELETE\`, or custom headers like \`Authorization\`) to verify the server's CORS policy permits the main request.

💡 If the server responds to \`OPTIONS\` with matching \`Access-Control-Allow-*\` headers, the browser proceeds with the actual request; otherwise it blocks it.`,
    },
    {
      order: 5,
      question: 'Explain REST.',
      videoUrl: 'https://www.youtube.com/watch?v=SLwpqD8n3d0',
      answer: `**REST (Representational State Transfer)** is an architectural style for designing scalable web APIs around standard HTTP semantics:

- **Resources & Uniform Interface:** Every resource is addressed by a clean URL and manipulated via standard HTTP methods (\`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`).
- **Statelessness:** Each request carries all info needed to process it without server-side session reliance.
- **Client-Server Separation, Layered System, Cacheability, and Self-Descriptive Messages** (HTTP status codes, headers, JSON representations).`,
    },
    {
      order: 6,
      question: 'Differentiate REST vs SOAP.',
      answer: `- **Nature:** **REST** is an architectural style over HTTP; **SOAP** is a strict messaging protocol (over HTTP, SMTP, etc.).
- **Payload Format:** REST typically uses lightweight JSON (or XML); SOAP uses verbose XML envelopes.
- **Performance & Flexibility:** REST is lighter, faster, and easier to consume in web/mobile apps; SOAP offers built-in WS-Security and strict contracts common in legacy enterprise systems.`,
    },
    {
      order: 7,
      question: 'Explain WebSockets.',
      answer: `**WebSockets** provide **full-duplex, persistent, bidirectional** communication over a single TCP connection (\`ws://\` or \`wss://\`).

Unlike HTTP's request-response cycle, both client and server can push messages at any time with minimal header overhead — ideal for real-time chat, multiplayer games, live notifications, and collaborative apps.`,
    },
    {
      order: 8,
      question: 'What is the usage of HTTP Header?',
      answer: `**HTTP headers** carry metadata and control instructions alongside requests and responses:

- **Content & Negotiation:** \`Content-Type\`, \`Accept\`, \`Content-Length\`, \`Accept-Encoding\`.
- **Caching:** \`Cache-Control\`, \`Expires\`, \`ETag\`.
- **Auth & Cookies:** \`Authorization\`, \`Cookie\`, \`Set-Cookie\`.
- **Security & CORS:** \`Content-Security-Policy\`, \`Strict-Transport-Security\`, \`Access-Control-Allow-Origin\`.`,
    },
    {
      order: 9,
      question: 'What is libuv?',
      answer: `**libuv** is the C/C++ library underneath Node.js that powers its **event loop**, asynchronous network sockets, file system I/O, DNS, and thread pool across operating systems.`,
    },
    {
      order: 10,
      question: 'How does NodeJS differ from JavaScript in Browser?',
      answer: `- **Environment:** Node.js runs JS on the server; browser JS runs inside web clients.
- **APIs:** Node.js provides \`fs\`, \`http\`, \`os\`, \`path\`, and \`process\`; browsers provide \`window\`, \`document\` (DOM), and Web APIs.
- **Module Systems:** Node.js supports both CommonJS (\`require\`) and ES Modules (\`import\`); browsers natively use ES Modules.
- **Focus:** Node.js excels at non-blocking server I/O and APIs; browser JS handles UI rendering and user events.`,
    },
    {
      order: 11,
      question: 'Explain about the event loop in NodeJS compared to Browser.',
      answer: `Both environments use an event loop to keep single-threaded JS non-blocking, but target different workloads:

- **Node.js Event Loop (powered by libuv):** Cycles through structured phases (timers, pending I/O callbacks, poll, check/\`setImmediate\`, close callbacks) plus microtask queues (\`process.nextTick\` & Promises) to handle high-concurrency server I/O.
- **Browser Event Loop:** Coordinates user interaction events, AJAX/fetch callbacks, microtasks, and DOM layout/paint rendering frames.`,
    },
    {
      order: 12,
      question: 'How does NodeJS handle asynchronous operations?',
      answer: `Node.js combines a **single-threaded event loop** with libuv non-blocking I/O and supports multiple async patterns:

- **Callbacks:** Passing a completion handler (e.g., \`fs.readFile(..., (err, data) => {})\`).
- **EventEmitters:** Emitting and listening to named events.
- **Promises & \`async/await\`:** Structured async flow without callback nesting.
\`\`\`js
async function getData() {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}
\`\`\``,
    },
    {
      order: 13,
      question: 'What is REPL?',
      answer: `**REPL** stands for **Read-Evaluate-Print Loop** — an interactive shell where you enter expressions one line at a time, evaluate them immediately, print the output, and repeat. Running \`node\` with no arguments opens the Node.js REPL.`,
    },
    {
      order: 14,
      question: 'Explain stream and its types.',
      answer: `**Streams** process large data piece-by-piece (in chunks) instead of loading everything into memory at once.

- **Readable Streams:** Read data from a source (e.g., \`fs.createReadStream\`).
- **Writable Streams:** Write data to a destination (e.g., \`fs.createWriteStream\`).
- **Duplex Streams:** Both readable and writable (e.g., TCP sockets).

\`\`\`js
const fs = require('fs');
const readableStream = fs.createReadStream('input.txt');
const writableStream = fs.createWriteStream('output.txt');
readableStream.on('data', (chunk) => writableStream.write(chunk));
readableStream.on('end', () => writableStream.end());
\`\`\``,
    },
    {
      order: 15,
      question: 'What are transform streams?',
      answer: `A **Transform Stream** is a Duplex stream that modifies or transforms data as it passes from input to output (like compression, encryption, or casing conversion).

\`\`\`js
const { Transform } = require('stream');
const uppercaseTransform = new Transform({
  transform(chunk, _encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  },
});
readableStream.pipe(uppercaseTransform).pipe(writableStream);
\`\`\``,
    },
    {
      order: 16,
      question: 'Explain buffer.',
      answer: `A **Buffer** is a fixed-size raw binary memory allocation in Node.js used to handle binary data (files, TCP packets, images) outside V8's string heap.

\`\`\`js
const buffer = Buffer.from('Hello, Node.js', 'utf8');
console.log(buffer.toString('utf8')); // "Hello, Node.js"
\`\`\``,
    },
    {
      order: 17,
      question: 'Explain clustering.',
      answer: `**Clustering** uses Node's built-in \`cluster\` module to fork multiple worker processes across all available CPU cores, letting a single-threaded Node app handle higher concurrent traffic and recover if a worker exits.

\`\`\`js
const cluster = require('cluster');
const numCPUs = require('os').cpus().length;
if (cluster.isMaster) {
  for (let i = 0; i < numCPUs; i++) cluster.fork();
}
\`\`\``,
    },
    {
      order: 18,
      question: 'What is the purpose of package.json file?',
      answer: `\`package.json\` is the manifest file for a Node.js project, storing:

- **Metadata:** \`name\`, \`version\`, \`description\`, \`type\` (\`"module"\` or \`"commonjs"\`), \`license\`.
- **Dependencies:** Runtime \`dependencies\` and development \`devDependencies\`.
- **Scripts:** Custom CLI commands (\`dev\`, \`start\`, \`test\`, \`build\`).`,
    },
    {
      order: 19,
      question: 'What is NPM? How is it used?',
      answer: `**npm (Node Package Manager)** is the default package manager and registry for Node.js.

- \`npm install <pkg>\`: Installs dependencies into \`node_modules\` and records them in \`package.json\`.
- \`npm install\`: Installs all dependencies listed in \`package.json\`.
- \`npm update <pkg>\`: Updates packages following SemVer ranges (\`^\`, \`~\`).
- \`npm run <script>\`: Runs scripts defined in \`package.json\`.`,
    },
    {
      order: 20,
      question: 'How to read/write files in NodeJS?',
      answer: `Use Node's built-in \`fs\` module:

\`\`\`js
const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

fs.writeFile('output.txt', 'Hello!', 'utf8', (err) => {
  if (err) console.error(err);
});

fs.appendFile('output.txt', '\nMore data', 'utf8', (err) => {
  if (err) console.error(err);
});
\`\`\``,
    },
    {
      order: 21,
      question: 'Difference between require and import.',
      answer: `- **\`require\` (CommonJS):** Synchronous/runtime module loading; exports objects via \`module.exports\`.
\`\`\`js
const fs = require('fs');
\`\`\`
- **\`import\` (ES Modules):** Static compile-time module syntax enabling tree-shaking, named exports, and async \`import()\`.
\`\`\`js
import fs from 'fs';
\`\`\``,
    },
    {
      order: 22,
      question: 'Create a basic HTTP server using http module.',
      answer: `\`\`\`js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!\\n');
});

server.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
\`\`\``,
    },
    {
      order: 23,
      question: 'What is process object?',
      answer: `\`process\` is a Node.js global object providing information and control over the running Node process:

- \`process.argv\`: Command-line arguments.
- \`process.env\`: Environment variables.
- \`process.exit(code)\`: Terminates the process.
- \`process.pid\`, \`process.cwd()\`, \`process.version\`, \`process.platform\`.
- \`process.on('uncaughtException', ...)\` & \`process.on('unhandledRejection', ...)\`.`,
    },
    {
      order: 24,
      question: 'What is os module?',
      answer: `The built-in \`os\` module exposes operating-system utilities and hardware metrics:

- \`os.platform()\` & \`os.release()\`
- \`os.cpus()\` (CPU model, speed, core count)
- \`os.totalmem()\` & \`os.freemem()\`
- \`os.networkInterfaces()\` & \`os.userInfo()\``,
    },
    {
      order: 25,
      question: 'What is path module?',
      answer: `The built-in \`path\` module manipulates file and directory paths consistently across Windows and POSIX systems:

- \`path.join(...)\`: Joins segments using the OS separator.
- \`path.resolve(...)\`: Resolves an absolute path.
- \`path.basename()\`, \`path.dirname()\`, \`path.parse()\`, \`path.isAbsolute()\`, \`path.normalize()\`.`,
    },
    {
      order: 26,
      question: 'What is CRON job?',
      answer: `A **CRON job** is a scheduled task configured to run automatically at recurring intervals using a 5-field cron expression (\`minute hour day month weekday\`).

\`\`\`bash
# Run every day at midnight
0 0 * * * rm /path/to/folder/* -mtime +7
\`\`\`

Commonly used for scheduled cleanups, backups, and periodic notifications.`,
    },
    {
      order: 27,
      question: 'Explain EventEmitter.',
      answer: `\`EventEmitter\` (from Node's \`events\` module) is the core class enabling event-driven programming in Node.js — objects emit named events (\`.emit()\`) and registered listener callbacks (\`.on()\` / \`.once()\`) respond when those events fire.`,
    },
    {
      order: 28,
      question: 'What is .env file?',
      answer: `An \`.env\` file stores environment-specific configuration and secrets (database URIs, ports, API keys) as \`KEY=VALUE\` pairs outside source code, loaded at runtime via packages like \`dotenv\`.

- Keeps credentials out of version control (\`.gitignore\`).
- Makes switching between development, staging, and production configurations easy.`,
    },
    {
      order: 29,
      question: 'How to create a custom event in NodeJS?',
      answer: `\`\`\`js
const EventEmitter = require('events');
const customEmitter = new EventEmitter();

customEmitter.on('myCustomEvent', (data) => {
  console.log('Custom event received with data:', data.message);
});

customEmitter.emit('myCustomEvent', { message: 'Hello from custom event!' });
\`\`\``,
    },
    {
      order: 30,
      question: 'What is promisify?',
      answer: `**Promisify** converts a callback-based asynchronous function into one that returns a Promise (manually or via \`util.promisify\`), enabling \`.then()/.catch()\` and \`async/await\`.

\`\`\`js
const fs = require('fs');

function readFileAsync(filename) {
  return new Promise((resolve, reject) => {
    fs.readFile(filename, 'utf8', (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}
\`\`\``,
    },
    {
      order: 31,
      question: 'What are middlewares? List the different types.',
      answer: `**Middlewares** are functions with access to \`(req, res, next)\` that execute in sequence before reaching the final route handler:

1. **Application-level:** \`app.use(express.json())\`
2. **Router-level:** \`router.use(...)\`
3. **Error-handling:** \`(err, req, res, next) => {}\`
4. **Third-party:** e.g., \`cors\`, \`morgan\`
5. **Custom:** User-defined functions calling \`next()\``,
    },
    {
      order: 32,
      question: 'How can middlewares be chained?',
      answer: `Register middlewares sequentially with \`app.use()\`, \`router.use()\`, or inline on a route; each calls \`next()\` to pass control to the next middleware until a response is sent.

\`\`\`js
app.use((req, res, next) => { console.log('Middleware 1'); next(); });
app.use((req, res, next) => { console.log('Middleware 2'); next(); });
app.get('/', (req, res) => res.send('Hello, World!'));
\`\`\``,
    },
    {
      order: 33,
      question: 'Why is body-parser used?',
      answer: `\`body-parser\` parses incoming HTTP request bodies (JSON, URL-encoded form data) and attaches the parsed object to \`req.body\`.

💡 In Express 4.16+, \`express.json()\` and \`express.urlencoded({ extended: false })\` are built directly into Express so a separate \`body-parser\` package is no longer needed.`,
    },
    {
      order: 34,
      question: 'Differentiate authentication vs authorization.',
      answer: `- **Authentication (Who are you?):** Verifying a user's identity (e.g., login with password, OTP, or token).
- **Authorization (What can you do?):** Checking what resources or actions an authenticated user has permission to access (e.g., user vs admin roles).`,
    },
    {
      order: 35,
      question: 'Explain dynamic routing.',
      answer: `Dynamic routing matches variable URL segments using route parameters (\`:param\`), optional params (\`:param?\`), or regex constraints and exposes values on \`req.params\`.

\`\`\`js
app.get('/users/:id', (req, res) => {
  res.send(\`User ID: \${req.params.id}\`);
});

app.get('/products/:category?', (req, res) => {
  res.send(\`Category: \${req.params.category || 'all'}\`);
});
\`\`\``,
    },
    {
      order: 36,
      question: 'What is a view engine?',
      answer: `A **view engine** renders dynamic HTML templates on the server by injecting data into template files. Popular Express view engines include **EJS**, **Pug**, **Handlebars**, **Mustache**, and **Nunjucks**.`,
    },
    {
      order: 37,
      question: 'What is MVC?',
      videoUrl: 'https://www.youtube.com/watch?v=DUg2SWWK18I',
      answer: `**MVC (Model-View-Controller)** separates an application into three decoupled layers:

- **Model:** Data schema, persistence, and business rules.
- **View:** UI presentation shown to the user.
- **Controller:** Receives requests, coordinates with the Model, and returns the View or JSON response.`,
    },
    {
      order: 38,
      question: 'Differentiate res.write vs res.send.',
      answer: `- **\`res.write()\`:** Streams a chunk of the response body; can be called multiple times and requires \`res.end()\` to finish.
- **\`res.send()\`:** Sends a complete HTTP response (automatically setting headers/content-type and ending the response) — standard for JSON, HTML, or text replies.`,
    },
    {
      order: 39,
      question: 'Differentiate path params vs query params.',
      answer: `- **Path Parameters (\`req.params\`):** Part of the URL path itself (\`/users/:id\` → \`/users/123\`), typically required to identify a specific resource.
- **Query Parameters (\`req.query\`):** Appended after \`?\` as \`key=value\` pairs (\`/products?category=electronics&price=100\`), typically optional for filtering, sorting, or pagination.`,
    },
  ],
}
