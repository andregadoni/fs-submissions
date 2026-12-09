// Exercise 6.9/6.10: the notification is a plain message string.
// SHOW_NOTIFICATION and CLEAR_NOTIFICATION are handled by the reducers; the
// delayed CLEAR_NOTIFICATION is dispatched by our own middleware.
const notificationReducer = (state = '', action) => {
  switch (action.type) {
    case 'SHOW_NOTIFICATION':
      return action.message ?? state
    case 'CLEAR_NOTIFICATION':
      return ''
    default:
      return state
  }
}

export const setNotification = (message, seconds = 5) => {
  return {
    type: 'SHOW_NOTIFICATION',
    message,
    seconds,
  }
}

export const clearNotification = () => {
  return {
    type: 'CLEAR_NOTIFICATION',
  }
}

export default notificationReducer
