# Blog list end-to-end tests — Full Stack Open, exercises 5.17-5.23 and 5.28

Separate npm project with the Playwright end-to-end tests of the blog list
application. Playwright starts both systems under test automatically:

- **backend** (`server.js`): the Express + mongoose + JWT backend of
  [`../..​/part4`](../../part4) loaded as it is, plus one addition — the
  `POST /api/testing/reset` endpoint that the tests use to empty the database
  before every test, exactly as the course material suggests. The database is
  an in-memory MongoDB (`mongodb-memory-server`), so **no external service is
  needed** to run the tests.
- **frontend**: the Vite development server of
  [`../bloglist-frontend`](../bloglist-frontend) on port 5173, which proxies
  `/api` to the backend on port 3001.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm test` | run the end-to-end tests (starts backend + frontend if they are not running) |
| `npm run test:report` | open the HTML report of the last run |

Browsers: only chromium is configured in `playwright.config.js`. Install it
with `npx playwright install chromium`.

## Tests → exercises

| Exercise | Test |
| --- | --- |
| 5.17 | `Login form is shown` — the login form is reachable from the navigation bar (since 5.24 it lives in the `/login` view) |
| 5.18 | `Login > succeeds with correct credentials` / `Login > fails with wrong credentials`; the `beforeEach` empties the database through `/api/testing/reset` and creates the users through `POST /api/users` |
| 5.19 | `When logged in > a new blog can be created` — the created blog appears in the list of blogs |
| 5.20 | `When logged in > a blog can be liked` |
| 5.21 | `When logged in > a blog can be deleted` — the `window.confirm` dialog is accepted in the test |
| 5.22 | `only the user who added the blog sees the delete button` — a second user sees only the like button |
| 5.23 | `blogs are arranged in order according to the likes, most liked first` |
| 5.24 | `after logging in and out the user is directed to the blog list` |
| 5.28 | The scenarios of 5.28 are the reworked versions of the tests above (login success/failure, create, like, delete) and pass against the routed application of 5.24-5.26. The course dropped the sorting test of 5.23 in 5.28; it is kept here because it still passes. |

## Test data

- user `tester` / `salainen` (the main user, the creator of the seeded blogs)
- user `other` / `sekret` (a second user, used by the delete button test)

Both are created in the `beforeEach` of every test, together with the blogs
that the test needs, through the backend API.

## Structure

```
playwright.config.js   chromium project, sequential execution, webServer entries
server.js              test backend: part4 app + /api/testing/reset + in-memory MongoDB
tests/blog_app.spec.js the tests of exercises 5.17-5.23 and 5.28
```

`node_modules/`, `test-results/` and `playwright-report/` are git-ignored.
