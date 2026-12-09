# Blog list frontend — Full Stack Open part 5

React frontend for the bloglist backend of part 4. The dev server proxies
`/api` to `http://localhost:3001`, where the backend of this repository runs.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | start the Vite dev server |
| `npm run build` | production build to `dist/` |
| `npm run preview` | preview the production build |
| `npm test` | run the test suite once with Vitest (jsdom) |
| `npm run lint` | run ESLint (flat config, `eslint:recommended` + `plugin:react/recommended`) |

## Exercise → files

| Exercise | Description | Files |
| --- | --- | --- |
| 5.1 | Login form, `POST /api/login`, token + user in app state; only the login form when no user, user name + blog list otherwise | `src/App.jsx`, `src/components/LoginForm.jsx`, `src/components/Togglable.jsx`, `src/components/Blog.jsx`, `src/components/BlogForm.jsx`, `src/components/Notification.jsx`, `src/services/blogs.js`, `src/services/login.js` |
| 5.2 | Login persisted in `localStorage` under `loggedBlogAppUser`; logout clears it fully | `src/App.jsx` (`useEffect` restore, `handleLogout`) |
| 5.3 | Logged in user can add new blogs (form posts with the token) | `src/App.jsx` (`addBlog`), `src/components/BlogForm.jsx`, `src/services/blogs.js` (`create`) |
| 5.4 | Notification at the top for successes and failures (blog added, failed login, like/delete errors) | `src/components/Notification.jsx`, `src/App.jsx` (`showNotification`) |
| 5.5 | Create-blog form wrapped in `Togglable`, label `new blog`, hidden by default | `src/components/Togglable.jsx`, `src/App.jsx` |
| 5.6 | Blog shows only title + author; clicking the title expands/collapses url, likes and user | `src/components/Blog.jsx` |
| 5.7 | Like button sends `PUT /api/blogs/:id` with all fields and `likes + 1`; notification on the result | `src/components/Blog.jsx`, `src/App.jsx` (`likeBlog`), `src/services/blogs.js` (`update`) |
| 5.8 | Blogs sorted by likes, descending | `src/App.jsx` (`sortedBlogs`) |
| 5.9 | Delete button with `window.confirm`, then `DELETE /api/blogs/:id` with `Authorization: bearer TOKEN` | `src/components/Blog.jsx`, `src/App.jsx` (`deleteBlog`), `src/services/blogs.js` (`remove`) |
| 5.10 | Delete button only when the blog belongs to the logged in user | `src/components/Blog.jsx` (`ownsBlog`) |
| 5.11 | PropTypes: `Togglable.buttonLabel` required string, required funcs/strings on `LoginForm`, `PropTypes.shape` for `Blog` and `Notification` | `src/components/Togglable.jsx`, `src/components/LoginForm.jsx`, `src/components/Blog.jsx`, `src/components/Notification.jsx`, `src/components/BlogForm.jsx` |
| 5.12 | ESLint flat config (`eslint:recommended` + `plugin:react/recommended`; indent 2, single quotes, no semicolons, `eqeqeq`, `react/prop-types` error) with vitest globals declared readonly; `npm run lint` exits 0 | `eslint.config.js`, `package.json` |
| 5.13 | `SimpleBlog` exactly as in the material, plus a rendering test for title, author and likes | `src/components/SimpleBlog.jsx`, `src/components/SimpleBlog.test.jsx` |
| 5.14 | Pressing like twice calls the handler twice | `src/components/SimpleBlog.test.jsx` |
| 5.15 | `Blog` tests: only name + author by default, url/likes visible after a click | `src/components/Blog.test.jsx` |
| 5.16 | Integration test: no logged in user → only the login form, no blogs (`vi.mock` of the services module, `waitFor`) | `src/App.test.jsx`, `src/services/__mocks__/blogs.js` |
| 5.17 | Integration test: user in `localStorage` under `loggedBlogAppUser` → blogs rendered | `src/App.test.jsx` |
| 5.18 | `useField` hook (named export in `src/hooks/index.js`, returns `{ type, value, onChange }`) used by the login form | `src/hooks/index.js`, `src/App.jsx`, `src/components/LoginForm.jsx`, `src/hooks/index.test.js` |
| 5.19 | `useField` gains `reset()`; the blog creation form uses it and clears its fields after submit | `src/hooks/index.js`, `src/components/BlogForm.jsx`, `src/components/BlogForm.test.jsx`, `src/hooks/index.test.js` |
| 5.20 | No `Invalid value for prop reset` warning: `const { reset, ...usernameInput } = username` / `const { reset: resetTitle, ...titleInput } = title` before spreading onto `<input />` | `src/App.jsx`, `src/components/BlogForm.jsx`, `src/components/BlogForm.test.jsx` |
| 5.21 | `useResource` hook returning `[resources, service]` with `getAll()` and `create()`, axios based and unit tested with `vi.mock('axios')`; `App` keeps using `src/services/blogs` so the 5.16/5.17 mocks work | `src/hooks/useResource.js`, `src/hooks/useResource.test.js` |

## Tests

`npm test` runs 18 tests: `SimpleBlog` (2), `Blog` (2), `Togglable` (4),
`Notification` (2), `BlogForm` (2), `App` integration (2), `useField` (2) and
`useResource` (2). `testSetup.js` loads `@testing-library/jest-dom/vitest`,
runs `cleanup()` after every test and clears `localStorage`.
