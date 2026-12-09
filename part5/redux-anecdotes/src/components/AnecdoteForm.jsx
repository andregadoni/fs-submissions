import React from 'react'
import { connect } from 'react-redux'
import { newAnecdote } from '../reducers/anecdoteReducer'
import { setNotification } from '../reducers/notificationReducer'

// Exercise 6.7: all logic for creating a new anecdote lives here, in an
// uncontrolled form. 6.13: the component is connected with connect().
const AnecdoteForm = (props) => {
  const create = (event) => {
    event.preventDefault()
    // uncontrolled form: the value comes straight from the input element
    // (`.elements` works in browsers and in jsdom alike)
    const content = event.target.elements.anecdote.value
    event.target.elements.anecdote.value = ''
    props.newAnecdote(content)
    props.setNotification(`you created '${content}'`)
  }

  return (
    <form onSubmit={create}>
      <input name="anecdote" />
      <button type="submit">create</button>
    </form>
  )
}

const mapDispatchToProps = {
  newAnecdote,
  setNotification,
}

export default connect(null, mapDispatchToProps)(AnecdoteForm)
