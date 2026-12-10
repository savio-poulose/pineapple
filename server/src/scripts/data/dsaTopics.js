export const dsaLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-4',
  moduleSlug: 'dsa',
  title: 'Data Structures & Algorithms',
  icon: '🧮',
  resources: [
    {
      title: 'Big O Cheatsheet',
      url: 'https://www.bigocheatsheet.com/',
      description: 'Time and space complexity reference for common data structures and sorting algorithms.',
    },
  ],
  videos: [],
  topics: [
    {
      order: 1,
      question: 'Singly Linked List: Advantages, Disadvantages, Applications, Complexity & Implementation',
      answer: `A **Singly Linked List** is a linear data structure where each node stores \`value\` and a \`next\` pointer to the next node in sequence.

**Advantages of Singly Linked Lists:**
- **Dynamic Size:** Easily grows or shrinks at runtime without reallocating a fixed block of memory.
- **Insertion and Deletion:** Inserting or deleting at the head takes \`O(1)\` time by updating pointers.
- **Memory Efficiency:** Allocates memory only as nodes are added, rather than reserving unused capacity upfront.
- **No Wasted Space:** Avoids array resizing copies and over-allocation.

**Disadvantages of Singly Linked Lists:**
- **Random Access:** No direct \`O(1)\` index access; reaching index \`i\` requires traversing from \`head\` in \`O(n)\` time.
- **Memory Overhead:** Every node stores an extra \`next\` pointer alongside its data.
- **Cache Performance:** Non-contiguous memory reduces CPU cache locality compared to arrays.

**Applications:**
- Implementing dynamic stacks, queues, and hash-table separate chaining buckets.
- Undo/redo or step history chains.
- Music and video playlists where items are frequently inserted or removed.

**Time Complexities:**
- **Access:** \`O(n)\` — must traverse from \`head\`.
- **Insertion / Deletion (Beginning):** \`O(1)\` — update \`head\` pointer directly.
- **Insertion / Deletion (End):** \`O(n)\` without a \`tail\` pointer (\`O(1)\` insertion at end if maintaining \`tail\`; deletion still \`O(n)\` to find the previous node).
- **Search:** \`O(n)\` — worst case traverses every node.

**JavaScript Implementation:**
\`\`\`js
class Node {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.size = 0
  }

  prepend(value) {
    const node = new Node(value)
    node.next = this.head
    this.head = node
    if (!this.tail) this.tail = node
    this.size += 1
  }

  append(value) {
    const node = new Node(value)
    if (!this.head) {
      this.head = node
      this.tail = node
    } else {
      this.tail.next = node
      this.tail = node
    }
    this.size += 1
  }

  removeFirst() {
    if (!this.head) return null
    const removed = this.head.value
    this.head = this.head.next
    if (!this.head) this.tail = null
    this.size -= 1
    return removed
  }

  find(value) {
    let curr = this.head
    while (curr) {
      if (curr.value === value) return curr
      curr = curr.next
    }
    return null
  }
}
\`\`\``,
    },
    {
      order: 2,
      question: 'Doubly Linked List: Advantages, Disadvantages, Applications, Complexity & Implementation',
      answer: `A **Doubly Linked List** links each node with both \`prev\` (previous node) and \`next\` (next node) pointers, enabling two-way traversal.

**Advantages of Doubly Linked Lists:**
- **Bidirectional Traversal:** Can walk forward from \`head\` or backward from \`tail\`.
- **Efficient Deletions:** Given a node reference, deletion takes \`O(1)\` because \`node.prev\` is already known.
- **Reverse Iteration:** Directly supports iterating backward without reversing the list.
- **Insertions / Deletions Around Known Nodes:** Can insert before or after any referenced node in \`O(1)\`.

**Disadvantages of Doubly Linked Lists:**
- **Memory Overhead:** Stores two references (\`prev\` and \`next\`) per node instead of one.
- **Complexity:** Requires updating extra pointers on every insert/delete edge case (\`head\`, \`tail\`, single node).

**Applications:**
- Text editor cursor/line buffers supporting forward & backward navigation.
- Browser back/forward navigation history.
- Undo/redo systems and LRU Cache implementations.

**Time Complexities:**
- **Access:** \`O(n)\` — traverse from \`head\` or \`tail\`.
- **Insertion / Deletion (Beginning):** \`O(1)\`
- **Insertion / Deletion (End):** \`O(1)\` when maintaining \`tail\` (both append and pop!).
- **Insertion / Deletion (Specific Position by Index):** \`O(n)\` to reach that position.
- **Search:** \`O(n)\`

**JavaScript Implementation:**
\`\`\`js
class DNode {
  constructor(value) {
    this.value = value
    this.prev = null
    this.next = null
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.size = 0
  }

  append(value) {
    const node = new DNode(value)
    if (!this.head) {
      this.head = node
      this.tail = node
    } else {
      node.prev = this.tail
      this.tail.next = node
      this.tail = node
    }
    this.size += 1
  }

  prepend(value) {
    const node = new DNode(value)
    if (!this.head) {
      this.head = node
      this.tail = node
    } else {
      node.next = this.head
      this.head.prev = node
      this.head = node
    }
    this.size += 1
  }

  removeLast() {
    if (!this.tail) return null
    const removed = this.tail.value
    if (this.head === this.tail) {
      this.head = null
      this.tail = null
    } else {
      this.tail = this.tail.prev
      this.tail.next = null
    }
    this.size -= 1
    return removed
  }
}
\`\`\``,
    },
    {
      order: 3,
      question: 'What is a data structure?',
      answer: `A **data structure** is a specialized format for organizing, storing, and managing data in memory so operations like lookup, insertion, update, and deletion can run efficiently.

**Common Examples:**
- **Arrays:** Contiguous block of memory with \`O(1)\` index access.
\`\`\`js
const numbers = [10, 20, 30, 40, 50]
\`\`\`
- **Linked Lists:** Nodes holding data and pointer(s) for dynamic memory allocation:
\`\`\`text
1 -> 2 -> 3 -> 4 -> 5 -> null
\`\`\`
- **Stacks (LIFO):** Last-In, First-Out (add/remove from the top only):
\`\`\`text
| 30 |  <- top
| 20 |
| 10 |
------
\`\`\`
- **Queues (FIFO):** First-In, First-Out:
\`\`\`text
Front <- 10 <- 20 <- 30 <- Rear
\`\`\`
- **Trees:** Hierarchical parent-child structures:
\`\`\`text
    10
   /  \\
  20  30
 /  \\
40  50
\`\`\`

💡 Choosing the right data structure directly determines how fast and memory-efficient your algorithm is.`,
    },
    {
      order: 4,
      question: 'What is meant by Asymptotic analysis?',
      answer: `**Asymptotic analysis** measures how an algorithm's runtime (time complexity) or memory usage (space complexity) grows as input size \`n\` approaches infinity—ignoring hardware differences and constant factors.

**Three Core Asymptotic Notations:**
1. **Big O Notation (\`O\`):** **Upper bound** (worst-case growth limit). Example: \`O(n^2)\` means runtime grows at most quadratically with \`n\`.
2. **Omega Notation (\`Ω\`):** **Lower bound** (best-case growth guarantee). Example: \`Ω(n log n)\` means runtime grows at least as fast as \`n log n\`.
3. **Theta Notation (\`Θ\`):** **Tight bound** (upper and lower bounds match). Example: \`Θ(n)\` means growth is strictly linear with \`n\`.

**Common Growth Rates (Fastest → Slowest):**
\`O(1)\` < \`O(log n)\` < \`O(n)\` < \`O(n log n)\` < \`O(n^2)\` < \`O(2^n)\` < \`O(n!)\``,
    },
    {
      order: 5,
      question: 'Differentiate linear vs non-linear data structures.',
      answer: `**Linear Data Structures:**
Elements are arranged sequentially one after another; each element (except first/last) has one predecessor and one successor.
- **Examples:** Arrays (\`arr[0]\`, \`arr[1]\`), Linked Lists (\`1 -> 2 -> 3 -> null\`), Stacks, Queues.
- **Traversal:** Single level, straightforward single pass.

**Non-Linear Data Structures:**
Elements are arranged hierarchically or as interconnected networks rather than a single sequence; one node can connect to many nodes.
- **Examples:**
  - **Trees:** Root node branching to children (\`10 -> 20, 30\`).
  - **Graphs:** Vertices connected by edges, possibly forming cycles:
\`\`\`text
A -- B
|    |
C -- D
\`\`\`
- **Traversal:** Requires multi-path strategies like DFS or BFS.

**Key Difference:** Linear structures emphasize sequential order and simpler memory layouts, while non-linear structures model hierarchies and complex relationships.`,
    },
    {
      order: 6,
      question: 'What is a linked list?',
      answer: `A **linked list** is a linear data structure made of **nodes** stored in non-contiguous memory locations. Each node contains:

1. **Data:** The stored value (number, string, object, etc.).
2. **Pointer / Reference (\`next\`):** Reference to the next node in the chain (plus \`prev\` in doubly linked lists). The last node points to \`null\`.

\`\`\`text
  Node 1         Node 2         Node 3
+--------+     +--------+     +--------+
|  Data  |     |  Data  |     |  Data  |
|  Next  | --> |  Next  | --> |  Next  | --> null
+--------+     +--------+     +--------+
\`\`\`

Linked lists trade \`O(1)\` array indexing for flexible dynamic size and \`O(1)\` pointer-based insertions/deletions at known positions.`,
    },
    {
      order: 7,
      question: 'What are the different types of linked lists?',
      answer: `1. **Singly Linked List:** Each node points only to the \`next\` node; ends at \`null\`.
\`\`\`text
1 -> 2 -> 3 -> 4 -> 5 -> null
\`\`\`

2. **Doubly Linked List:** Each node points to both \`next\` and \`prev\`, enabling forward and backward traversal.
\`\`\`text
null <- 1 <-> 2 <-> 3 <-> 4 <-> 5 -> null
\`\`\`

3. **Circular Linked List:** The last node's \`next\` points back to the first node (\`head\`), forming a loop.
\`\`\`text
1 -> 2 -> 3 -> 4 -> 5 -> (back to 1)
\`\`\`

4. **Doubly Circular Linked List:** Each node has \`prev\` and \`next\`, and \`tail.next === head\` while \`head.prev === tail\`.
\`\`\`text
5 <-> 1 <-> 2 <-> 3 <-> 4 <-> 5 (loop)
\`\`\``,
    },
    {
      order: 8,
      question: 'Advantages and drawbacks of Recursion.',
      answer: `**Recursion** is a technique where a function calls itself on a smaller subproblem until hitting a **base case**.

**Advantages:**
- **Simplifies Complex Problems:** Breaks large problems into smaller identical subproblems (e.g., factorial).
- **Clean, Expressive Code:** Mirrors mathematical definitions cleanly.
- **Natural Fit for Trees & Graphs:** Tree/graph traversals are inherently recursive.

\`\`\`js
function factorial(n) {
  if (n <= 1) return 1 // base case
  return n * factorial(n - 1)
}
\`\`\`

**Drawbacks:**
- **Stack Overflow Risk:** Every recursive call pushes a frame onto the call stack; missing a base case or deep recursion crashes with \`RangeError: Maximum call stack size exceeded\`.
- **Memory & Call Overhead:** Function calls and stack frames consume extra memory and CPU compared to iterative loops (and naive recursion like un-memoized Fibonacci repeats work in \`O(2^n)\`).
- **Harder to Trace & Debug:** Deep call chains can be trickier to follow than loops.`,
    },
    {
      order: 9,
      question: 'What is an in-place algorithm?',
      answer: `An **in-place algorithm** transforms input data directly inside its original memory allocation, using only \`O(1)\` (or minimal \`O(log n)\` stack) auxiliary space instead of creating a separate copy of the dataset.

- **In-Place Example (Bubble Sort / Two-Pointer Reverse):** Swaps elements directly within the existing array:
\`\`\`js
function reverseInPlace(arr) {
  let left = 0
  let right = arr.length - 1
  while (left < right) {
    ;[arr[left], arr[right]] = [arr[right], arr[left]]
    left += 1
    right -= 1
  }
  return arr
}
\`\`\`
- **Not In-Place Example (Merge Sort):** Allocates temporary \`O(n)\` arrays while merging halves.`,
    },
    {
      order: 10,
      question: 'What is a stack?',
      answer: `A **Stack** is a linear data structure that follows the **LIFO (Last-In, First-Out)** principle: the most recently added item is the first one removed.

**Core Operations (All \`O(1)\`):**
- \`push(x)\` — Add an item to the top.
- \`pop()\` — Remove and return the top item.
- \`peek()\` / \`top()\` — View the top item without removing it.
- \`isEmpty()\` — Check if empty.

\`\`\`js
class Stack {
  constructor() {
    this.items = []
  }
  push(val) { this.items.push(val) }
  pop() { return this.items.pop() }
  peek() { return this.items[this.items.length - 1] }
  isEmpty() { return this.items.length === 0 }
}
\`\`\`

**Real-World Uses:** Function call stack, undo/redo history, balanced parentheses checking, and DFS traversal.`,
    },
    {
      order: 11,
      question: 'What is a queue?',
      answer: `A **Queue** is a linear data structure following the **FIFO (First-In, First-Out)** principle: elements enter at the **rear** and leave from the **front**.

**Core Operations:**
- \`enqueue(x)\` — Add item to rear (\`O(1)\` with linked list or circular buffer).
- \`dequeue()\` — Remove item from front (\`O(1)\` with linked list or circular buffer; \`O(n)\` if using \`Array.shift()\`).
- \`peek()\` / \`front()\` — View front item (\`O(1)\`).

\`\`\`js
class Queue {
  constructor() {
    this.items = {}
    this.head = 0
    this.tail = 0
  }
  enqueue(val) {
    this.items[this.tail] = val
    this.tail += 1
  }
  dequeue() {
    if (this.head === this.tail) return undefined
    const val = this.items[this.head]
    delete this.items[this.head]
    this.head += 1
    return val
  }
}
\`\`\`

**Real-World Uses:** Task scheduling, print spools, message queues, and Breadth-First Search (BFS).`,
    },
    {
      order: 12,
      question: 'What are the different types of queues?',
      answer: `1. **Simple (Linear) Queue:** Strict FIFO — insertions happen at the rear and deletions at the front.
2. **Circular Queue:** Fixed-size buffer where the last slot wraps around to the first slot (\`(rear + 1) % capacity\`), preventing wasted array space after dequeues.
3. **Double-Ended Queue (Deque):** Allows \`O(1)\` insertion and removal at **both** the front and rear ends (used for sliding window problems).
4. **Priority Queue:** Every element carries a priority; higher-priority elements are dequeued before lower-priority ones regardless of arrival order (typically implemented with a Heap).`,
    },
    {
      order: 13,
      question: 'What is a hashtable?',
      answer: `A **Hash Table (Hash Map)** stores **key-value pairs** and uses a **hash function** to map each key directly to a bucket index in an underlying array, giving **\`O(1)\` average** time for insert, lookup, and delete (\`O(n)\` worst case when many keys collide).

\`\`\`js
// JavaScript built-in hash maps: Map and Set
const scores = new Map()
scores.set('alice', 95)
scores.get('alice') // 95 (O(1) average)
\`\`\`

**How It Works:**
1. Pass \`key\` to a \`hash(key)\` function → integer hash code.
2. Compress index: \`bucketIndex = hashCode % tableCapacity\`.
3. Handle **collisions** when two distinct keys land on the same \`bucketIndex\`.
4. Resize & rehash when the **load factor** (\`size / capacity\`) gets too high (commonly \`> 0.75\`).`,
    },
    {
      order: 14,
      question: 'What are methods of conflict resolution?',
      answer: `When two keys produce the same bucket index in a hash table (**hash collision**), two main strategies resolve it:

1. **Separate Chaining (Open Hashing):**
   - Each array bucket stores a collection (usually a linked list or small array/tree) of all key-value pairs that hashed to that index.
   - Simple to delete and gracefully handles load factors \`> 1\`.

2. **Open Addressing (Closed Hashing):**
   All entries live directly inside the table array itself. On collision, probe for the next empty slot:
   - **Linear Probing:** Check \`index + 1, +2, +3...\` (fast cache locality, suffers from primary clustering).
   - **Quadratic Probing:** Check \`index + 1^2, +2^2, +3^2...\` (reduces primary clustering).
   - **Double Hashing:** Step size is computed by a second hash function \`index + i * hash2(key)\` (best probe distribution).`,
    },
    {
      order: 15,
      question: 'What is a hash function?',
      answer: `A **hash function** is a deterministic function that converts an arbitrary input key (string, number, object) into a fixed-range integer (**hash code / bucket index**).

**Properties of a Good Hash Function:**
- **Deterministic:** Same key must always produce the exact same hash.
- **Uniform Distribution:** Spreads keys evenly across all buckets to minimize collisions.
- **Fast to Compute:** Should run in \`O(1)\` or \`O(keyLength)\` time so hash table operations stay fast.

\`\`\`js
function simpleHash(key, tableSize) {
  let hash = 0
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % tableSize
  }
  return hash
}
\`\`\``,
    },
    {
      order: 16,
      question: 'List the various sorting algorithms.',
      answer: `**Simple Comparison Sorts (\`O(n^2)\` average/worst):**
- **Bubble Sort:** Repeatedly swaps adjacent out-of-order elements (\`O(n)\` best if already sorted).
- **Selection Sort:** Repeatedly selects the minimum element and puts it in place (\`O(n^2)\` always).
- **Insertion Sort:** Inserts each element into its sorted left prefix (\`O(n)\` best, great for tiny/nearly-sorted arrays).

**Efficient Divide-and-Conquer / Tree Sorts (\`O(n log n)\`):**
- **Merge Sort:** Stable, \`O(n log n)\` worst case, \`O(n)\` extra space.
- **Quick Sort:** Fast in-place \`O(n log n)\` average, \`O(n^2)\` worst case if pivot choice is poor.
- **Heap Sort:** In-place \`O(n log n)\` worst case, \`O(1)\` extra space, not stable.

**Non-Comparison Sorts (\`O(n + k)\` / linear for bounded keys):**
- **Counting Sort**, **Radix Sort**, and **Bucket Sort**.`,
    },
    {
      order: 17,
      question: 'What is the most efficient sorting algorithm?',
      answer: `There is **no single "best" sorting algorithm** for every input — efficiency depends on data size, memory limits, and distribution:

- **General Comparison-Based Lower Bound:** Any comparison sort takes at least \`Ω(n log n)\` comparisons in the worst/average case.
- **Best All-Round in Practice:** **Timsort** (hybrid of Merge Sort + Insertion Sort, used in Python & V8's \`Array.prototype.sort\`) gives **\`O(n log n)\` worst case**, \`O(n)\` on partially sorted data, and is **stable**.
- **Fastest In-Place Average:** **Quick Sort** (or **Introsort**, Quick Sort + Heap Sort + Insertion Sort) has tiny constant factors and good cache locality.
- **Guaranteed \`O(n log n)\` + \`O(1)\` Space:** **Heap Sort**.
- **Faster than \`O(n log n)\` (Integers / Fixed Keys):** **Radix Sort** / **Counting Sort** run in linear \`O(n + k)\` time without comparisons.`,
    },
    {
      order: 18,
      question: 'What is meant by online algorithm?',
      answer: `An **online algorithm** processes input **piece by piece in the order it arrives**, without seeing the entire future input upfront—making irrevocable decisions along the way.

- **Examples:**
  - **Insertion Sort:** Can sort numbers one at a time as they stream in.
  - **LRU Cache / Paging Algorithms:** Must decide what to evict before knowing future requests.
  - **Streaming Median (Two Heaps):** Updates the running median on every incoming value.
  - **Greedy Scheduling / Load Balancers:** Assigns incoming requests immediately.
- **Contrast (Offline Algorithm):** Receives the complete dataset before starting (e.g., **Merge Sort**, **Quick Sort**, or **Kruskal's MST**).`,
    },
    {
      order: 19,
      question: 'What is a tree?',
      answer: `A **Tree** is a connected, acyclic **non-linear hierarchical data structure** made of nodes connected by directed parent-child edges.

**Key Terminology:**
- **Root:** Topmost node (has no parent).
- **Parent / Child / Siblings:** Immediate ancestor, descendants, and nodes sharing a parent.
- **Leaf:** A node with zero children.
- **Height / Depth:** Depth is distance from root; Height is longest path from a node down to a leaf.
- **Subtree:** Any node along with all of its descendants.

\`\`\`text
        10   <- Root (Height 2)
       /  \\
      5    20
     / \\     \\
    2   7    30  <- Leaves (2, 7, 30)
\`\`\``,
    },
    {
      order: 20,
      question: 'What are the different types of trees?',
      answer: `1. **General Tree:** Any node can have an unlimited number of children (e.g., DOM tree, file system).
2. **Binary Tree:** Each node has at most **2 children** (\`left\` and \`right\`).
3. **Binary Search Tree (BST):** A binary tree where \`left < node < right\` for every node, giving \`O(log n)\` average search/insert.
4. **Self-Balancing BSTs (AVL Tree, Red-Black Tree):** Automatically rotate nodes on insert/delete to guarantee \`O(log n)\` height.
5. **Heap (Min-Heap / Max-Heap):** Complete binary tree maintaining parent-child order property.
6. **Trie (Prefix Tree):** Stores strings character by character along edges.
7. **B-Tree / B+ Tree:** Multi-way balanced trees optimized for disk blocks and database indexes.`,
    },
    {
      order: 21,
      question: 'How can trees be classified based on structure?',
      answer: `Binary trees are commonly classified structurally into:

1. **Full (Strict) Binary Tree:** Every node has either **0 or 2** children (never just 1).
2. **Complete Binary Tree:** Every level is completely filled except possibly the last level, and all nodes in the last level are packed as far **left** as possible (used for Heaps).
3. **Perfect Binary Tree:** All internal nodes have 2 children and **all leaves sit at the exact same depth** (\`2^h - 1\` total nodes).
4. **Balanced Binary Tree:** For every node, left and right subtree heights differ by at most 1 (e.g., AVL), keeping height \`O(log n)\`.
5. **Degenerate (Skewed) Tree:** Every parent has only 1 child, collapsing performance into a linked list (\`O(n)\` height).`,
    },
    {
      order: 22,
      question: 'Explain tree traversal.',
      answer: `**Tree traversal** means visiting every node in a tree in a systematic order. There are two main families:

**1. Depth-First Search (DFS) — explores deep before backtracking:**
- **In-order (\`Left -> Root -> Right\`):** Visits BST nodes in sorted ascending order.
- **Pre-order (\`Root -> Left -> Right\`):** Useful for copying/serializing a tree structure.
- **Post-order (\`Left -> Right -> Root\`):** Visits children before parent — ideal for deleting nodes or evaluating expression trees.

\`\`\`js
function inorder(node) {
  if (!node) return
  inorder(node.left)
  console.log(node.value)
  inorder(node.right)
}
\`\`\`

**2. Breadth-First Search (BFS / Level-Order):**
Visits nodes level by level from top to bottom using a **Queue**.`,
    },
    {
      order: 23,
      question: 'What is a trie?',
      answer: `A **Trie** (pronounced "try", also called a **Prefix Tree**) is an n-ary tree used to store and search strings efficiently by sharing common prefixes.

**How It Works:**
- Each node represents a single character via a map/array of children plus an \`isEndOfWord\` flag.
- Searching, inserting, or prefix-matching a word of length \`L\` runs in **\`O(L)\`** time—independent of how many total words are stored!

\`\`\`js
class TrieNode {
  constructor() {
    this.children = {}
    this.isEndOfWord = false
  }
}
\`\`\`

**Common Uses:** Autocomplete suggestions, spell checkers, IP routing tables, and dictionary prefix queries.`,
    },
    {
      order: 24,
      question: 'What is a heap?',
      answer: `A **Heap** is a **complete binary tree** that satisfies the **heap property** (almost always stored compactly in an array):

- **Min-Heap:** Every parent node is **\`<=\`** its children (root is always the **minimum**).
- **Max-Heap:** Every parent node is **\`>=\`** its children (root is always the **maximum**).

**Array Index Formulas (0-based):**
- Parent of \`i\`: \`Math.floor((i - 1) / 2)\`
- Left child of \`i\`: \`2 * i + 1\`
- Right child of \`i\`: \`2 * i + 2\`

**Time Complexities:**
- Peek min/max: \`O(1)\`
- Insert (\`heapifyUp\`): \`O(log n)\`
- Extract min/max (\`heapifyDown\`): \`O(log n)\`
- Build heap from array: \`O(n)\``,
    },
    {
      order: 25,
      question: 'What is a priority queue?',
      answer: `A **Priority Queue** is an abstract data type where every element has an associated **priority**, and **\`dequeue()\` always removes the highest-priority (or lowest-value) element first** rather than FIFO order.

- **Best Underlying Structure:** Usually implemented with a **Binary Heap**, giving:
  - \`enqueue(item, priority)\`: \`O(log n)\`
  - \`dequeue()\`: \`O(log n)\`
  - \`peek()\`: \`O(1)\`
- **Applications:** Dijkstra's shortest path algorithm, Prim's MST, A* search, OS CPU task scheduling, and merging \`k\` sorted lists.`,
    },
    {
      order: 26,
      question: 'What is a graph?',
      answer: `A **Graph** \`G = (V, E)\` is a non-linear data structure consisting of a set of **Vertices (nodes)** \`V\` connected by a set of **Edges** \`E\`.

Unlike trees:
- Graphs have no required root node.
- Edges can form **cycles** (loops back to visited vertices).
- Nodes can be disconnected into separate components.

\`\`\`text
(A) --- (B)
 |     / |
 |   /   |
(C) --- (D)
\`\`\`

**Common Uses:** Social networks, road maps/GPS routing, dependency graphs, recommendation engines, and computer networks.`,
    },
    {
      order: 27,
      question: 'What are the types of graphs?',
      answer: `1. **Undirected Graph:** Edges go both ways (\`A -- B\` means you can travel \`A -> B\` and \`B -> A\`).
2. **Directed Graph (Digraph):** Edges have direction (\`A -> B\` does not imply \`B -> A\`).
3. **Weighted vs Unweighted:** Weighted graphs attach a cost/distance/weight to each edge; unweighted treat all edges equally.
4. **Cyclic vs Acyclic:** Cyclic graphs contain at least one path that loops back to its start; **DAGs** (Directed Acyclic Graphs) have directed edges and no cycles (used for topological sorting & build pipelines).
5. **Connected vs Disconnected:** In a connected undirected graph, every vertex is reachable from every other vertex.
6. **Dense vs Sparse:** Dense graphs have edges close to \`|V|^2\`; sparse graphs have edges closer to \`|V|\`.`,
    },
    {
      order: 28,
      question: 'What is meant by pathfinding?',
      answer: `**Pathfinding** is the problem of finding a valid—and usually **shortest or lowest-cost**—route between a start vertex and a goal vertex inside a graph or grid while respecting edge directions, weights, or obstacles.

- Used in GPS navigation, game AI movement, network packet routing, and robotics.`,
    },
    {
      order: 29,
      question: 'What are pathfinding algorithms?',
      answer: `1. **Breadth-First Search (BFS):** Finds the shortest path in **unweighted graphs** (\`O(V + E)\`).
2. **Dijkstra's Algorithm:** Finds shortest paths from a source in graphs with **non-negative edge weights** using a Priority Queue (\`O((V + E) log V)\`).
3. **A* (A-Star) Search:** Extends Dijkstra with a heuristic \`h(n)\` estimating remaining distance to the target, searching much faster in maps/grids.
4. **Bellman-Ford Algorithm:** Handles graphs with **negative edge weights** and detects negative cycles (\`O(V * E)\`).
5. **Floyd-Warshall Algorithm:** Computes all-pairs shortest paths (\`O(V^3)\`).`,
    },
    {
      order: 30,
      question: 'What are the different ways a graph could be represented?',
      answer: `1. **Adjacency List (Most Common):**
   Each vertex stores an array/list of its connected neighbors (and weights if weighted).
   - **Space:** \`O(V + E)\` — ideal for **sparse graphs**.
   - **Check edge \`(u, v)\`:** \`O(degree(u))\`

\`\`\`js
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D'],
  C: ['A', 'D'],
  D: ['B', 'C'],
}
\`\`\`

2. **Adjacency Matrix:**
   A \`V x V\` 2D grid where \`matrix[i][j]\` holds \`1\` (or weight) if edge \`i -> j\` exists, else \`0\`.
   - **Space:** \`O(V^2)\` — ideal for **dense graphs**.
   - **Check edge \`(u, v)\`:** \`O(1)\`

3. **Edge List:** A flat array of \`[u, v, weight]\` pairs (\`O(E)\` space; used by Kruskal's algorithm & Bellman-Ford).`,
    },
    {
      order: 31,
      question: 'What is tree sort?',
      answer: `**Tree Sort** builds a **Binary Search Tree (BST)** by inserting all elements from an array one by one, then performs an **In-order Traversal (\`Left -> Root -> Right\`)** to read the elements out in sorted ascending order.

- **Average Time Complexity:** \`O(n log n)\`
- **Worst-Case Time Complexity:** \`O(n^2)\` on an unbalanced BST (e.g., already sorted input), or \`O(n log n)\` if using a self-balancing BST like an AVL or Red-Black tree.
- **Space Complexity:** \`O(n)\` for storing the tree nodes.`,
    },
    {
      order: 32,
      question: 'What is heap sort?',
      answer: `**Heap Sort** is an **in-place, comparison-based** sorting algorithm that uses a **Max-Heap** (for ascending sort):

1. **Build Max-Heap** from the input array in \`O(n)\` time (so the largest value is at index \`0\`).
2. Repeatedly **swap** the root (\`arr[0]\`) with the last unsorted element, shrink the heap size by 1, and **\`heapifyDown\`** the new root in \`O(log n)\`.

- **Time Complexity:** \`O(n log n)\` in best, average, **and worst** cases.
- **Space Complexity:** \`O(1)\` auxiliary space (strictly in-place).
- **Stability:** Not stable.`,
    },
    {
      order: 33,
      question: 'What is minimum/maximum spanning tree?',
      answer: `A **Spanning Tree** of an undirected, connected graph is a subgraph that connects **all \`V\` vertices** using exactly **\`V - 1\` edges** with **no cycles**.

- **Minimum Spanning Tree (MST):** The spanning tree whose sum of edge weights is **minimum** (used to minimize cable, network, or road construction cost).
- **Maximum Spanning Tree:** The spanning tree whose sum of edge weights is **maximum**.

**Classic MST Algorithms:**
- **Kruskal's Algorithm:** Sorts all edges by weight and greedily adds the smallest edge that doesn't form a cycle (checked via **Disjoint Set / Union-Find**).
- **Prim's Algorithm:** Grows the MST from a starting vertex by always picking the cheapest edge connecting a visited vertex to an unvisited one (using a **Priority Queue**).`,
    },
    {
      order: 34,
      question: 'Explain graph traversal.',
      answer: `**Graph traversal** visits vertices reachable in a graph while tracking a **\`visited\` Set** so cycles don't cause infinite loops.

1. **Breadth-First Search (BFS):**
   - Uses a **Queue** to explore neighbors level by level (closest vertices first).
   - Finds shortest path (fewest edges) in unweighted graphs.
\`\`\`js
function bfs(graph, start) {
  const visited = new Set([start])
  const queue = [start]
  while (queue.length > 0) {
    const node = queue.shift()
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
      }
    }
  }
}
\`\`\`

2. **Depth-First Search (DFS):**
   - Uses **Recursion** or an explicit **Stack** to explore as deep as possible along each branch before backtracking.
   - Used for cycle detection, connected components, and topological sorting.

**Time & Space Complexity (both BFS & DFS):** \`O(V + E)\` time and \`O(V)\` space using an adjacency list.`,
    },
  ],
}
