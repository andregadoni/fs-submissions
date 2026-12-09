import React from 'react'
import { connect } from 'react-redux'
import { filterChange } from '../reducers/filterReducer'

// Exercise 6.11: the input dispatches a filter change. 6.13: connected with
// connect() - no store is passed down through props anymore.
const Filter = (props) => {
  const handleChange = (event) => {
    // input-field value is in variable event.target.value
    props.filterChange(event.target.value)
  }

  const style = {
    marginBottom: 10,
  }

  return (
    <div style={style}>
      filter <input onChange={handleChange} />
    </div>
  )
}

const mapDispatchToProps = {
  filterChange,
}

export default connect(null, mapDispatchToProps)(Filter)
