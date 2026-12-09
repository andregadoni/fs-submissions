# phonebook

Full Stack Open part 2 phonebook exercises (2.6–2.17), built with Vite + React.

## Run

```bash
npm install
npm run server   # json-server on http://localhost:3001 (db.json)
npm run dev      # Vite dev server
```

## Build

```bash
npm run build
npm run preview
```

## Exercises covered

- 2.6–2.8: add names and numbers to the phonebook (a name cannot be added twice — the final version asks for confirmation to replace the number, see 2.15)
- 2.9: case-insensitive search filter
- 2.10: components extracted (Filter, PersonForm, Persons, Person), state in App
- 2.11: initial data fetched from json-server with axios + useEffect
- 2.12–2.13: numbers saved to backend, communication extracted to `src/services/persons.js`
- 2.14: delete button per person with `window.confirm`
- 2.15: adding an existing name replaces the old number (HTTP PUT) after confirmation
- 2.16: success notification shown for a few seconds
- 2.17: failed operations (e.g. person already removed in another browser) show a distinctly styled error notification
