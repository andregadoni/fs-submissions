// Tiny logger middleware: prints every dispatched action and the state
// that the reducers produced for it.
const logger = (store) => (next) => (action) => {
  console.log('dispatching', action)
  const result = next(action)
  console.log('next state', store.getState())
  return result
}

export default logger
