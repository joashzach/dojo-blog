# The Dojo Blog

A learning project built from scratch with React. Browse blog posts, read their details, create posts, and delete them. React Router handles navigation; JSON Server provides a simple API backed by `data/db.json`.

> **Local-development note:** JSON Server has no authentication, and the app expects its API at `localhost:8000`. Keep it local; don’t expose it as a public service.

## Run locally

You’ll need Node.js and npm; a current Node.js LTS release is recommended.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start JSON Server in one terminal:

   ```bash
   npx json-server@0.17.4 --watch data/db.json --port 8000
   ```

   JSON Server is not a project dependency; `npx` downloads the specified version if needed.

3. Start the React app in another terminal:

   ```bash
   npm start
   ```

   Open [http://localhost:3000](http://localhost:3000). The API is at [http://localhost:8000/blogs](http://localhost:8000/blogs), and changes are saved in `data/db.json`.

## Routes

| Path | Page |
| --- | --- |
| `/` | List all posts |
| `/create` | Create a post |
| `/blogs/:id` | Read or delete a post |
| Other paths | Not-found page |

## Project structure

- `src/index.js` mounts the app with browser routing; `src/App.js` defines routes.
- `src/Home.js` and `src/BlogList.js` show posts; `src/BlogDetails.js` shows and deletes one.
- `src/Create.js` contains the new-post form; `src/useFetch.js` handles cancellable GET requests and loading/error state.
- `data/db.json` stores the sample posts served by JSON Server.

## Scripts

- `npm start` — run the app.
- `npm test -- --watchAll=false` — run tests once.
- `npm run build` — create a production build.
