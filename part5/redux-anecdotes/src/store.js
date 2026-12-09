import { createStore, combineReducers, applyMiddleware } from 'redux'
import anecdoteReducer from './reducers/anecdoteReducer'
import filterReducer from './reducers/filterReducer'
import notificationReducer from './reducers/notificationReducer'
import notificationMiddleware from './middleware/notificationMiddleware'
import logger from './middleware/logger'

// Exercise 6.9: one reducer per concern, combined into a single store state
// of the shape { anecdotes, filter, notification }.
const reducer = combineReducers({
  anecdotes: anecdoteReducer,
  filter: filterReducer,
  notification: notificationReducer,
})

// The notification timeout lives in our own middleware (no redux-thunk),
// the logger simply prints every dispatched action and the resulting state.
const store = createStore(
  reducer,
  applyMiddleware(logger, notificationMiddleware)
)

export default store
