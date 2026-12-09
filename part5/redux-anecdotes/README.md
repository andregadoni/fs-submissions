# redux-anecdotes — Full Stack Open part 6 (exercises 6.3–6.15)

A React + Redux anecdotes application built with Vite 6, React 18.3.1,
classic `redux` 4.2.1 (`createStore`, `combineReducers`, `applyMiddleware`)
and `react-redux` 8.1.3 (`Provider` + `connect`). No Redux Toolkit, no
`redux-thunk`, no backend — the asynchronous 5-second notification is done
with an **own middleware** using `setTimeout`.

## Running

```bash
npm install
npm run build   # vite build
npm test        # vitest run (jsdom, globals)
npm run dev     # vite dev server
```

## Exercise → file mapping

| Exercise | Requirement | Where it lives |
| --- | --- | --- |
| 6.3 | voting stored in the Redux store, immutable `VOTE` | `src/reducers/anecdoteReducer.js` (state + `case 'VOTE'`), `src/components/AnecdoteList.jsx` |
| 6.4 | adding anecdotes from an uncontrolled form, `NEW_ANECDOTE` | `src/reducers/anecdoteReducer.js`, `src/components/AnecdoteForm.jsx` |
| 6.5 | anecdotes ordered by votes, descending | `anecdotesToShow` selector in `src/components/AnecdoteList.jsx` |
| 6.6 | action creators in the reducer module | `newAnecdote`, `voteAnecdote` in `src/reducers/anecdoteReducer.js` |
| 6.7 | all create logic in `AnecdoteForm` | `src/components/AnecdoteForm.jsx` |
| 6.8 | all voting logic in `AnecdoteList`, `App` only composes `<h2>Anecdotes</h2>`, `AnecdoteList`, `AnecdoteForm` | `src/components/AnecdoteList.jsx`, `src/App.jsx` (later steps add `Notification` and `Filter`) |
| 6.9 | `notificationReducer` (message, initial `''`), `filterReducer` (initial `''`), `combineReducers({ anecdotes, filter, notification })` | `src/reducers/notificationReducer.js`, `src/reducers/filterReducer.js`, `src/store.js` |
| 6.10 | `setNotification` / `clearNotification`, message shown for 5 s after voting or creating | action creators in `src/reducers/notificationReducer.js`, dispatched from `AnecdoteList` / `AnecdoteForm`, timer in `src/middleware/notificationMiddleware.js` |
| 6.11 | `Filter` input, case-insensitive substring filtering | `src/components/Filter.jsx`, `anecdotesToShow` selector in `src/components/AnecdoteList.jsx` |
| 6.12 | `AnecdoteList` reads the store with `connect` | `src/components/AnecdoteList.jsx` |
| 6.13 | `Filter` and `AnecdoteForm` use `connect` | `src/components/Filter.jsx`, `src/components/AnecdoteForm.jsx` |
| 6.14 | voting works again, `Notification` uses `connect`, `App` simplified (no store prop) | `src/components/Notification.jsx`, `src/App.jsx`, `src/main.jsx` (`Provider`) |
| 6.15 | `AnecdoteList` receives a single state-derived prop (`anecdotesToShow`) built in `mapStateToProps` | `src/components/AnecdoteList.jsx` |

## Own middleware (replaces redux-thunk)

| File | Purpose |
| --- | --- |
| `src/middleware/notificationMiddleware.js` | classic `store => next => action` chain; on `SHOW_NOTIFICATION` it calls `next(action)` and then `setTimeout(() => store.dispatch({ type: 'CLEAR_NOTIFICATION' }), seconds * 1000)`; a new notification cancels the still pending timer so only the latest message gets its full window |
| `src/middleware/logger.js` | tiny logger: `console.log`s every dispatched action and the resulting state |
| `src/store.js` | wires both with `applyMiddleware(logger, notificationMiddleware)` |

`setNotification(message, seconds = 5)` is the action creator used by the
components; the reducer only stores `message` and reacts to
`SHOW_NOTIFICATION` / `CLEAR_NOTIFICATION`.

## Tests (vitest + jsdom, `deep-freeze` for immutability)

- `src/reducers/anecdoteReducer.test.js` — initial state, immutable `VOTE`, `NEW_ANECDOTE`, action creators
- `src/reducers/filterReducer.test.js` — initial state, `SET_FILTER`, action creator
- `src/reducers/notificationReducer.test.js` — initial state, set/clear, `seconds = 5` default
- `src/middleware/notificationMiddleware.test.js` — `vi.useFakeTimers()`: `CLEAR_NOTIFICATION` after the given seconds, default window, cancellation of a pending timer, pass-through of other actions
- `src/store.test.js` — combined state shape and per-slice updates
