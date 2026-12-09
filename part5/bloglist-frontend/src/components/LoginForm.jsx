import React from 'react'
import PropTypes from 'prop-types'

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
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          username
          <input {...usernameInput} />
        </div>
        <div>
          password
          <input {...passwordInput} />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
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
