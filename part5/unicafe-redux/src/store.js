import { createStore, applyMiddleware } from 'redux'
import counterReducer from './reducer'
import logger from './middleware/logger'

const store = createStore(counterReducer, applyMiddleware(logger))

export default store
