// Exercise 6.10 without redux-thunk: our own middleware turns a
// SHOW_NOTIFICATION action into a CLEAR_NOTIFICATION dispatch after
// `seconds` seconds, and cancels a still pending clear when a new
// notification arrives (so only the latest message gets its full window).
let pendingClear = null

const notificationMiddleware = (store) => (next) => (action) => {
  if (action.type !== 'SHOW_NOTIFICATION') {
    return next(action)
  }

  const result = next(action)

  if (pendingClear !== null) {
    clearTimeout(pendingClear)
    pendingClear = null
  }

  const seconds = action.seconds ?? 5
  pendingClear = setTimeout(() => {
    pendingClear = null
    store.dispatch({ type: 'CLEAR_NOTIFICATION' })
  }, seconds * 1000)

  return result
}

export default notificationMiddleware
