import React from 'react'
import { connect } from 'react-redux'
import { newAnecdote, voteAnecdote } from '../reducers/anecdoteReducer'
import { setNotification } from '../reducers/notificationReducer'

// Exercise 6.15: mapStateToProps only builds the single state-derived prop,
// the list is filtered by the search string (case-insensitive, 6.11) and
// sorted by votes descending (6.5).
export const anecdotesToShow = ({ anecdotes, filter }) => {
  const visible = anecdotes.filter((anecdote) =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase())
  )
  return [...visible].sort((a, b) => b.votes - a.votes)
}

// Exercise 6.8: all voting logic lives here. 6.12-6.15: the component is
// connected to the store instead of receiving it via props.
const AnecdoteList = (props) => {
  const vote = (anecdote) => {
    props.voteAnecdote(anecdote.id)
    props.setNotification(`you voted '${anecdote.content}'`)
  }

  return (
    <div>
      {props.anecdotesToShow.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

const mapStateToProps = (state) => {
  return {
    anecdotesToShow: anecdotesToShow(state),
  }
}

const mapDispatchToProps = {
  voteAnecdote,
  setNotification,
}

export default connect(mapStateToProps, mapDispatchToProps)(AnecdoteList)
