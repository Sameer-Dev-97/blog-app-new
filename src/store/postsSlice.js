import { createSlice } from "@reduxjs/toolkit";

const initialPosts = [
  {
    id: "1",
    title: "Getting Started with React: A Modern Guide",
    categories: ["React", "JavaScript"],
    content: `React has transformed the way we think about building user interfaces. At its core, React is a declarative, component-based library for building UIs that makes it painless to create interactive applications.

The concept of components is central to React's design philosophy. Each component is an isolated piece of code responsible for rendering a part of the UI. This encapsulation makes your code easier to test, debug, and reason about.

One of React's most powerful features is its virtual DOM. Instead of updating the actual DOM directly (which is slow), React maintains a virtual representation and efficiently computes the minimum number of changes needed — then applies them all at once.

With hooks introduced in React 16.8, functional components became first-class citizens. useState, useEffect, useContext, and custom hooks give you all the power of class components with cleaner, more reusable code.

Whether you're building a simple landing page or a complex enterprise application, React's ecosystem — with tools like Vite, Redux Toolkit, and React Router — gives you everything you need to ship production-quality software.`,
    likes: 14,
    createdAt: "2025-12-15T10:30:00Z",
    author: "Alex Rivers",
  },
  {
    id: "2",
    title: "Redux Toolkit: Simplifying State Management",
    categories: ["Redux", "React", "State Management"],
    content: `Redux has long been the gold standard for state management in React applications, but its verbosity was a common pain point. Enter Redux Toolkit (RTK) — the official, opinionated toolset for efficient Redux development.

RTK's createSlice API eliminates the need to write action creators and action type constants separately. You define your slice of state, reducers, and actions all in one place. The result is dramatically less boilerplate code.

The createAsyncThunk utility handles asynchronous logic beautifully. It automatically dispatches pending, fulfilled, and rejected action types, making it trivial to track loading states and errors.

RTK Query, included in Redux Toolkit, is a powerful data fetching and caching solution. It generates React hooks for your API endpoints automatically, handling caching, invalidation, and re-fetching out of the box.

Beyond API calls, RTK Query's cache management eliminates the need for much of the complex state management that used to require significant custom code. It represents a paradigm shift in how we think about server state in Redux applications.`,
    likes: 22,
    createdAt: "2025-12-20T14:15:00Z",
    author: "Sam Chen",
  },
  {
    id: "3",
    title: "ES6+ Features Every Developer Must Know",
    categories: ["JavaScript", "ES6", "Web Development"],
    content: `Modern JavaScript has evolved enormously from its humble beginnings. ES6 (ECMAScript 2015) and subsequent releases introduced features that fundamentally changed how we write JavaScript.

Destructuring assignment lets you unpack values from arrays or properties from objects into distinct variables with elegant, concise syntax. Combined with default parameters and rest/spread operators, your function signatures become expressive and self-documenting.

Arrow functions did more than just shorten function syntax — they lexically bind the 'this' context, solving one of JavaScript's most confusing pain points. Template literals with tagged templates open up powerful string interpolation patterns.

Promises and async/await transformed asynchronous programming. Gone are the callback pyramids; in their place are clean, readable asynchronous code that flows like synchronous code but doesn't block the event loop.

ES Modules (import/export) brought proper module support to JavaScript, enabling tree-shaking, better tooling, and cleaner code organization. Today's bundlers like Vite leverage native ESM for lightning-fast development server startup times.`,
    likes: 19,
    createdAt: "2025-12-28T09:00:00Z",
    author: "Jordan Blake",
  },
  {
    id: "4",
    title: "CSS Grid & Flexbox: Layout Superpowers",
    categories: ["Design", "Web Development"],
    content: `For years, CSS layout was an exercise in creative hacking — floats, clearfixes, and table-based layouts were the norm. Flexbox and CSS Grid changed everything, giving us real tools for real layouts.

Flexbox excels at one-dimensional layouts: distributing items along a single axis, whether that's a navigation bar, a card row, or centering content vertically. Its alignment properties — justify-content, align-items, and align-self — give precise control over how items are positioned.

CSS Grid shines for two-dimensional layouts. With named grid areas, you can define your entire page structure visually in CSS, then place elements by name rather than by position. The result is layouts that are both powerful and readable.

The minmax() function and auto-fill/auto-fit keywords enable truly responsive layouts without media queries. A three-column card grid that gracefully collapses to a single column can be achieved in a single line: grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)).

Used together, Flexbox and Grid complement each other perfectly. Grid handles the macro layout; Flexbox handles the micro layout within components. Master both, and you can build virtually any layout design can throw at you.`,
    likes: 31,
    createdAt: "2026-01-05T11:45:00Z",
    author: "Maya Patel",
  },
  {
    id: "5",
    title: "The Art of Clean Code in JavaScript",
    categories: ["JavaScript", "Best Practices", "Engineering"],
    content: `Clean code isn't about being clever — it's about being clear. Code is written once but read many times, often by different people (or yourself, six months later). Every decision you make should optimize for readability and maintainability.

Naming is the first and most important step. Variables, functions, and classes should have names that reveal their intent. If you need a comment to explain what a variable holds, the variable name has failed. 'userData' is better than 'u'; 'calculateTotalPrice' is better than 'calc'.

Functions should do one thing and do it well. The Single Responsibility Principle applies at every level: if a function takes a list of parameters longer than two or three, consider whether it's doing too much. Small, focused functions are easier to test, debug, and compose.

Error handling is not an afterthought. Propagate errors explicitly, use custom error classes for domain-specific failures, and never silently swallow exceptions. A system that fails loudly is far easier to debug than one that fails silently.

Finally, write tests. Not as an obligation, but because they force you to write testable code — which is inherently cleaner. Tests serve as living documentation of how your code is intended to behave, and they give you confidence to refactor without fear.`,
    likes: 27,
    createdAt: "2026-01-12T16:30:00Z",
    author: "Chris Morgan",
  },
];

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    posts: initialPosts,
    likedPostIds: [],
  },
  reducers: {
    addPost: (state, action) => {
      const newPost = {
        id: Date.now().toString(),
        likes: 0,
        createdAt: new Date().toISOString(),
        ...action.payload,
      };
      state.posts.unshift(newPost);
    },

    updatePost: (state, action) => {
      const idx = state.posts.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) {
        state.posts[idx] = { ...state.posts[idx], ...action.payload };
      }
    },

    deletePost: (state, action) => {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
      state.likedPostIds = state.likedPostIds.filter((id) => id !== action.payload);
    },

    toggleLike: (state, action) => {
      const postId = action.payload;
      const post = state.posts.find((p) => p.id === postId);
      if (!post) return;
      const alreadyLiked = state.likedPostIds.includes(postId);
      if (alreadyLiked) {
        post.likes = Math.max(0, post.likes - 1);
        state.likedPostIds = state.likedPostIds.filter((id) => id !== postId);
      } else {
        post.likes += 1;
        state.likedPostIds.push(postId);
      }
    },
  },
});

export const { addPost, updatePost, deletePost, toggleLike } = postsSlice.actions;

export const selectAllPosts = (state) => state.posts.posts;
export const selectPostById = (id) => (state) =>
  state.posts.posts.find((p) => p.id === id);
export const selectLikedPostIds = (state) => state.posts.likedPostIds;

export default postsSlice.reducer;
