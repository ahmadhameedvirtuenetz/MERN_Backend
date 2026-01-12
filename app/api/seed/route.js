import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Category from '@/models/Category';
import Doc from '@/models/Doc';
import User from '@/models/User';

const initialCategories = [
  {
    name: 'Node.js',
    slug: 'nodejs',
    description: 'Core concepts, modules, async patterns, and runtime essentials',
    icon: 'terminal',
    order: 1,
  },
  {
    name: 'Express.js',
    slug: 'expressjs',
    description: 'Routing, middleware, REST APIs, and application architecture',
    icon: 'server',
    order: 2,
  },
  {
    name: 'MongoDB',
    slug: 'mongodb',
    description: 'Database design, queries, aggregation, and ODM patterns',
    icon: 'database',
    order: 3,
  },
  {
    name: 'Authentication',
    slug: 'authentication',
    description: 'JWT, sessions, encryption, and security best practices',
    icon: 'shield',
    order: 4,
  },
  {
    name: 'API Development',
    slug: 'api-development',
    description: 'RESTful design, validation, error handling, and documentation',
    icon: 'layers',
    order: 5,
  },
  {
    name: 'Deployment',
    slug: 'deployment',
    description: 'CI/CD, containers, cloud platforms, and production setup',
    icon: 'rocket',
    order: 6,
  },
];

const initialDocs = {
  'nodejs': [
    {
      title: 'Introduction to Node.js',
      slug: 'introduction',
      order: 1,
      excerpt: 'Learn what Node.js is and why it\'s perfect for backend development.',
      content: `# Introduction to Node.js

Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript on the server-side, making it possible to build full-stack applications using a single programming language.

## What is Node.js?

Node.js is an open-source, cross-platform runtime environment that executes JavaScript code outside of a web browser. It was created by Ryan Dahl in 2009 and has since become one of the most popular platforms for building server-side applications.

## Key Features

### 1. Asynchronous and Event-Driven

All APIs of Node.js library are asynchronous (non-blocking). A Node.js based server never waits for an API to return data, making it highly efficient.

\`\`\`javascript
const fs = require('fs');

// Asynchronous read
fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

console.log('This runs first!');
\`\`\`

### 2. Single-Threaded but Highly Scalable

Node.js uses a single-threaded model with event looping. The event mechanism helps the server respond in a non-blocking way.

### 3. Fast Execution

Being built on Google Chrome's V8 JavaScript Engine, Node.js library is very fast in code execution.

### 4. No Buffering

Node.js applications never buffer any data. These applications simply output the data in chunks.

## When to Use Node.js

Node.js is ideal for:

- **Real-time applications** - Chat apps, gaming servers, collaborative tools
- **API servers** - RESTful APIs, GraphQL servers
- **Microservices** - Small, independent services
- **Streaming applications** - Video/audio streaming
- **IoT applications** - Internet of Things backends

## Installation

### Using Node Version Manager (Recommended)

\`\`\`bash
# Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install latest LTS version
nvm install --lts

# Verify installation
node --version
npm --version
\`\`\`

### Direct Installation

Download the installer from [nodejs.org](https://nodejs.org) and follow the installation wizard.

## Your First Node.js Application

Create a file called \`app.js\`:

\`\`\`javascript
// Simple HTTP server
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World!');
});

server.listen(port, hostname, () => {
  console.log(\`Server running at http://\${hostname}:\${port}/\`);
});
\`\`\`

Run it with:

\`\`\`bash
node app.js
\`\`\`

## The Node.js Ecosystem

Node.js comes with npm (Node Package Manager), the world's largest software registry with over 1.3 million packages.

\`\`\`bash
# Initialize a new project
npm init -y

# Install a package
npm install express

# Install as dev dependency
npm install --save-dev nodemon
\`\`\`

## Next Steps

Now that you understand the basics of Node.js, let's dive deeper into:

1. **Modules and require()** - Understanding the module system
2. **The Event Loop** - How Node.js handles concurrency
3. **File System Operations** - Working with files and directories
4. **Streams and Buffers** - Handling data efficiently`,
    },
    {
      title: 'Modules and CommonJS',
      slug: 'modules',
      order: 2,
      excerpt: 'Understanding Node.js module system and how to organize your code.',
      content: `# Modules and CommonJS

Modules are the building blocks of Node.js applications. They help you organize code into reusable pieces and maintain a clean project structure.

## What are Modules?

A module is a reusable block of code whose existence does not impact other code. JavaScript did not have this feature natively until ES6, but Node.js has supported it since its inception using CommonJS.

## Types of Modules

### 1. Core Modules

Built-in modules that come with Node.js:

\`\`\`javascript
const fs = require('fs');       // File system
const path = require('path');   // Path utilities
const http = require('http');   // HTTP server/client
const crypto = require('crypto'); // Cryptography
const os = require('os');       // Operating system info
\`\`\`

### 2. Local Modules

Modules you create in your project:

\`\`\`javascript
// math.js
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

module.exports = { add, subtract, multiply, divide };
\`\`\`

\`\`\`javascript
// app.js
const math = require('./math');

console.log(math.add(5, 3));      // 8
console.log(math.multiply(4, 2)); // 8
\`\`\`

### 3. Third-Party Modules

Modules installed via npm:

\`\`\`bash
npm install lodash express mongoose
\`\`\`

\`\`\`javascript
const _ = require('lodash');
const express = require('express');
\`\`\`

## The module.exports Object

### Exporting a Single Function/Class

\`\`\`javascript
// logger.js
class Logger {
  log(message) {
    console.log(\`[\${new Date().toISOString()}] \${message}\`);
  }
  
  error(message) {
    console.error(\`[ERROR] \${message}\`);
  }
}

module.exports = Logger;
\`\`\`

\`\`\`javascript
// app.js
const Logger = require('./logger');
const logger = new Logger();

logger.log('Application started');
\`\`\`

### Exporting Multiple Items

\`\`\`javascript
// utils.js
exports.formatDate = (date) => {
  return date.toLocaleDateString();
};

exports.formatCurrency = (amount) => {
  return \`$\${amount.toFixed(2)}\`;
};

exports.slugify = (text) => {
  return text.toLowerCase().replace(/\\s+/g, '-');
};
\`\`\`

## ES Modules (ESM)

Node.js also supports ES Modules (the standard JavaScript module system):

\`\`\`javascript
// package.json
{
  "type": "module"
}
\`\`\`

\`\`\`javascript
// math.mjs (or .js with "type": "module")
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

export default class Calculator {
  // ...
}
\`\`\`

\`\`\`javascript
// app.mjs
import Calculator, { add, subtract } from './math.mjs';

console.log(add(5, 3));
\`\`\`

## Module Caching

Node.js caches modules after the first time they are loaded. This means:

\`\`\`javascript
// counter.js
let count = 0;

module.exports = {
  increment: () => ++count,
  getCount: () => count
};
\`\`\`

\`\`\`javascript
// app.js
const counter1 = require('./counter');
const counter2 = require('./counter');

counter1.increment();
counter1.increment();

console.log(counter2.getCount()); // 2 - same instance!
\`\`\`

## Best Practices

1. **One module, one purpose** - Keep modules focused
2. **Use destructuring** - Import only what you need
3. **Avoid circular dependencies** - Structure code to prevent them
4. **Use index.js for folders** - Simplify imports

\`\`\`javascript
// models/index.js
module.exports = {
  User: require('./User'),
  Post: require('./Post'),
  Comment: require('./Comment')
};

// app.js
const { User, Post } = require('./models');
\`\`\``,
    },
    {
      title: 'Async Programming',
      slug: 'async-programming',
      order: 3,
      excerpt: 'Master callbacks, promises, and async/await in Node.js.',
      content: `# Async Programming in Node.js

Asynchronous programming is at the heart of Node.js. Understanding it is crucial for building efficient applications.

## Why Async?

Node.js is single-threaded but handles concurrency through an event loop. Async operations don't block the main thread, allowing your application to handle many operations simultaneously.

## Callbacks

The traditional way to handle async operations:

\`\`\`javascript
const fs = require('fs');

fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('File contents:', data);
});
\`\`\`

### Callback Hell

Nested callbacks can become difficult to manage:

\`\`\`javascript
// ❌ Callback Hell
fs.readFile('file1.txt', 'utf8', (err, data1) => {
  fs.readFile('file2.txt', 'utf8', (err, data2) => {
    fs.readFile('file3.txt', 'utf8', (err, data3) => {
      // This is getting messy...
    });
  });
});
\`\`\`

## Promises

Promises provide a cleaner way to handle async operations:

\`\`\`javascript
const fs = require('fs').promises;

fs.readFile('file.txt', 'utf8')
  .then(data => {
    console.log('File contents:', data);
  })
  .catch(err => {
    console.error('Error:', err);
  });
\`\`\`

### Creating Promises

\`\`\`javascript
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function fetchUser(id) {
  return new Promise((resolve, reject) => {
    // Simulate API call
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: 'John Doe' });
      } else {
        reject(new Error('Invalid user ID'));
      }
    }, 1000);
  });
}
\`\`\`

### Promise Chaining

\`\`\`javascript
fetchUser(1)
  .then(user => {
    console.log('User:', user);
    return fetchPosts(user.id);
  })
  .then(posts => {
    console.log('Posts:', posts);
    return fetchComments(posts[0].id);
  })
  .then(comments => {
    console.log('Comments:', comments);
  })
  .catch(err => {
    console.error('Error:', err);
  });
\`\`\`

### Promise.all

Run multiple promises in parallel:

\`\`\`javascript
const promises = [
  fetchUser(1),
  fetchUser(2),
  fetchUser(3)
];

Promise.all(promises)
  .then(users => {
    console.log('All users:', users);
  })
  .catch(err => {
    console.error('One or more failed:', err);
  });
\`\`\`

### Promise.race

Get the result of the first promise to resolve:

\`\`\`javascript
Promise.race([
  fetch('https://api1.example.com/data'),
  fetch('https://api2.example.com/data')
])
  .then(response => response.json())
  .then(data => console.log('Fastest response:', data));
\`\`\`

## Async/Await

The modern, cleanest way to write async code:

\`\`\`javascript
async function main() {
  try {
    const user = await fetchUser(1);
    console.log('User:', user);
    
    const posts = await fetchPosts(user.id);
    console.log('Posts:', posts);
    
    const comments = await fetchComments(posts[0].id);
    console.log('Comments:', comments);
  } catch (err) {
    console.error('Error:', err);
  }
}

main();
\`\`\`

### Parallel Execution with Async/Await

\`\`\`javascript
async function getAllUsers() {
  // These run in parallel, not sequentially!
  const [user1, user2, user3] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3)
  ]);
  
  return { user1, user2, user3 };
}
\`\`\`

### Error Handling Patterns

\`\`\`javascript
// Pattern 1: Try/Catch
async function withTryCatch() {
  try {
    const result = await riskyOperation();
    return result;
  } catch (err) {
    console.error('Failed:', err);
    throw err;
  }
}

// Pattern 2: Catch on await
async function withCatch() {
  const result = await riskyOperation().catch(err => {
    console.error('Failed:', err);
    return null;
  });
  
  if (result === null) {
    // Handle error case
  }
}

// Pattern 3: Error-first tuple (Go-style)
async function safeAsync(promise) {
  try {
    const data = await promise;
    return [null, data];
  } catch (err) {
    return [err, null];
  }
}

// Usage
const [err, user] = await safeAsync(fetchUser(1));
if (err) {
  console.error('Failed to fetch user');
}
\`\`\`

## The Event Loop

Understanding the event loop is key to mastering async Node.js:

\`\`\`javascript
console.log('1 - Start');

setTimeout(() => {
  console.log('2 - Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('3 - Promise');
});

process.nextTick(() => {
  console.log('4 - NextTick');
});

console.log('5 - End');

// Output:
// 1 - Start
// 5 - End
// 4 - NextTick
// 3 - Promise
// 2 - Timeout
\`\`\`

## Best Practices

1. **Always handle errors** - Unhandled promise rejections crash Node.js
2. **Use async/await** - It's more readable than promises
3. **Parallelize when possible** - Use Promise.all for independent operations
4. **Avoid blocking operations** - Use async versions of fs, crypto, etc.`,
    },
  ],
  'expressjs': [
    {
      title: 'Getting Started with Express',
      slug: 'getting-started',
      order: 1,
      excerpt: 'Set up your first Express.js server and understand the basics.',
      content: `# Getting Started with Express.js

Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.

## Installation

\`\`\`bash
# Create a new project
mkdir my-express-app
cd my-express-app
npm init -y

# Install Express
npm install express
\`\`\`

## Your First Express Server

\`\`\`javascript
const express = require('express');
const app = express();
const PORT = 3000;

// Basic route
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// Start server
app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});
\`\`\`

## Understanding Request and Response

### The Request Object (req)

\`\`\`javascript
app.get('/users/:id', (req, res) => {
  // URL parameters
  console.log(req.params.id);      // /users/123 → "123"
  
  // Query strings
  console.log(req.query.sort);     // /users/123?sort=name → "name"
  
  // Headers
  console.log(req.headers['user-agent']);
  
  // HTTP method
  console.log(req.method);         // "GET"
  
  // Full URL
  console.log(req.originalUrl);    // "/users/123?sort=name"
  
  res.json({ id: req.params.id });
});
\`\`\`

### The Response Object (res)

\`\`\`javascript
app.get('/example', (req, res) => {
  // Send text
  res.send('Hello World');
  
  // Send JSON
  res.json({ message: 'Hello' });
  
  // Set status code
  res.status(201).json({ created: true });
  
  // Set headers
  res.set('X-Custom-Header', 'value');
  
  // Redirect
  res.redirect('/new-location');
  
  // Send file
  res.sendFile('/path/to/file.pdf');
  
  // Download file
  res.download('/path/to/file.pdf', 'report.pdf');
});
\`\`\`

## HTTP Methods

\`\`\`javascript
// GET - Retrieve data
app.get('/users', (req, res) => {
  res.json(users);
});

// POST - Create data
app.post('/users', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT - Update entire resource
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  users[id] = req.body;
  res.json(users[id]);
});

// PATCH - Partial update
app.patch('/users/:id', (req, res) => {
  const { id } = req.params;
  users[id] = { ...users[id], ...req.body };
  res.json(users[id]);
});

// DELETE - Remove data
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  delete users[id];
  res.status(204).send();
});
\`\`\`

## Parsing Request Body

\`\`\`javascript
const express = require('express');
const app = express();

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies (form data)
app.use(express.urlencoded({ extended: true }));

app.post('/api/users', (req, res) => {
  console.log(req.body); // { name: 'John', email: 'john@example.com' }
  res.json(req.body);
});
\`\`\`

## Route Parameters

\`\`\`javascript
// Single parameter
app.get('/users/:id', (req, res) => {
  res.json({ userId: req.params.id });
});

// Multiple parameters
app.get('/users/:userId/posts/:postId', (req, res) => {
  res.json({
    userId: req.params.userId,
    postId: req.params.postId
  });
});

// Optional parameters
app.get('/books/:isbn?', (req, res) => {
  if (req.params.isbn) {
    res.json({ book: req.params.isbn });
  } else {
    res.json({ books: 'all' });
  }
});
\`\`\`

## Serving Static Files

\`\`\`javascript
// Serve files from 'public' directory
app.use(express.static('public'));

// With virtual path prefix
app.use('/static', express.static('public'));

// Multiple directories
app.use(express.static('public'));
app.use(express.static('files'));
\`\`\`

## Project Structure

A recommended structure for Express applications:

\`\`\`
my-express-app/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── index.js
│   │   └── userRoutes.js
│   ├── services/
│   │   └── userService.js
│   ├── utils/
│   │   └── helpers.js
│   └── app.js
├── tests/
├── .env
├── .gitignore
├── package.json
└── server.js
\`\`\``,
    },
    {
      title: 'Middleware',
      slug: 'middleware',
      order: 2,
      excerpt: 'Understanding and creating Express middleware.',
      content: `# Express Middleware

Middleware functions are functions that have access to the request object (req), the response object (res), and the next function in the application's request-response cycle.

## How Middleware Works

\`\`\`javascript
const express = require('express');
const app = express();

// Middleware function
const logger = (req, res, next) => {
  console.log(\`\${req.method} \${req.url} - \${new Date().toISOString()}\`);
  next(); // Pass control to the next middleware
};

// Apply middleware globally
app.use(logger);

app.get('/', (req, res) => {
  res.send('Hello World');
});
\`\`\`

## Types of Middleware

### 1. Application-level Middleware

\`\`\`javascript
const app = express();

// Runs for all requests
app.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();
});

// Runs for specific path
app.use('/api', (req, res, next) => {
  console.log('API request');
  next();
});

// Runs for specific path and method
app.get('/users', (req, res, next) => {
  // This is also middleware!
  res.json(users);
});
\`\`\`

### 2. Router-level Middleware

\`\`\`javascript
const router = express.Router();

// Middleware for all routes in this router
router.use((req, res, next) => {
  console.log('Router middleware');
  next();
});

router.get('/profile', (req, res) => {
  res.json({ user: 'profile' });
});

app.use('/user', router);
\`\`\`

### 3. Error-handling Middleware

\`\`\`javascript
// Must have 4 parameters
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});
\`\`\`

### 4. Built-in Middleware

\`\`\`javascript
// Parse JSON
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
\`\`\`

### 5. Third-party Middleware

\`\`\`javascript
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');

app.use(cors());                    // Enable CORS
app.use(helmet());                  // Security headers
app.use(morgan('dev'));             // HTTP request logger
app.use(compression());             // Gzip compression
\`\`\`

## Creating Custom Middleware

### Request Logger

\`\`\`javascript
const requestLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      \`\${req.method} \${req.originalUrl} \${res.statusCode} - \${duration}ms\`
    );
  });
  
  next();
};

app.use(requestLogger);
\`\`\`

### Authentication Middleware

\`\`\`javascript
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

// Protect routes
app.use('/api/protected', authenticate);
\`\`\`

### Rate Limiting

\`\`\`javascript
const rateLimit = (limit, windowMs) => {
  const requests = new Map();
  
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    
    if (!requests.has(ip)) {
      requests.set(ip, []);
    }
    
    const userRequests = requests.get(ip).filter(
      time => now - time < windowMs
    );
    
    if (userRequests.length >= limit) {
      return res.status(429).json({
        message: 'Too many requests, please try again later'
      });
    }
    
    userRequests.push(now);
    requests.set(ip, userRequests);
    next();
  };
};

// 100 requests per 15 minutes
app.use('/api', rateLimit(100, 15 * 60 * 1000));
\`\`\`

## Middleware Order Matters

\`\`\`javascript
// This order is important!
app.use(express.json());           // 1. Parse body first
app.use(morgan('dev'));            // 2. Log requests
app.use(cors());                   // 3. Handle CORS
app.use(helmet());                 // 4. Security headers
app.use('/api', authenticate);     // 5. Auth for API routes
app.use('/api', apiRoutes);        // 6. API routes
app.use(errorHandler);             // 7. Error handler last
\`\`\`

## Conditional Middleware

\`\`\`javascript
const conditionalMiddleware = (condition, middleware) => {
  return (req, res, next) => {
    if (condition(req)) {
      return middleware(req, res, next);
    }
    next();
  };
};

// Only authenticate for non-public routes
app.use(conditionalMiddleware(
  req => !req.path.startsWith('/public'),
  authenticate
));
\`\`\``,
    },
    {
      title: 'Routing',
      slug: 'routing',
      order: 3,
      excerpt: 'Organize your routes with Express Router.',
      content: `# Express Routing

Routing refers to how an application's endpoints (URIs) respond to client requests. Express provides a powerful routing system for organizing your API.

## Basic Routing

\`\`\`javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('GET request to homepage');
});

app.post('/', (req, res) => {
  res.send('POST request to homepage');
});
\`\`\`

## Route Methods

Express supports all HTTP methods:

\`\`\`javascript
app.get('/resource', handler);
app.post('/resource', handler);
app.put('/resource/:id', handler);
app.patch('/resource/:id', handler);
app.delete('/resource/:id', handler);

// Handle all methods
app.all('/secret', (req, res, next) => {
  console.log('Accessing secret section...');
  next();
});
\`\`\`

## Route Paths

\`\`\`javascript
// String patterns
app.get('/about', handler);
app.get('/random.text', handler);

// String patterns with special characters
app.get('/ab?cd', handler);     // acd, abcd
app.get('/ab+cd', handler);     // abcd, abbcd, abbbcd, ...
app.get('/ab*cd', handler);     // abcd, abxcd, abRANDOMcd, ...

// Regular expressions
app.get(/.*fly$/, handler);     // butterfly, dragonfly, ...

// With parameters
app.get('/users/:userId/books/:bookId', (req, res) => {
  res.send(req.params);
});
\`\`\`

## Express Router

The Router class creates modular, mountable route handlers:

\`\`\`javascript
// routes/users.js
const express = require('express');
const router = express.Router();

// Middleware specific to this router
router.use((req, res, next) => {
  console.log('User routes accessed');
  next();
});

// Routes
router.get('/', (req, res) => {
  res.json({ users: [] });
});

router.get('/:id', (req, res) => {
  res.json({ user: req.params.id });
});

router.post('/', (req, res) => {
  res.status(201).json({ user: req.body });
});

router.put('/:id', (req, res) => {
  res.json({ updated: req.params.id });
});

router.delete('/:id', (req, res) => {
  res.status(204).send();
});

module.exports = router;
\`\`\`

\`\`\`javascript
// app.js
const express = require('express');
const userRoutes = require('./routes/users');

const app = express();

app.use(express.json());
app.use('/api/users', userRoutes);
\`\`\`

## Route Organization

### By Feature (Recommended)

\`\`\`
routes/
├── index.js
├── auth.routes.js
├── user.routes.js
├── product.routes.js
└── order.routes.js
\`\`\`

\`\`\`javascript
// routes/index.js
const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const productRoutes = require('./product.routes');
const orderRoutes = require('./order.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);

module.exports = router;
\`\`\`

\`\`\`javascript
// app.js
const routes = require('./routes');
app.use('/api/v1', routes);
\`\`\`

## Route Chaining

\`\`\`javascript
app.route('/book')
  .get((req, res) => {
    res.send('Get a random book');
  })
  .post((req, res) => {
    res.send('Add a book');
  })
  .put((req, res) => {
    res.send('Update the book');
  });
\`\`\`

## Route Parameters

\`\`\`javascript
// Parameter middleware
router.param('userId', async (req, res, next, id) => {
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
});

// Now all routes with :userId have access to req.user
router.get('/:userId', (req, res) => {
  res.json(req.user);
});

router.put('/:userId', (req, res) => {
  // req.user is available here
});
\`\`\`

## API Versioning

\`\`\`javascript
// routes/v1/index.js
const v1Router = express.Router();
v1Router.use('/users', require('./users'));
v1Router.use('/products', require('./products'));

// routes/v2/index.js
const v2Router = express.Router();
v2Router.use('/users', require('./users'));
v2Router.use('/products', require('./products'));

// app.js
app.use('/api/v1', require('./routes/v1'));
app.use('/api/v2', require('./routes/v2'));
\`\`\`

## Controller Pattern

Separate route definitions from business logic:

\`\`\`javascript
// controllers/userController.js
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};

exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};
\`\`\`

\`\`\`javascript
// routes/users.js
const { getAllUsers, getUser } = require('../controllers/userController');

router.get('/', getAllUsers);
router.get('/:id', getUser);
\`\`\``,
    },
  ],
  'mongodb': [
    {
      title: 'Introduction to MongoDB',
      slug: 'introduction',
      order: 1,
      excerpt: 'Understanding MongoDB and NoSQL databases.',
      content: `# Introduction to MongoDB

MongoDB is a document-oriented NoSQL database that provides high performance, high availability, and easy scalability.

## What is MongoDB?

MongoDB stores data in flexible, JSON-like documents called BSON (Binary JSON). Unlike traditional SQL databases, MongoDB doesn't require a predefined schema.

## Key Concepts

### Documents

The basic unit of data in MongoDB:

\`\`\`javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "country": "USA"
  },
  "hobbies": ["reading", "gaming", "coding"],
  "createdAt": ISODate("2024-01-15T10:30:00Z")
}
\`\`\`

### Collections

A grouping of documents, similar to tables in SQL:

- users
- products
- orders
- posts

### Database

A container for collections:

\`\`\`javascript
// Switch to or create database
use myapp

// Show collections
show collections
\`\`\`

## MongoDB vs SQL

| SQL | MongoDB |
|-----|---------|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Index | Index |
| JOIN | Embedded documents / $lookup |

## Installation

### Using MongoDB Atlas (Cloud)

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string

### Local Installation

\`\`\`bash
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
\`\`\`

## Basic Operations (MongoDB Shell)

\`\`\`javascript
// Insert one document
db.users.insertOne({
  name: "John",
  email: "john@example.com"
})

// Insert multiple documents
db.users.insertMany([
  { name: "Jane", email: "jane@example.com" },
  { name: "Bob", email: "bob@example.com" }
])

// Find all documents
db.users.find()

// Find with filter
db.users.find({ name: "John" })

// Find one document
db.users.findOne({ email: "john@example.com" })

// Update one document
db.users.updateOne(
  { name: "John" },
  { $set: { age: 30 } }
)

// Delete one document
db.users.deleteOne({ name: "John" })
\`\`\`

## Connecting from Node.js

\`\`\`javascript
const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('myapp');
    const users = db.collection('users');
    
    // Insert
    const result = await users.insertOne({
      name: 'John',
      email: 'john@example.com'
    });
    
    console.log('Inserted:', result.insertedId);
    
    // Find
    const user = await users.findOne({ name: 'John' });
    console.log('Found:', user);
    
  } finally {
    await client.close();
  }
}

main().catch(console.error);
\`\`\`

## Data Types

MongoDB supports various data types:

\`\`\`javascript
{
  // String
  "name": "John Doe",
  
  // Number (int32, int64, double)
  "age": 30,
  "salary": 75000.50,
  
  // Boolean
  "isActive": true,
  
  // Date
  "createdAt": new Date(),
  
  // Array
  "tags": ["nodejs", "mongodb", "express"],
  
  // Embedded Document
  "address": {
    "city": "New York",
    "zip": "10001"
  },
  
  // ObjectId
  "_id": ObjectId(),
  
  // Null
  "deletedAt": null
}
\`\`\`

## Why Choose MongoDB?

1. **Flexible Schema** - Easy to iterate and evolve your data model
2. **Horizontal Scaling** - Built-in sharding support
3. **High Performance** - Designed for fast reads and writes
4. **Rich Query Language** - Powerful querying and aggregation
5. **Developer Friendly** - Natural for JavaScript developers`,
    },
    {
      title: 'Mongoose ODM',
      slug: 'mongoose',
      order: 2,
      excerpt: 'Using Mongoose for elegant MongoDB object modeling.',
      content: `# Mongoose ODM

Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides schema validation, middleware, and a clean API for interacting with MongoDB.

## Installation

\`\`\`bash
npm install mongoose
\`\`\`

## Connecting to MongoDB

\`\`\`javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // Options are now mostly handled automatically
    });
    console.log(\`MongoDB Connected: \${conn.connection.host}\`);
  } catch (error) {
    console.error(\`Error: \${error.message}\`);
    process.exit(1);
  }
};

module.exports = connectDB;
\`\`\`

## Defining Schemas

\`\`\`javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\\S+@\\S+\\.\\S+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false  // Don't include in queries by default
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    default: 'user'
  },
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [150, 'Age cannot exceed 150']
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  profile: {
    bio: String,
    avatar: String,
    website: String
  },
  tags: [String],
  friends: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model('User', userSchema);
module.exports = User;
\`\`\`

## CRUD Operations

### Create

\`\`\`javascript
// Create one
const user = await User.create({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123'
});

// Create with new + save
const user = new User({
  name: 'Jane Doe',
  email: 'jane@example.com'
});
await user.save();

// Create many
const users = await User.insertMany([
  { name: 'User 1', email: 'user1@example.com' },
  { name: 'User 2', email: 'user2@example.com' }
]);
\`\`\`

### Read

\`\`\`javascript
// Find all
const users = await User.find();

// Find with filter
const admins = await User.find({ role: 'admin' });

// Find one
const user = await User.findOne({ email: 'john@example.com' });

// Find by ID
const user = await User.findById('507f1f77bcf86cd799439011');

// Query builders
const users = await User.find({ age: { $gte: 18 } })
  .select('name email')
  .sort({ createdAt: -1 })
  .limit(10)
  .skip(0);
\`\`\`

### Update

\`\`\`javascript
// Find and update
const user = await User.findByIdAndUpdate(
  id,
  { name: 'New Name' },
  { new: true, runValidators: true }
);

// Update one
await User.updateOne(
  { email: 'john@example.com' },
  { $set: { isVerified: true } }
);

// Update many
await User.updateMany(
  { isVerified: false },
  { $set: { isVerified: true } }
);
\`\`\`

### Delete

\`\`\`javascript
// Delete one
await User.findByIdAndDelete(id);

// Delete many
await User.deleteMany({ isVerified: false });
\`\`\`

## Middleware (Hooks)

\`\`\`javascript
// Pre-save middleware
userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

// Post-save middleware
userSchema.post('save', function(doc, next) {
  console.log(\`User \${doc.name} has been saved\`);
  next();
});

// Pre-remove middleware
userSchema.pre('remove', async function(next) {
  await Post.deleteMany({ author: this._id });
  next();
});
\`\`\`

## Instance Methods

\`\`\`javascript
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateAuthToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

// Usage
const user = await User.findOne({ email }).select('+password');
const isMatch = await user.comparePassword('password123');
const token = user.generateAuthToken();
\`\`\`

## Static Methods

\`\`\`javascript
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email });
};

userSchema.statics.getAdmins = function() {
  return this.find({ role: 'admin' });
};

// Usage
const user = await User.findByEmail('john@example.com');
const admins = await User.getAdmins();
\`\`\`

## Virtual Properties

\`\`\`javascript
userSchema.virtual('fullName').get(function() {
  return \`\${this.firstName} \${this.lastName}\`;
});

userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'author'
});

// Enable virtuals in JSON
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });
\`\`\`

## Population (Joins)

\`\`\`javascript
// Define reference
const postSchema = new mongoose.Schema({
  title: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

// Populate
const posts = await Post.find()
  .populate('author', 'name email')
  .populate({
    path: 'comments',
    populate: { path: 'author', select: 'name' }
  });
\`\`\``,
    },
  ],
  'authentication': [
    {
      title: 'Authentication Introduction',
      slug: 'introduction',
      order: 1,
      excerpt: 'Understanding authentication concepts and strategies.',
      content: `# Authentication Introduction

Authentication is the process of verifying the identity of a user, device, or system. In web applications, it's crucial for protecting resources and providing personalized experiences.

## Authentication vs Authorization

| Authentication | Authorization |
|----------------|---------------|
| Who are you? | What can you do? |
| Verifies identity | Grants permissions |
| Login process | Access control |
| Comes first | Comes after auth |

## Common Authentication Methods

### 1. Session-Based Authentication

Traditional method using cookies and server-side sessions:

\`\`\`javascript
// Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email });
  if (!user || !await user.comparePassword(password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  // Create session
  req.session.userId = user._id;
  res.json({ message: 'Logged in successfully' });
});

// Protected route
app.get('/profile', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  // User is authenticated
});
\`\`\`

### 2. Token-Based Authentication (JWT)

Stateless authentication using JSON Web Tokens:

\`\`\`javascript
const jwt = require('jsonwebtoken');

// Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email }).select('+password');
  if (!user || !await user.comparePassword(password)) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  // Create token
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.json({ token });
});
\`\`\`

### 3. OAuth 2.0 / Social Login

Third-party authentication (Google, GitHub, etc.)

### 4. API Keys

Simple authentication for APIs

## Security Best Practices

### Password Hashing

Never store plain text passwords:

\`\`\`javascript
const bcrypt = require('bcryptjs');

// Hash password
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

// Verify password
const isMatch = await bcrypt.compare(inputPassword, hashedPassword);
\`\`\`

### HTTPS

Always use HTTPS in production to encrypt data in transit.

### Rate Limiting

Prevent brute force attacks:

\`\`\`javascript
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: 'Too many login attempts, please try again later'
});

app.post('/login', loginLimiter, loginHandler);
\`\`\`

### Secure Headers

Use helmet for security headers:

\`\`\`javascript
const helmet = require('helmet');
app.use(helmet());
\`\`\`

## Implementing JWT Authentication

\`\`\`javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = { protect };
\`\`\`

\`\`\`javascript
// routes/protected.js
const { protect } = require('../middleware/auth');

router.get('/profile', protect, (req, res) => {
  res.json({ user: req.user });
});
\`\`\`

## Token Refresh Strategy

\`\`\`javascript
// Generate tokens
const generateTokens = (userId) => {
  const accessToken = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { id: userId },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
};

// Refresh endpoint
app.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const tokens = generateTokens(decoded.id);
    res.json(tokens);
  } catch (err) {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
});
\`\`\``,
    },
  ],
  'api-development': [
    {
      title: 'REST API Principles',
      slug: 'rest-principles',
      order: 1,
      excerpt: 'Design clean and consistent RESTful APIs.',
      content: `# REST API Principles

REST (Representational State Transfer) is an architectural style for designing networked applications. Understanding REST principles is essential for building clean, scalable APIs.

## Core Principles

### 1. Client-Server Architecture

Separation of concerns between the UI and data storage.

### 2. Statelessness

Each request must contain all information needed to process it:

\`\`\`javascript
// ❌ Stateful - Server remembers user
app.get('/next-page', (req, res) => {
  const page = req.session.currentPage + 1;
  res.json(data[page]);
});

// ✅ Stateless - Client provides all info
app.get('/items', (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  res.json(paginate(data, page, limit));
});
\`\`\`

### 3. Uniform Interface

Consistent resource identification and manipulation:

\`\`\`
GET    /users          # List all users
GET    /users/:id      # Get single user
POST   /users          # Create user
PUT    /users/:id      # Update entire user
PATCH  /users/:id      # Partial update
DELETE /users/:id      # Delete user
\`\`\`

### 4. Resource-Based URLs

Use nouns, not verbs:

\`\`\`
# ❌ Bad
GET  /getUsers
POST /createUser
POST /deleteUser

# ✅ Good
GET    /users
POST   /users
DELETE /users/:id
\`\`\`

## HTTP Methods

| Method | Purpose | Idempotent | Safe |
|--------|---------|------------|------|
| GET | Retrieve | Yes | Yes |
| POST | Create | No | No |
| PUT | Replace | Yes | No |
| PATCH | Update | No | No |
| DELETE | Remove | Yes | No |

## Status Codes

### Success (2xx)

\`\`\`javascript
// 200 OK - Successful request
res.status(200).json({ users });

// 201 Created - Resource created
res.status(201).json({ user: newUser });

// 204 No Content - Successful, no response body
res.status(204).send();
\`\`\`

### Client Errors (4xx)

\`\`\`javascript
// 400 Bad Request - Invalid syntax
res.status(400).json({ error: 'Invalid email format' });

// 401 Unauthorized - Not authenticated
res.status(401).json({ error: 'Please log in' });

// 403 Forbidden - Not authorized
res.status(403).json({ error: 'Access denied' });

// 404 Not Found
res.status(404).json({ error: 'User not found' });

// 422 Unprocessable Entity - Validation errors
res.status(422).json({ errors: validationErrors });
\`\`\`

### Server Errors (5xx)

\`\`\`javascript
// 500 Internal Server Error
res.status(500).json({ error: 'Something went wrong' });

// 503 Service Unavailable
res.status(503).json({ error: 'Service temporarily unavailable' });
\`\`\`

## Response Format

Consistent JSON structure:

\`\`\`javascript
// Success response
{
  "success": true,
  "data": {
    "user": {
      "id": "123",
      "name": "John Doe",
      "email": "john@example.com"
    }
  },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z"
  }
}

// Error response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}

// Paginated response
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
\`\`\`

## Query Parameters

\`\`\`javascript
// Pagination
GET /users?page=2&limit=20

// Sorting
GET /users?sort=createdAt&order=desc

// Filtering
GET /users?role=admin&isActive=true

// Field selection
GET /users?fields=name,email

// Search
GET /users?search=john
\`\`\`

## Implementation Example

\`\`\`javascript
// controllers/userController.js
exports.getUsers = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = 'createdAt',
      order = 'desc',
      search,
      role
    } = req.query;

    // Build query
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) query.role = role;

    // Execute query with pagination
    const users = await User.find(query)
      .sort({ [sort]: order === 'desc' ? -1 : 1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      data: users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: error.message }
    });
  }
};
\`\`\`

## Versioning

\`\`\`javascript
// URL versioning (recommended)
app.use('/api/v1', v1Routes);
app.use('/api/v2', v2Routes);

// Header versioning
app.use((req, res, next) => {
  const version = req.headers['api-version'] || 'v1';
  req.apiVersion = version;
  next();
});
\`\`\`

## HATEOAS (Hypermedia)

Include links for navigation:

\`\`\`json
{
  "data": {
    "id": "123",
    "name": "John"
  },
  "links": {
    "self": "/users/123",
    "posts": "/users/123/posts",
    "followers": "/users/123/followers"
  }
}
\`\`\``,
    },
  ],
  'deployment': [
    {
      title: 'Deployment Introduction',
      slug: 'introduction',
      order: 1,
      excerpt: 'Preparing your Node.js application for production.',
      content: `# Deployment Introduction

Deploying a Node.js application involves several steps to ensure your app runs reliably in production.

## Production Checklist

### 1. Environment Variables

Never commit sensitive data:

\`\`\`javascript
// .env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-super-secret-key
\`\`\`

\`\`\`javascript
// config.js
module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  isProduction: process.env.NODE_ENV === 'production'
};
\`\`\`

### 2. Error Handling

\`\`\`javascript
// Don't expose error details in production
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  res.status(err.statusCode || 500).json({
    success: false,
    error: {
      message: process.env.NODE_ENV === 'production'
        ? 'Something went wrong'
        : err.message
    }
  });
});
\`\`\`

### 3. Security

\`\`\`javascript
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');

// Security headers
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));

// Prevent NoSQL injection
app.use(mongoSanitize());
\`\`\`

### 4. Logging

\`\`\`javascript
const morgan = require('morgan');
const winston = require('winston');

// HTTP request logging
app.use(morgan('combined'));

// Application logging
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
\`\`\`

## Deployment Platforms

### Vercel

Perfect for Next.js and serverless Node.js:

\`\`\`json
// vercel.json
{
  "version": 2,
  "builds": [
    { "src": "app.js", "use": "@vercel/node" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "app.js" }
  ]
}
\`\`\`

### Railway

Easy deployment with built-in database support.

### Render

Free tier available with automatic deploys.

### DigitalOcean App Platform

Managed infrastructure with auto-scaling.

## Docker Deployment

\`\`\`dockerfile
# Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["node", "app.js"]
\`\`\`

\`\`\`yaml
# docker-compose.yml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/myapp
    depends_on:
      - mongo
  
  mongo:
    image: mongo:7
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
\`\`\`

## Process Management

Use PM2 for production:

\`\`\`bash
npm install pm2 -g

# Start app
pm2 start app.js -i max

# Monitor
pm2 monit

# Logs
pm2 logs

# Restart
pm2 restart all
\`\`\`

\`\`\`javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'my-app',
    script: 'app.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development'
    },
    env_production: {
      NODE_ENV: 'production'
    }
  }]
};
\`\`\`

## Health Checks

\`\`\`javascript
// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    // Check database connection
    await mongoose.connection.db.admin().ping();
    
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});
\`\`\`

## CI/CD Pipeline

\`\`\`yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Deploy to production
        run: npm run deploy
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
\`\`\``,
    },
  ],
};

export async function POST(request) {
  try {
    await dbConnect();
    
    // Check if already seeded
    const existingCategories = await Category.countDocuments();
    if (existingCategories > 0) {
      return NextResponse.json({
        success: false,
        message: 'Database already seeded. Delete existing data first.'
      }, { status: 400 });
    }
    
    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin'
      });
    }
    
    // Create categories
    const createdCategories = {};
    for (const cat of initialCategories) {
      const category = await Category.create(cat);
      createdCategories[cat.slug] = category;
    }
    
    // Create docs
    for (const [categorySlug, docs] of Object.entries(initialDocs)) {
      const category = createdCategories[categorySlug];
      if (category) {
        for (const doc of docs) {
          await Doc.create({
            ...doc,
            category: category._id
          });
        }
      }
    }
    
    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        categories: Object.keys(createdCategories).length,
        docs: Object.values(initialDocs).flat().length
      }
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
