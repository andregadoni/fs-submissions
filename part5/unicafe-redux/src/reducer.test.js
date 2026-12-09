import deepFreeze from 'deep-freeze'
import counterReducer from './reducer'

describe('unicafe reducer', () => {
  const initialState = {
    good: 0,
    ok: 0,
    bad: 0
  }

  test('should return a proper initial state when called with undefined state', () => {
    const action = {
      type: 'DO_NOTHING'
    }

    const newState = counterReducer(undefined, action)
    expect(newState).toEqual(initialState)
  })

  test('good is incremented', () => {
    const action = {
      type: 'GOOD'
    }
    const state = initialState

    deepFreeze(state)
    const newState = counterReducer(state, action)
    expect(newState).toEqual({
      good: 1,
      ok: 0,
      bad: 0
    })
  })

  test('ok is incremented', () => {
    const action = {
      type: 'OK'
    }
    const state = { good: 1, ok: 0, bad: 0 }

    deepFreeze(state)
    const newState = counterReducer(state, action)
    expect(newState).toEqual({
      good: 1,
      ok: 1,
      bad: 0
    })
  })

  test('bad is incremented', () => {
    const action = {
      type: 'BAD'
    }
    const state = { good: 0, ok: 2, bad: 1 }

    deepFreeze(state)
    const newState = counterReducer(state, action)
    expect(newState).toEqual({
      good: 0,
      ok: 2,
      bad: 2
    })
  })

  test('ZERO resets the counters', () => {
    const action = {
      type: 'ZERO'
    }
    const state = { good: 3, ok: 2, bad: 1 }

    deepFreeze(state)
    const newState = counterReducer(state, action)
    expect(newState).toEqual(initialState)
  })

  test('an unknown action returns the unchanged state', () => {
    const action = {
      type: 'SOMETHING_ELSE'
    }
    const state = { good: 5, ok: 4, bad: 2 }

    deepFreeze(state)
    const newState = counterReducer(state, action)
    expect(newState).toEqual(state)
  })

  test('reducers never mutate the previous state (deep-frozen)', () => {
    const state = { good: 0, ok: 0, bad: 0 }

    deepFreeze(state)
    counterReducer(state, { type: 'GOOD' })
    counterReducer(state, { type: 'OK' })
    counterReducer(state, { type: 'BAD' })
    counterReducer(state, { type: 'ZERO' })

    expect(state).toEqual({ good: 0, ok: 0, bad: 0 })
  })
})
