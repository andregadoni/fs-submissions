import { createStore, combineReducers, applyMiddleware } from 'redux'
import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import notificationReducer, {
  setNotification,
  clearNotification,
} from '../reducers/notificationReducer'
import notificationMiddleware from './notificationMiddleware'

const makeStore = () =>
  createStore(
    combineReducers({ notification: notificationReducer }),
    applyMiddleware(notificationMiddleware)
  )

describe('notificationMiddleware', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  test('dispatches CLEAR_NOTIFICATION the given seconds after SHOW_NOTIFICATION', () => {
    const store = makeStore()

    store.dispatch(setNotification('a message', 5))
    expect(store.getState().notification).toBe('a message')

    vi.advanceTimersByTime(4999)
    expect(store.getState().notification).toBe('a message')

    vi.advanceTimersByTime(1)
    expect(store.getState().notification).toBe('')
  })

  test('uses the seconds carried by the action, defaulting to five', () => {
    const store = makeStore()

    store.dispatch(setNotification('short', 2))
    vi.advanceTimersByTime(1999)
    expect(store.getState().notification).toBe('short')

    vi.advanceTimersByTime(1)
    expect(store.getState().notification).toBe('')

    store.dispatch(setNotification('default window'))
    vi.advanceTimersByTime(4999)
    expect(store.getState().notification).toBe('default window')

    vi.advanceTimersByTime(1)
    expect(store.getState().notification).toBe('')
  })

  test('a new notification cancels the pending clear of the previous one', () => {
    const store = makeStore()

    store.dispatch(setNotification('first', 5))
    vi.advanceTimersByTime(3000)

    store.dispatch(setNotification('second', 5))
    // 6000 ms after the first notification: it must NOT have been cleared
    vi.advanceTimersByTime(3000)
    expect(store.getState().notification).toBe('second')

    // 5000 ms after the second notification it is cleared
    vi.advanceTimersByTime(2000)
    expect(store.getState().notification).toBe('')
  })

  test('other actions pass straight through to the reducers', () => {
    const store = makeStore()

    store.dispatch(setNotification('kept', 5))
    store.dispatch(clearNotification())
    expect(store.getState().notification).toBe('')

    // no timer is left behind that could resurrect a message
    vi.advanceTimersByTime(60000)
    expect(store.getState().notification).toBe('')
  })
})
