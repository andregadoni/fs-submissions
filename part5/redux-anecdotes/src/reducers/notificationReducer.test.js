import notificationReducer, {
  setNotification,
  clearNotification,
} from './notificationReducer'
import deepFreeze from 'deep-freeze'

describe('notificationReducer', () => {
  test('returns an empty string as the initial state (6.9)', () => {
    const state = notificationReducer(undefined, { type: 'DO_NOTHING' })
    expect(state).toBe('')
  })

  test('SHOW_NOTIFICATION stores the message (6.10)', () => {
    const state = 'old message'
    deepFreeze(state)
    const newState = notificationReducer(state, setNotification('you voted'))

    expect(newState).toBe('you voted')
    expect(state).toBe('old message')
  })

  test('CLEAR_NOTIFICATION clears the message (6.10)', () => {
    const state = 'a message to clear'
    deepFreeze(state)
    const newState = notificationReducer(state, clearNotification())

    expect(newState).toBe('')
  })

  test('setNotification defaults to a five second window', () => {
    expect(setNotification('hi')).toEqual({
      type: 'SHOW_NOTIFICATION',
      message: 'hi',
      seconds: 5,
    })
    expect(setNotification('hi', 10).seconds).toBe(10)
    expect(clearNotification()).toEqual({ type: 'CLEAR_NOTIFICATION' })
  })
})
