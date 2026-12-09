# unicafe-redux — Full Stack Open exercises 6.1 & 6.2

A Redux version of the unicafe feedback counter (part 6, Flux architecture and Redux).

## Exercise → file mapping

| Exercise | Description | Files |
| --- | --- | --- |
| **6.1** unicafe revisited, step1 | Reducer handling the store state `{ good, ok, bad }` with the `GOOD`, `OK`, `BAD` and `ZERO` actions, plus its unit tests. Tests verify the reducer is an *immutable* function using the `deep-freeze` library (the state passed to the reducer is frozen before each call, so any mutation would throw). | `src/reducer.js`, `src/reducer.test.js` |
| **6.2** unicafe revisited, step2 | The actual application UI: buttons **Good / Ok / Bad / Zero** and a counter for each kind of feedback, wired to the Redux store with `react-redux`'s `connect()` (`mapStateToProps` for the counts, `dispatch` for the actions). The store is created in `src/store.js` with `createStore(counterReducer)` and an **own logger middleware** (`src/middleware/logger.js`, classic `store => next => action` signature) applied with `applyMiddleware`. `<Provider store={store}>` wraps the app in `src/main.jsx`. | `src/App.jsx`, `src/store.js`, `src/middleware/logger.js`, `src/main.jsx` |

## Project structure

```
src/
├── App.jsx               # Counter UI, connected with connect()
├── main.jsx              # <Provider store={store}> entry point
├── reducer.js            # 6.1 counterReducer
├── reducer.test.js       # 6.1 tests with deep-freeze
├── store.js              # createStore + applyMiddleware(logger)
└── middleware/
    └── logger.js         # own log middleware (logs action type + states)
```

## Running

```bash
npm install
npm run build   # vite build
npm test        # vitest run (jsdom environment)
npm run dev     # vite dev server
```

## Logger middleware

Every dispatched action is logged by the own middleware in `src/middleware/logger.js`:

```
action: GOOD
previous state: { good: 0, ok: 0, bad: 0 }
next state: { good: 1, ok: 0, bad: 0 }
```
