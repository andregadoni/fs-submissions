# Phonebook backend (Full Stack Open part 3)

Node.js/Express server for the phonebook application of Full Stack Open part 3.
It offers a REST API for phonebook entries and also serves the production build
of the React frontend in `dist/`.

## Online application

> **Deployment status:** the application is configured for deployment to
> Fly.io/Render (see [Deployment](#deployment)), but no instance is currently
> running, because deploying requires an account on one of those services.
> Once deployed, the public url of the application goes here:
>
> `https://<your-app>.fly.dev` / `https://<your-app>.onrender.com`

Local full stack application: <http://localhost:3001/>

## Running

```bash
npm install
npm start        # starts the server on port 3001 (or $PORT)
npm run dev      # same, but restarts the server when a source file changes
npm run lint     # ESLint (exercise 3.22)
```

The database connection is read from the environment variable `MONGODB_URI`
(loaded from a `.env` file, which is never committed):

```
MONGODB_URI=mongodb+srv://fullstack:<password>@cluster0.xxxxx.mongodb.net/phonebook?retryWrites=true&w=majority
```

## API

| Method | Url                  | Function                                   |
| ------ | -------------------- | ------------------------------------------ |
| GET    | `/info`              | time of the request and number of entries  |
| GET    | `/api/persons`       | all phonebook entries                      |
| GET    | `/api/persons/:id`   | a single entry (404 if it does not exist)  |
| POST   | `/api/persons`       | add an entry (400 on validation errors)    |
| PUT    | `/api/persons/:id`   | update the number of an existing entry     |
| DELETE | `/api/persons/:id`   | delete an entry                            |

## Scripts

- `npm run build:ui` – builds the frontend (`../phonebook-frontend`) and copies
  the production build to `dist/` in this directory, so that the backend can
  serve the whole application from one address (exercises 3.11 and 3.21).
- `npm run deploy` – deploys the backend to Fly.io.
- `npm run deploy:full` – builds the frontend and deploys everything.
- `npm run logs:prod` – shows the Fly.io logs.
- `node mongo.js <password> [name number]` – command line tool for adding and
  listing entries (exercise 3.12).

## Deployment

The server listens on `process.env.PORT || 3001`, which is what Fly.io and
Render require.

**Fly.io**

```bash
fly auth login
fly launch --no-deploy   # then set PORT = "3001" in fly.toml [env]
fly deploy
```

**Render**

Create a *web service* pointing at this repository, set the start command to
`npm start` and make sure the `dist` directory is not ignored by git.

## Exercises

- 3.1–3.6: hardcoded phonebook API with `/info`, GET/POST/DELETE and error handling
- 3.7–3.8: morgan logging (tiny + POST body)
- 3.9–3.11: works with the React frontend, `PORT` from the environment, static frontend build
- 3.12: `mongo.js` command line tool
- 3.13–3.18: entries stored in MongoDB, error handler middleware, PUT support, `/info` and `/:id` from the database
- 3.19–3.21: schema validation (name >= 3 chars, phone number format) and full stack build
- 3.22: ESLint configuration
