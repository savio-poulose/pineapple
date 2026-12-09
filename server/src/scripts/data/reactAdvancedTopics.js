export const reactAdvancedLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-2',
  moduleSlug: 'react-advanced',
  title: 'React Advanced',
  icon: '🧠',
  resources: [
    {
      title: 'Roadmap',
      url: 'https://roadmap.sh/react',
      description: 'Advanced React architecture and performance roadmap.',
    },
    {
      title: 'Official API Reference',
      url: 'https://react.dev/reference/react',
      description: 'Memoization, Suspense, refs, and concurrent APIs.',
    },
    {
      title: 'Render and Commit (React Docs)',
      url: 'https://react.dev/learn/render-and-commit',
      description: 'How React renders, reconciles, and commits DOM updates.',
    },
  ],
  videos: [],
  topics: [
    {
      order: 1,
      question: 'Explain Virtual DOM.',
      answer: `The **Virtual DOM (VDOM)** is a lightweight, in-memory JavaScript tree mirroring the real browser DOM.

- **How it works:** When state or props change, React generates a new VDOM tree, **diffs** it against the previous VDOM tree, and updates *only* the minimal changed nodes in the real DOM.
- **Benefits:** Fast batched updates, predictable declarative UI, and cross-platform abstraction.`,
    },
    {
      order: 2,
      question: 'Explain reconciliation.',
      answer: `**Reconciliation** is the diffing and patching process React uses to keep the real DOM synchronized with the latest Virtual DOM state:

1. **Virtual DOM Update:** State/props change triggers a new VDOM tree.
2. **Diffing:** React compares old vs new trees by element type and \`key\` props to detect additions, removals, and attribute updates.
3. **Patching:** Only the minimal necessary mutations are committed to the real DOM.`,
    },
    {
      order: 3,
      question: 'What is React Fiber?',
      answer: `**React Fiber** is React's reconciliation engine (introduced in React 16) that represents each component/element as a mutable **Fiber node** in a linked tree.

- **Incremental Rendering:** Splits rendering work into small chunks that can be paused, resumed, or aborted instead of blocking the main thread.
- **Priority Scheduling:** Assigns priorities so urgent updates (like typing or clicks) interrupt low-priority background renders (like data transitions).`,
    },
    {
      order: 4,
      question: 'What if `index` is used as a `key` prop?',
      answer: `Using array \`index\` as a \`key\` can cause subtle UI bugs whenever items are **reordered, inserted, or deleted**:

- React matches items by key. If an item is prepended at index \`0\`, every element's index shifts, causing React to reuse the wrong component instances and mix up local state (like input values or checkboxes).
- **Best Practice:** Always use a **stable, unique ID** (e.g., \`item._id\`). Using \`index\` is only safe for static lists that never reorder or filter.`,
    },
    {
      order: 5,
      question: 'What is a pure component?',
      answer: `A **pure component** renders identical output for identical props and state and avoids unnecessary re-renders via shallow comparison.

- **Class:** Extend \`React.PureComponent\`.
- **Function:** Wrap with \`React.memo(MyComponent)\`.

Best suited for presentational or computationally expensive components receiving stable props.`,
    },
    {
      order: 6,
      question: 'Relation between `useMemo()` and `React.memo`.',
      answer: `\`React.memo\` skips re-rendering a child component if its props are shallowly equal (\`Object.is\`), while \`useMemo\` preserves **referential equality** of computed objects/arrays across parent renders.

\`\`\`jsx
function Parent({ items }) {
  // Without useMemo, sortedItems is a new array every render,
  // breaking React.memo on ChildList!
  const sortedItems = useMemo(() => [...items].sort(), [items]);
  return <MemoizedChildList items={sortedItems} />;
}
\`\`\`

Together, \`useMemo\` (or \`useCallback\` for functions) ensures props passed to a \`React.memo\` child don't unnecessarily change references.`,
    },
    {
      order: 7,
      question: 'Differences b/w `useMemo()` and `useCallback()` in React.',
      answer: `- **\`useMemo(() => value, deps)\`:** Caches the **return value** of an expensive calculation between renders.
- **\`useCallback(fn, deps)\`:** Caches the **function reference itself** between renders (equivalent to \`useMemo(() => fn, deps)\`).

\`\`\`jsx
const total = useMemo(() => computeExpensiveTotal(items), [items]);
const handleSelect = useCallback((id) => setSelected(id), []);
\`\`\``,
    },
    {
      order: 8,
      question: 'How to prevent re-renders in React?',
      answer: `- **Colocate State:** Keep state as close as possible to the components that use it so parent trees don't re-render unnecessarily.
- **\`React.memo\` + \`useCallback\` / \`useMemo\`:** Skip child re-renders when props remain unchanged.
- **Split Contexts:** Separate frequently changing state from static values in React Context.
- **Pass \`children\` Prop:** Wrap heavy subtrees as \`children\` so parent state changes don't re-create them.`,
    },
    {
      order: 9,
      question: 'What are render props?',
      answer: `**Render props** is a pattern for sharing stateful logic between components by passing a function prop that returns JSX:

\`\`\`jsx
function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}
    </div>
  );
}

<MouseTracker render={({ x, y }) => <p>Cursor: {x}, {y}</p>} />
\`\`\`

Custom hooks have replaced most render-prop use cases in modern React, though libraries still use them for flexible rendering control.`,
    },
    {
      order: 10,
      question: 'What is the application of lazy loading?',
      answer: `**Lazy loading** splits your JavaScript bundle so heavy routes or components are downloaded only when actually rendered, speeding up initial page load.

\`\`\`jsx
import { lazy, Suspense } from 'react';

const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard'));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AnalyticsDashboard />
    </Suspense>
  );
}
\`\`\``,
    },
    {
      order: 11,
      question: 'What is the benefit of error boundaries?',
      answer: `**Error Boundaries** are React components that catch runtime JavaScript errors anywhere in their child component tree during rendering/lifecycle and display a graceful fallback UI instead of crashing the entire app to a blank screen.

- Implemented using class lifecycle methods \`static getDerivedStateFromError()\` and \`componentDidCatch()\` (or libraries like \`react-error-boundary\`).`,
    },
    {
      order: 12,
      question: 'Can React Hook replace Redux?',
      answer: `For small-to-medium apps, \`useReducer\` + \`useContext\` (or server-state hooks like TanStack Query) can replace Redux cleanly without extra dependencies.

However, **Redux (Redux Toolkit)** still shines in large apps needing:
- Fine-grained selector subscriptions (avoiding Context re-render cascades)
- Time-travel DevTools debugging
- Standardized middleware, RTK Query caching, and predictable cross-feature state.`,
    },
    {
      order: 13,
      question: 'What is Next.js?',
      answer: `**Next.js** is a full-stack React framework built on top of React that provides production capabilities out of the box:

- **SSR & SSG:** Server-Side Rendering and Static Site Generation for SEO and fast initial loads.
- **File-Based Routing & Server Components:** Intuitive directory-based routes and React Server Components.
- **Automatic Code Splitting & Image Optimization**
- **API Routes / Server Actions & Built-in TypeScript Support**`,
    },
    {
      order: 14,
      question: 'SSR and its benefits in React applications.',
      answer: `**SSR (Server-Side Rendering)** renders React components into complete HTML on the server per request before sending it to the browser, then hydrates it into an interactive app.

- **Better SEO:** Search engine crawlers immediately see full HTML content without waiting for client JS execution.
- **Faster First Contentful Paint (FCP):** Users see meaningful content right away, especially on slower devices/networks.
- **Rich Social Previews:** Dynamic Open Graph meta tags work accurately when shared.`,
    },
  ],
}
