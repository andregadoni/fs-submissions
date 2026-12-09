import React from 'react'
import PropTypes from 'prop-types'
import { Paper, TextField, Button, Typography } from '@mui/material'

// 5.29: the login form is styled with MaterialUI
const LoginForm = ({
  handleSubmit,
  handleUsernameChange,
  handlePasswordChange,
  username,
  password
}) => {
  const usernameInput = {
    type: 'text',
    value: username,
    onChange: handleUsernameChange,
    name: 'Username'
  }
  const passwordInput = {
    type: 'password',
    value: password,
    onChange: handlePasswordChange,
    name: 'Password'
  }

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={2}
      sx={{
        p: 2,
        mt: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        maxWidth: 360
      }}
    >
      <Typography variant="h6">log in</Typography>
      <TextField label="username" {...usernameInput} />
      <TextField label="password" {...passwordInput} />
      <Button type="submit" variant="contained">
        login
      </Button>
    </Paper>
  )
}

LoginForm.propTypes = {
  handleSubmit: PropTypes.func.isRequired,
  handleUsernameChange: PropTypes.func.isRequired,
  handlePasswordChange: PropTypes.func.isRequired,
  username: PropTypes.string.isRequired,
  password: PropTypes.string.isRequired
}

export default LoginForm
