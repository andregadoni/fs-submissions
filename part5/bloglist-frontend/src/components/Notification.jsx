import React from 'react'
import PropTypes from 'prop-types'
import { Alert } from '@mui/material'

// 5.30: notifications are displayed with an MUI Alert component
const Notification = ({ notification }) => {
  if (!notification) {
    return null
  }

  return (
    <Alert
      className={`notification ${notification.type}`}
      severity={notification.type === 'error' ? 'error' : 'success'}
      sx={{ mt: 2 }}
    >
      {notification.message}
    </Alert>
  )
}

Notification.propTypes = {
  notification: PropTypes.shape({
    message: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired
  })
}

export default Notification
