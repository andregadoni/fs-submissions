# Phonebook frontend (Full Stack Open part 3)

React frontend for the phonebook application of part 3. The source code is the
frontend built during part 2, adapted to talk to the Express backend in
`../phonebook`.

## Changes made for part 3

- `src/services/persons.js` now uses the relative url `/api/persons`, so the
  same build works both in development and when the backend serves the
  production build (exercise 3.9).
- `vite.config.js` forwards `/api` requests to `http://localhost:3001` during
  development, because in development mode the frontend is not served from the
  same origin as the backend.
- validation errors returned by the backend are shown in the notification
  area (exercise 3.19).

## Running

```bash
npm install
npm run dev     # frontend on http://localhost:5173 (backend must run on 3001)
npm run build   # production build in dist/
```

The production build is copied into the backend repository with
`npm run build:ui` (run it in `../phonebook`), so that the backend can serve
the whole application from a single address.
