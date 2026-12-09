// Exercise 6.9/6.11: the filter is a plain string, initially empty, so that
// every anecdote is shown until the user types something into the Filter.
const filterReducer = (state = '', action) => {
  switch (action.type) {
    case 'SET_FILTER':
      return action.filter ?? action.payload ?? action.data ?? state
    default:
      return state
  }
}

export const filterChange = (filter) => {
  return {
    type: 'SET_FILTER',
    filter,
  }
}

export default filterReducer
