import filterReducer, { filterChange } from './filterReducer'
import deepFreeze from 'deep-freeze'

describe('filterReducer', () => {
  test('returns an empty string as the initial state', () => {
    const state = filterReducer(undefined, { type: 'DO_NOTHING' })
    expect(state).toBe('')
  })

  test('SET_FILTER stores the given filter string (6.11)', () => {
    const state = 'anything'
    deepFreeze(state)
    const newState = filterReducer(state, filterChange('pain'))

    expect(newState).toBe('pain')
    expect(state).toBe('anything')
  })

  test('unknown actions leave the filter unchanged', () => {
    const state = 'keep me'
    deepFreeze(state)

    expect(filterReducer(state, { type: 'VOTE', data: { id: 1 } })).toBe(state)
  })

  test('action creator produces the expected action object', () => {
    expect(filterChange('redux')).toEqual({ type: 'SET_FILTER', filter: 'redux' })
  })
})
