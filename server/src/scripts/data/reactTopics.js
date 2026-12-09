export const reactLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-2',
  moduleSlug: 'react',
  title: 'React',
  icon: '⚛️',
  resources: [
    {
      title: 'Roadmap',
      url: 'https://roadmap.sh/react',
      description: 'Complete React developer roadmap.',
    },
    {
      title: '30 Days Of React',
      url: 'https://github.com/Asabeneh/30-Days-Of-React',
      description: '30-day step-by-step React learning guide.',
    },
    {
      title: 'Official API Reference',
      url: 'https://react.dev/reference/react',
      description: 'Official React hooks and components reference.',
    },
  ],
  videos: [],
  topics: [
    {
      order: 1,
      question: 'How does React differ from traditional JavaScript?',
      answer: `React is a free, open-source UI library maintained by Meta (released May 29, 2013) that differs from traditional vanilla JavaScript DOM scripting in five core ways:

1. **Component-Based Architecture:** React splits UIs into reusable, self-contained components with their own state; traditional JS often manipulates global DOM nodes directly.
2. **Virtual DOM:** React compares an in-memory Virtual DOM and updates only changed real DOM nodes; traditional JS mutates the real DOM directly.
3. **JSX:** Blends HTML-like markup and JS logic in one component file; traditional JS separates HTML, CSS, and DOM scripts.
4. **Declarative Programming:** You describe *what* the UI should look like for a given state rather than imperatively specifying step-by-step DOM mutations.
5. **Unidirectional Data Flow:** Data flows cleanly top-down from parent to child via props.`,
    },
    {
      order: 2,
      question: 'What are the limitations of React?',
      answer: `- **Library, Not a Framework:** Focuses on the view layer — routing, global state, and SSR require extra libraries or frameworks like Next.js.
- **JSX Learning Curve & Build Tooling:** Mixing markup into JS requires a transpiler/bundler step.
- **SEO Considerations (Client-Side Rendering):** Pure CSR apps load content via JS after initial HTML load; SSR/SSG solves this at added complexity.
- **Learning Curve & Rapid Evolution:** Hooks, state/props mental models, and frequent ecosystem updates take practice.
- **Performance Pitfalls:** Unoptimized component trees or frequent re-renders need memoization and code splitting.
- **No Built-In Styling or Opinionated Structure:** Teams must choose CSS approaches (Tailwind, CSS Modules, CSS-in-JS) and folder conventions.`,
    },
    {
      order: 3,
      question: 'Differentiate Class Components vs Function Components.',
      answer: `- **Class Components:** ES6 classes extending \`React.Component\`. Manage state via \`this.state\` / \`this.setState()\`, use lifecycle methods (\`componentDidMount\`, \`componentDidUpdate\`), and return JSX from \`render()\`. Still required for classic Error Boundaries.
- **Function Components:** Plain JS functions receiving \`props\` and returning JSX directly. Manage state and side effects via hooks (\`useState\`, \`useEffect\`).

**Modern Best Practice:** React recommends **function components with hooks** for all new code due to cleaner syntax and composability.`,
    },
    {
      order: 4,
      question: 'What is JSX?',
      answer: `**JSX (JavaScript XML)** is a syntax extension allowing HTML-like UI markup directly inside JavaScript files.

- Attributes use \`camelCase\` (e.g., \`className\`, \`onClick\`).
- JavaScript expressions embed inside curly braces \`{ }\`.
- Self-closing tags require \`/>\` (e.g., \`<img />\`).

\`\`\`jsx
<div className="greeting">
  <h1>Hello, world!</h1>
  <p>This is a simple React component.</p>
</div>
\`\`\``,
    },
    {
      order: 5,
      question: 'What is Babel?',
      answer: `**Babel** is a JavaScript compiler/transpiler that converts modern JS (ES6+, JSX, TypeScript) into backwards-compatible JavaScript browsers can execute.

- **JSX Compilation:** Turns JSX syntax into standard JS calls (\`jsx(...)\` / \`React.createElement(...)\`).
- **Syntax Transformation & Polyfills:** Converts modern syntax (arrow functions, classes) and helps bridge missing APIs in older browsers.`,
    },
    {
      order: 6,
      question: 'List and explain some built in components.',
      answer: `- **\`Fragment\` (\`<>...</>\`):** Groups multiple elements without adding an extra DOM node.
- **\`StrictMode\`:** Development-only wrapper highlighting unsafe lifecycles, impure renders, and missing effect cleanups.
- **\`Profiler\`:** Programmatically measures component tree render timing.
- **\`Suspense\`:** Displays a fallback UI while lazy components or async data load.
- **\`ErrorBoundary\`:** Catches rendering errors in child trees and renders a fallback UI instead of crashing the whole app.`,
    },
    {
      order: 7,
      question: 'Explain Strict Mode in React.',
      answer: `\`<React.StrictMode>\` is a development-only helper component that wraps part or all of your app to surface potential bugs early — it has zero effect in production builds.

- **Double-invokes pure functions & effects in dev:** Runs component renders, state initializers, and \`useEffect\` setup+cleanup twice in development to catch accidental side effects or missing cleanups.
- **Flags deprecated APIs:** Warns about legacy lifecycles or outdated patterns.

\`\`\`jsx
<StrictMode>
  <App />
</StrictMode>
\`\`\``,
    },
    {
      order: 8,
      question: '`useState()` and `useEffect()` in React?',
      answer: `- **\`useState(initialValue)\`:** Adds reactive local state to a function component, returning \`[state, setState]\`. Calling \`setState\` schedules a re-render.
\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`
- **\`useEffect(setup, dependencies)\`:** Synchronizes a component with external systems (APIs, timers, DOM listeners) after render, with an optional cleanup function.
\`\`\`jsx
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);
\`\`\``,
    },
    {
      order: 9,
      question: 'Use cases of `useEffect()` in different scenarios.',
      answer: `The dependency array controls when \`useEffect\` runs:

- **Empty array \`[]\` (on mount/unmount):** Fetching initial data, setting up WebSocket or event listeners, and returning a cleanup function.
- **With dependencies \`[id, filter]\` (on change):** Re-fetching when route params or search filters change, syncing \`localStorage\`.
- **No dependency array (every render):** Rarely needed; runs after every commit.
- **Cleanup return \`() => ...\`:** Canceling \`fetch\` (\`AbortController\`), clearing \`setInterval\`/\`setTimeout\`, or unsubscribing listeners.`,
    },
    {
      order: 10,
      question: 'Differentiate Lifecycle methods vs `useEffect()`.',
      answer: `- **Lifecycle Methods (Class Components):** Split logic across separate methods by *time* (\`componentDidMount\`, \`componentDidUpdate\`, \`componentWillUnmount\`), often scattering related setup and teardown code.
- **\`useEffect()\` (Function Components):** Groups setup and cleanup together by *purpose/synchronization* in one hook, re-running cleanly whenever listed dependencies change.`,
    },
    {
      order: 11,
      question: 'Differentiate controlled component and controlled element.',
      answer: `- **Controlled Component:** A component whose state and behavior are driven by props passed from a parent component rather than internal state.
- **Controlled Element:** A form element (like \`<input>\`, \`<select>\`, \`<textarea>\`) whose \`value\` is controlled by React state and updated via \`onChange\`.

\`\`\`jsx
function ControlledInput() {
  const [value, setValue] = useState('');
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
\`\`\``,
    },
    {
      order: 12,
      question: 'Differences b/w controlled & uncontrolled components?',
      answer: `- **Controlled:** Form data is managed in React state (\`value\` + \`onChange\`). Enables instant field validation, conditional disabling, and predictable state.
- **Uncontrolled:** Form data lives in the DOM itself and is read on demand using \`useRef\` (\`inputRef.current.value\`) and \`defaultValue\`. Simpler for quick forms or integrating non-React DOM libraries.

\`\`\`jsx
const inputRef = useRef(null);
const handleSubmit = () => console.log(inputRef.current.value);
\`\`\``,
    },
    {
      order: 13,
      question: 'Form-Handling & Validation Techniques?',
      answer: `- **Controlled Inputs + State:** Store field values and an \`errors\` object in \`useState\`, validating on \`onChange\` or \`onSubmit\`.
- **HTML5 Native Validation:** Attributes like \`required\`, \`type="email"\`, \`minLength\`, and \`pattern\`.
- **Schema + Form Libraries:** Libraries like **React Hook Form** or **Formik** paired with schema validators (**Zod** or **Yup**) reduce boilerplate and minimize re-renders in complex forms.`,
    },
    {
      order: 14,
      question: 'Different ways to style a React component?',
      answer: `1. **Plain CSS Stylesheets:** Import a \`.css\` file and apply \`className\`.
2. **CSS Modules (\`*.module.css\`):** Scopes class names locally to avoid global collisions.
3. **Utility-First CSS (Tailwind CSS):** Compose styles directly in JSX using utility classes.
4. **Inline Styles (\`style={{ color: 'red' }}\`):** Useful for dynamic runtime values (no pseudo-classes/media queries).
5. **CSS-in-JS:** Libraries like Styled Components or Emotion that co-locate styles with components.`,
    },
    {
      order: 15,
      question: 'How to re-render the view when the browser is resized?',
      answer: `Store the window dimensions in \`useState\` and subscribe to the \`window\` \`resize\` event inside \`useEffect\`, removing the listener on cleanup:

\`\`\`jsx
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return width;
}
\`\`\``,
    },
    {
      order: 16,
      question: 'Asynchronous operations with `async/await` and Promises?',
      answer: `In React, define an async helper inside \`useEffect\` (since \`useEffect\` callbacks themselves must not be \`async\`) and manage loading, error, and cancellation cleanly:

\`\`\`jsx
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const res = await fetch('/api/data', { signal: controller.signal });
      const data = await res.json();
      setItems(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message);
    }
  }

  loadData();
  return () => controller.abort();
}, []);
\`\`\``,
    },
    {
      order: 17,
      question: 'How to pass data b/w sibling components using React Router?',
      answer: `When navigating between routes representing sibling views, React Router lets you pass data in three ways:

1. **Route Params:** \`navigate('/users/42')\` → read with \`useParams()\`.
2. **Query Search Params:** \`navigate('/search?q=react')\` → read with \`useSearchParams()\`.
3. **Navigation State:** Pass transient objects without putting them in the URL:
\`\`\`jsx
// Sender sibling
navigate('/details', { state: { itemId: 42, from: 'list' } });

// Receiver sibling
const { state } = useLocation();
\`\`\``,
    },
  ],
}
