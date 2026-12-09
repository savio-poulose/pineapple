export const mongodbLibrary = {
  domainSlug: 'mern',
  paperSlug: 'paper-2',
  moduleSlug: 'mongodb',
  title: 'MongoDB',
  icon: '🍃',
  resources: [
    {
      title: 'Roadmap',
      url: 'https://roadmap.sh/mongodb',
      description: 'MongoDB learning path and core concepts.',
    },
    {
      title: 'Introduction to MongoDB',
      url: 'https://www.mongodb.com/docs/manual/introduction/',
      description: 'Official MongoDB manual introduction.',
    },
    {
      title: 'MongoDB Glossary',
      url: 'https://www.mongodb.com/docs/manual/reference/glossary/',
      description: 'Key terminology reference.',
    },
    {
      title: 'MongoDB Cheatsheet (Article)',
      url: 'https://dev.to/burakboduroglu/mongodb-cheat-sheet-1a6a?ref=dailydev',
      description: 'Quick command and query cheatsheet.',
    },
    {
      title: 'Learn X In Y Minutes Where X = MongoDB',
      url: 'https://learnxinyminutes.com/docs/mongodb/',
      description: 'Fast syntax and shell overview.',
    },
  ],
  videos: [
    {
      title: 'MongoDB in 100 Seconds',
      url: 'https://www.youtube.com/watch?v=-bt_y4Loofg',
      videoId: '-bt_y4Loofg',
    },
    {
      title: 'MongoDB Crash Course',
      url: 'https://www.youtube.com/watch?v=ofme2o29ngU',
      videoId: 'ofme2o29ngU',
    },
    {
      title: 'Learn MongoDB in 1 Hour (2023)',
      url: 'https://www.youtube.com/watch?v=c2M-rlkkT5o',
      videoId: 'c2M-rlkkT5o',
    },
  ],
  topics: [
    {
      order: 1,
      question: 'Explain ACID.',
      answer: `**ACID** stands for **Atomicity, Consistency, Isolation, and Durability** — properties that guarantee reliable database transactions even when failures occur.

- **Atomicity (All or Nothing):** A transaction is treated as a single indivisible unit. Either every operation succeeds or none take effect (e.g., bank debit + credit).
- **Consistency (Data Remains Valid):** A transaction moves the database from one valid state to another, respecting all rules and constraints (such as unique emails).
- **Isolation (No Interference):** Concurrent transactions execute without interfering with each other until committed.
- **Durability (Survives Failures):** Once committed, changes are permanent and survive crashes or power outages.`,
    },
    {
      order: 2,
      question: 'Explain CAP.',
      answer: `**CAP** stands for **Consistency, Availability, and Partition Tolerance**. The CAP theorem states that a distributed data store can guarantee at most **two** of these three properties simultaneously during a network partition:

- **Consistency:** Every read receives the most recent write across all nodes.
- **Availability:** Every request receives a non-error response from an available node.
- **Partition Tolerance:** The system continues operating despite network communication breakdowns between nodes.

**Common trade-offs:**
- **CA (Consistency + Availability):** Works only if network partitions do not happen.
- **CP (Consistency + Partition Tolerance):** Keeps data consistent across partitions, potentially rejecting or delaying some requests.
- **AP (Availability + Partition Tolerance):** Remains available during partitions, accepting eventual consistency.`,
    },
    {
      order: 3,
      question: 'What is GridFS?',
      answer: `**GridFS** is MongoDB's specification for storing and retrieving files larger than the 16 MB BSON document size limit (such as large images, audio, or videos).

- **How it works:** GridFS splits large files into smaller chunks (typically 255 KB each) and stores them across two collections:
  1. \`fs.files\`: Stores file metadata (filename, content type, chunk size, upload date).
  2. \`fs.chunks\`: Stores the binary data chunks.
- When retrieving a file, GridFS reassembles the chunks back into the original file.`,
    },
    {
      order: 4,
      question: 'What is Sharding?',
      answer: `**Sharding** is a horizontal scaling technique that splits large datasets across multiple servers (**shards**) instead of keeping everything on a single machine.

- **Benefits:** Horizontal scalability by adding more shards, and improved performance through distributed read/write workloads.
- **Shard Key:** A field (or compound fields) that determines how MongoDB partitions and routes documents across shards.`,
    },
    {
      order: 5,
      question: 'What is Replication?',
      answer: `**Replication** maintains identical copies of your data across multiple MongoDB servers (a **replica set**) for redundancy, high availability, and read scaling.

- **Primary Server:** Receives all write operations.
- **Secondary Servers:** Replicate data from the primary. If the primary goes down, a secondary can take over automatically via failover; secondaries can also serve read queries to distribute load.`,
    },
    {
      order: 6,
      question: 'Differentiate Sharding and Replication.',
      answer: `- **Replication:** Focuses on **high availability and redundancy** by keeping complete copies of the same data on multiple servers (Primary + Secondaries).
- **Sharding:** Focuses on **horizontal scalability and workload distribution** by partitioning a large dataset so each shard holds only a subset of the data.
- **Together:** Production clusters commonly combine both — each shard is itself a replica set so partitioned data is also highly available.`,
    },
    {
      order: 7,
      question: 'What is voting?',
      answer: `In a MongoDB **replica set**, **voting** is the election mechanism members use to choose a new primary server when the current primary becomes unreachable.

- Each voting member casts a vote, and the candidate securing a majority becomes the new primary.
- **Arbiter:** A lightweight member that holds **no data** but participates with a single vote solely to break ties when there is an even number of data-bearing members.`,
    },
    {
      order: 8,
      question: 'What is journaling?',
      answer: `**Journaling** provides write durability in MongoDB using a write-ahead log (journal files on disk).

- Before applying changes to the main data files, MongoDB records write operations sequentially in the journal.
- If the server crashes unexpectedly before changes flush to data files, MongoDB replays the journal on restart to recover committed writes without data loss or corruption.`,
    },
    {
      order: 9,
      question: 'What is indexing?',
      answer: `**Indexing** speeds up queries by storing a sorted data structure (like a book's index) of specific field values so MongoDB can jump directly to matching documents instead of scanning the entire collection.

\`\`\`js
db.collection.createIndex({ name: 1 }); // 1 = ascending, -1 = descending
\`\`\`

Index frequently queried fields, while avoiding excessive indexes that add overhead to inserts and updates.`,
    },
    {
      order: 10,
      question: 'What are the different types of indexes?',
      answer: `- **Single Field Index:** Index on one field.
\`\`\`js
db.collection.createIndex({ email: 1 });
\`\`\`
- **Compound Index:** Index on multiple fields together for multi-field queries.
\`\`\`js
db.collection.createIndex({ firstName: 1, lastName: 1 });
\`\`\`
- **Text Index:** Supports full-text search on string fields.
\`\`\`js
db.collection.createIndex({ description: "text" });
\`\`\`
- **Geospatial Index:** Optimizes location-based queries (\`"2dsphere"\`).
\`\`\`js
db.collection.createIndex({ location: "2dsphere" });
\`\`\`
- **Hashed Index:** Hashes field values to distribute documents evenly across shards.
\`\`\`js
db.collection.createIndex({ user_id: "hashed" });
\`\`\`
- **Unique Index:** Prevents duplicate values for the indexed field(s).
\`\`\`js
db.collection.createIndex({ username: 1 }, { unique: true });
\`\`\``,
    },
    {
      order: 11,
      question: 'Explain TTL Index.',
      answer: `A **TTL (Time-To-Live) index** automatically deletes documents from a collection after a specified number of seconds relative to a date field — ideal for sessions, logs, or temporary tokens.

\`\`\`js
// Automatically expire documents 24 hours (86400s) after sessionExpiration
db.collection.createIndex({ sessionExpiration: 1 }, { expireAfterSeconds: 86400 });
\`\`\``,
    },
    {
      order: 12,
      question: 'What is normalization?',
      answer: `**Normalization** organizes data across separate collections using references to minimize duplication and improve data consistency.

- **Example:** Instead of repeating an author's details inside every book document, store books with an \`authorId\` referencing a separate \`authors\` collection.
- **Trade-off:** Reduces redundancy and makes single-source updates easy, but requires multiple queries or \`$lookup\` joins to assemble related data.`,
    },
    {
      order: 13,
      question: 'What are the benefits and drawbacks of denormalization?',
      answer: `**Denormalization** intentionally embeds or duplicates related data into documents to optimize read performance.

- **Benefits:** Faster queries (fewer joins/\`$lookup\`s), simpler read logic, and lower query load.
- **Drawbacks:** Data redundancy, higher storage usage, and more complex updates to keep duplicated fields consistent across documents.`,
    },
    {
      order: 14,
      question: 'What is a transaction?',
      answer: `A **transaction** in MongoDB executes multiple read/write operations across documents or collections as a single atomic unit adhering to **ACID** properties — either all operations commit together or all are rolled back on failure.

\`\`\`js
const session = client.startSession();
session.startTransaction();
try {
  await collection1.updateOne({ _id: 123 }, { $set: { balance: 100 } }, { session });
  await collection2.updateOne({ _id: 456 }, { $set: { balance: 200 } }, { session });
  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
} finally {
  session.endSession();
}
\`\`\``,
    },
    {
      order: 15,
      question: 'How to accomplish pagination?',
      answer: `Basic pagination in MongoDB uses \`.skip()\` and \`.limit()\` (often paired with \`.sort()\`):

\`\`\`js
const page = 2;
const postsPerPage = 10;
const skipCount = (page - 1) * postsPerPage;

db.posts.find().sort({ date: -1 }).skip(skipCount).limit(postsPerPage);
\`\`\`

💡 Tip: For very large collections, large \`skip()\` offsets become slow; cursor-based pagination (filtering by \`_id > lastSeenId\`) scales much better.`,
    },
    {
      order: 16,
      question: 'What are capped collections?',
      answer: `**Capped collections** are fixed-size collections that work like a circular buffer in insertion order — once the maximum byte size or document count is reached, the oldest documents are automatically overwritten by new inserts.

\`\`\`js
db.createCollection("myCappedCollection", {
  capped: true,
  size: 100000,
  max: 1000,
});
\`\`\`

Useful for high-throughput logging or rolling event windows (documents cannot grow in size on update or be individually deleted).`,
    },
    {
      order: 17,
      question: 'Explain bulkWrite.',
      answer: `\`bulkWrite()\` executes multiple write operations (\`insertOne\`, \`updateOne\`, \`deleteOne\`, etc.) in a single batch request, reducing network round trips and improving throughput.

\`\`\`js
const operations = [
  { updateOne: { filter: { _id: 1 }, update: { $set: { price: 29.99 } } } },
  { updateOne: { filter: { _id: 2 }, update: { $set: { price: 19.99 } } } },
  { insertOne: { document: { _id: 3, name: "New Product", price: 39.99 } } },
];

db.collection.bulkWrite(operations);
\`\`\``,
    },
    {
      order: 18,
      question: 'What is aggregation?',
      videoUrl: 'https://www.youtube.com/watch?v=Kk6Er0c7srU',
      answer: `**Aggregation** processes and transforms documents in a collection to compute summaries, analytics, and reshaped outputs (similar to \`GROUP BY\` and joins in SQL).

Common operations include filtering records, grouping by category, summing totals, calculating averages, and finding min/max values.`,
    },
    {
      order: 19,
      question: 'List and explain aggregation pipelines.',
      answer: `An **aggregation pipeline** passes documents through an ordered sequence of stages:

- **\`$match\`:** Filters documents matching criteria (best placed early).
- **\`$group\`:** Groups documents by a key and computes accumulators (\`$sum\`, \`$avg\`).
- **\`$sort\`:** Orders documents ascending (\`1\`) or descending (\`-1\`).
- **\`$project\`:** Includes, excludes, or computes output fields.
- **\`$limit\`:** Caps the number of documents passing forward.
- **\`$unwind\`:** Deconstructs an array field into one document per element.
- **\`$lookup\`:** Performs a left outer join with another collection.
- **\`$addFields\`:** Adds new computed fields without dropping existing ones.
- **\`$out\`:** Writes the pipeline output into a collection.`,
    },
    {
      order: 20,
      question: 'What are single purpose aggregators?',
      answer: `Single-purpose aggregation methods perform quick, simple counts or distinct lookups on a single collection without building a full pipeline:

- \`db.collection.estimatedDocumentCount()\`: Fast approximate document count using collection metadata.
- \`db.collection.countDocuments()\`: Exact count matching an optional query filter.
- \`db.collection.distinct(field)\`: Returns an array of unique values for the specified field.`,
    },
    {
      order: 21,
      question: 'What are mongo utility commands?',
      answer: `Command-line tools used for backups, imports/exports, and live server diagnostics:

- \`mongodump\` / \`mongorestore\`: Binary backup and restore of databases/collections.
- \`mongoimport\` / \`mongoexport\`: Import and export JSON or CSV files.
- \`mongostat\`: Real-time operation rate and resource statistics.
- \`mongotop\`: Tracks read/write time spent per collection.
- \`mongofiles\`: CLI tool for managing files stored in GridFS.`,
    },
    {
      order: 22,
      question: 'What is a namespace?',
      answer: `A MongoDB **namespace** uniquely identifies a collection by combining its database name and collection name in the format \`database_name.collection_name\`.

- Examples: \`my_database.users\`, \`orders.orders\`.
- Special internal namespaces include \`system.users\` and \`local.oplog\`.`,
    },
  ],
}
