import { describe, test, expect } from 'vitest'
import store from './store'
import { newAnecdote, voteAnecdote } from './reducers/anecdoteReducer'
import { filterChange } from './reducers/filterReducer'
import { setNotification, clearNotification } from './reducers/notificationReducer'

describe('store (6.9: many reducers combined into one)', () => {
  test('has the combined shape { anecdotes, filter, notification }', () => {
    const state = store.getState()

    expect(Object.keys(state).sort()).toEqual([
      'anecdotes',
      'filter',
      'notification',
    ])
    expect(Array.isArray(state.anecdotes)).toBe(true)
    expect(state.anecdotes.length).toBeGreaterThan(0)
    expect(state.filter).toBe('')
    expect(state.notification).toBe('')
  })

  test('actions from the different reducers reach their own slice', () => {
    store.dispatch(newAnecdote('an anecdote from the store test'))
    store.dispatch(voteAnecdote(1))
    store.dispatch(filterChange('anecdote'))
    store.dispatch(setNotification('a store notification'))
    store.dispatch(clearNotification())

    const state = store.getState()
    expect(state.anecdotes.at(-1)).toEqual({
      content: 'an anecdote from the store test',
      votes: 0,
      id: state.anecdotes.at(-1).id,
    })
    expect(state.anecdotes[0].votes).toBe(1)
    expect(state.filter).toBe('anecdote')
    expect(state.notification).toBe('')
  })
})
