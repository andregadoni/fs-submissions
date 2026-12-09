// Exercise 6.3 (voting), 6.4 (adding), 6.6 (action creators live here).

const initialState = [
  {
    content: 'If it hurts, do it more often',
    id: 1,
    votes: 0,
  },
  {
    content: 'Adding manpower to a late software project makes it later!',
    id: 2,
    votes: 0,
  },
  {
    content:
      'The first 90 percent of the code accounts for the first 90 percent of the development time... the remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    id: 3,
    votes: 0,
  },
]

// Actions may carry their payload either in `data` (the shape used by the
// course material) or in `payload`; everything else is treated as the body.
const bodyOf = (action) => action.data ?? action.payload ?? action

const idOf = (action) => {
  const body = bodyOf(action)
  return body && typeof body === 'object' ? body.id : body
}

const anecdoteReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'NEW_ANECDOTE':
      return [...state, bodyOf(action)]
    case 'VOTE': {
      const id = idOf(action)
      return state.map((anecdote) =>
        anecdote.id !== id ? anecdote : { ...anecdote, votes: anecdote.votes + 1 }
      )
    }
    default:
      return state
  }
}

const generateId = () => Number((Math.random() * 1000000).toFixed(0))

export const newAnecdote = (content) => {
  return {
    type: 'NEW_ANECDOTE',
    data: {
      content,
      votes: 0,
      id: generateId(),
    },
  }
}

export const voteAnecdote = (id) => {
  return {
    type: 'VOTE',
    data: { id },
  }
}

export default anecdoteReducer
