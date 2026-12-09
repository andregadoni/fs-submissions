import React from 'react'
import { connect } from 'react-redux'

// Exercise 6.9: renders the message stored in the redux store.
// 6.14: the component is connected with connect().
const Notification = (props) => {
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
  }

  return <div style={style}>{props.notification}</div>
}

const mapStateToProps = (state) => {
  return {
    notification: state.notification,
  }
}

export default connect(mapStateToProps)(Notification)
