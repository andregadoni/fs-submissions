const logger = store => next => action => {
  console.log('action:', action.type)
  console.log('previous state:', store.getState())
  const result = next(action)
  console.log('next state:', store.getState())
  return result
}

export default logger
