# Bloom — Blog Website

A responsive React blog website built with Vite and Tailwind CSS. Blog posts are fetched from JSONPlaceholder.

## Requirements

- Node.js `20.19+` or `22.12+` (the current LTS release is recommended). npm is included with Node.js.
- Internet access is needed to install npm dependencies and fetch posts from JSONPlaceholder.
- No API key, environment variables, or global Vite/Tailwind installation is required. Vite and Tailwind are installed locally from the project dependencies.

## Download and run locally

### 1. Get the project files

Choose one option:

- **Download ZIP:** On the public GitHub repository page, select **Code → Download ZIP**. Extract the ZIP file to a folder on your computer, then open that folder in a terminal or VS Code. Git is not required for this option.
- **Clone with Git:** If Git is installed, open a terminal and run:

  ```bash
  git clone https://github.com/zamanrm/react-vite-blog-website
  cd react-vite-blog-website
  ```

### 2. Install Node.js

Install the current LTS version of [Node.js](https://nodejs.org/), which includes npm. Check that they are available:

```bash
node --version
npm --version
```

### 3. Install dependencies and start the website

From the project folder (the folder containing `package.json`), run:

```bash
npm install
npm run dev
```

Keep the terminal open while using the site. Open the local URL printed by Vite; it is usually:

```text
http://127.0.0.1:5173/
```

To explicitly bind the development server to `127.0.0.1`, use this instead of `npm run dev`:

```bash
npm run dev -- --host 127.0.0.1
```

If port `5173` is already in use, Vite may print a different port. Use the URL shown in the terminal.

To stop the development server, press **Ctrl+C** in the terminal.

### Optional: create and preview a production build

```bash
npm run build
npm run preview
```

Open the preview URL printed by Vite.

## Features

- Lists all posts from `https://jsonplaceholder.typicode.com/posts`
- Search posts by title or description
- Opens a full post at `/posts/:id`
- Shows loading, error, retry, and empty-search states
- Responsive layout with reusable header, footer, and post cards

## Tech stack

- React
- Vite
- Tailwind CSS
- React Router

## Project structure

```text
src/
  components/  # Shared header, footer, cards, and request states
  data/        # Story category presentation data
  pages/       # Home and post details routes
```

## Checks

```bash
npm run lint
npm run build
```
