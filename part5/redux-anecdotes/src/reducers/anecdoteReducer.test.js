import anecdoteReducer, { newAnecdote, voteAnecdote } from './anecdoteReducer'
import deepFreeze from 'deep-freeze'

describe('anecdoteReducer', () => {
  const initialState = [
    { content: 'first anecdote', id: 1, votes: 0 },
    { content: 'second anecdote', id: 2, votes: 3 },
  ]

  test('returns the seeded initial state when called with undefined state', () => {
    const state = anecdoteReducer(undefined, { type: 'DO_NOTHING' })

    expect(Array.isArray(state)).toBe(true)
    expect(state.length).toBeGreaterThan(0)
    state.forEach((anecdote) => {
      expect(anecdote).toHaveProperty('content')
      expect(anecdote).toHaveProperty('votes')
      expect(anecdote).toHaveProperty('id')
    })
  })

  test('VOTE increases the votes of the right anecdote (6.3)', () => {
    const action = voteAnecdote(2)
    deepFreeze(initialState)
    const newState = anecdoteReducer(initialState, action)

    expect(newState).toHaveLength(2)
    expect(newState[0]).toEqual(initialState[0])
    expect(newState[1]).toEqual({ ...initialState[1], votes: 4 })
    // immutability: the previous state is untouched
    expect(initialState[1].votes).toBe(3)
    expect(newState).not.toBe(initialState)
  })

  test('VOTE ignores an unknown id', () => {
    deepFreeze(initialState)
    const newState = anecdoteReducer(initialState, voteAnecdote(999))

    expect(newState).toEqual(initialState)
  })

  test('NEW_ANECDOTE appends a new anecdote with zero votes (6.4)', () => {
    const action = newAnecdote('a brand new anecdote')
    deepFreeze(initialState)
    const newState = anecdoteReducer(initialState, action)

    expect(newState).toHaveLength(3)
    expect(newState[2]).toEqual({
      content: 'a brand new anecdote',
      votes: 0,
      id: action.data.id,
    })
    expect(newState.slice(0, 2)).toEqual(initialState)
  })

  test('action creators produce the expected action objects (6.6)', () => {
    const create = newAnecdote('created via action creator')
    expect(create.type).toBe('NEW_ANECDOTE')
    expect(create.data.content).toBe('created via action creator')
    expect(create.data.votes).toBe(0)
    expect(create.data.id).toBeDefined()

    const vote = voteAnecdote(7)
    expect(vote).toEqual({ type: 'VOTE', data: { id: 7 } })
  })
})
