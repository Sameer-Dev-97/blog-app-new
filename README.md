# 📝 The Inkwell — React + Redux Blog Application

A beautiful, fully-featured Blog Post Application built with **React**, **Redux Toolkit**, and **Context API** for state management, styled with **Tailwind CSS**.

---

## 🚀 Features

- 📋 **List all blog posts** with search, sort, and category filtering
- 🔍 **View post details** with reading time, author info, and full content
- ✍️ **Create new posts** with title, categories, and content
- ✏️ **Edit existing posts** with pre-filled form
- 🗑️ **Delete posts** with confirmation dialog
- ❤️ **Like posts** — tracked in global Redux state
- 🌗 **Light / Sepia theme toggle** via Context API
- 🔔 **Toast notifications** for all user actions

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 + Vite |
| Global State | Redux Toolkit |
| Cross-cutting Concerns | React Context API |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Language | JavaScript (JSX) |

---

## 📦 Local Setup

### Prerequisites
- Node.js 18+ and npm 9+

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd blog-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output is in the /dist folder

npm run preview
# Preview the production build locally
```

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx         # Top navigation bar
│   ├── PostCard.jsx       # Card component for post list
│   ├── PostForm.jsx       # Shared form for create/edit
│   └── ToastContainer.jsx # Toast notification UI
├── context/
│   └── ThemeContext.jsx   # Context API: theme + toast state
├── pages/
│   ├── PostList.jsx       # Home / post index page
│   ├── PostDetail.jsx     # Individual post view
│   ├── NewPost.jsx        # Create post page
│   └── EditPost.jsx       # Edit post page
├── store/
│   ├── store.js           # Redux store configuration
│   └── postsSlice.js      # Posts slice (actions + reducers)
├── App.jsx                # Router setup
├── main.jsx               # Entry point
└── index.css              # Global styles + Tailwind directives
```

---

## 🔄 Redux vs Context API Usage

### Redux Toolkit — Global Application State

Redux is used for **blog post data** — the core domain state of the application.

**Why Redux?**
- Posts are accessed and mutated across multiple pages (list, detail, edit)
- Actions like `addPost`, `updatePost`, `deletePost`, `likePost` need to be traceable
- Redux DevTools enable time-travel debugging for all state transitions
- `createSlice` eliminates boilerplate while keeping actions predictable

**Redux handles:**
- `posts[]` array — the source of truth for all blog content
- CRUD actions: `addPost`, `updatePost`, `deletePost`, `likePost`
- Selectors: `selectAllPosts`, `selectPostById`

### Context API — Cross-cutting Concerns

Context API is used for **UI-level state** that cuts across many components but doesn't belong in the domain model.

**Why Context?**
- Lightweight — no reducers or action creators needed
- Perfect for UI preferences like theme mode
- Toast notification queue is ephemeral and UI-only

**Context handles:**
- `theme` — "light" or "sepia" mode toggle
- `toasts[]` — temporary notification queue with auto-dismiss
- `addToast()` / `removeToast()` helpers consumed by any component

---

## ☁️ Deployment Steps (Azure Static Web Apps)

### Option 1: Azure Static Web Apps (Recommended)

```bash
# 1. Build the project
npm run build

# 2. Install Azure Static Web Apps CLI
npm install -g @azure/static-web-apps-cli

# 3. Deploy
swa deploy ./dist --app-name <your-app-name> --env production
```

Or deploy via GitHub Actions:
- Push code to GitHub
- In Azure Portal → Create a resource → Static Web App
- Connect to your GitHub repository
- Set build details: App location = `/`, Output location = `dist`

### Option 2: Azure Storage Static Website

```bash
# 1. Build
npm run build

# 2. In Azure Portal:
# - Create a Storage Account
# - Enable "Static website" under Data management
# - Set index document = index.html, error document = index.html
# - Upload /dist contents to $web container

# 3. Get the public URL from the "Primary endpoint"
```

### Option 3: Azure App Service (Docker)

```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t blog-app .
docker tag blog-app <registry>.azurecr.io/blog-app
docker push <registry>.azurecr.io/blog-app
# Then deploy via Azure App Service → Docker Container
```

---

## 🌐 Public URL

> _Add your deployed URL here after deployment_  
> Example: `https://blog-app.azurestaticapps.net`

---

## 📌 Assumptions

1. **No backend required** — all post data is maintained in Redux store (in-memory). Data resets on page refresh. For persistence, `localStorage` integration can be added to the Redux store.
2. **Authentication not required** — all users can create, edit, delete, and like posts.
3. **Likes are not unique per user** — clicking Like increments the count without tracking individual users.
4. **Author defaults to "You"** for newly created posts; seed data has predefined authors.
5. **Images per post** are not included in scope, matching the provided wireframes.
6. **Single-page application** — uses React Router with `BrowserRouter`. For Azure Static Web Apps, a `staticwebapp.config.json` with route rewrites is recommended for SPA fallback.

### staticwebapp.config.json (for Azure SPA routing)

```json
{
  "routes": [
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ]
}
```
