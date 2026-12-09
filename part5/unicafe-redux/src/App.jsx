import { connect } from 'react-redux'

const FeedbackButtons = ({ good, ok, bad, zero }) => (
  <div>
    <button onClick={good}>Good</button>
    <button onClick={ok}>Ok</button>
    <button onClick={bad}>Bad</button>
    <button onClick={zero}>Zero</button>
  </div>
)

const Statistics = ({ good, ok, bad }) => (
  <div>
    <h2>statistics</h2>
    <div>good: {good}</div>
    <div>ok: {ok}</div>
    <div>bad: {bad}</div>
    <div>total: {good + ok + bad}</div>
  </div>
)

const Counter = ({ good, ok, bad, onGood, onOk, onBad, onZero }) => (
  <div>
    <h1>give feedback</h1>
    <FeedbackButtons
      good={onGood}
      ok={onOk}
      bad={onBad}
      zero={onZero}
    />
    <Statistics good={good} ok={ok} bad={bad} />
  </div>
)

const mapStateToProps = (state) => {
  return {
    good: state.good,
    ok: state.ok,
    bad: state.bad
  }
}

const mapDispatchToProps = {
  onGood: () => ({ type: 'GOOD' }),
  onOk: () => ({ type: 'OK' }),
  onBad: () => ({ type: 'BAD' }),
  onZero: () => ({ type: 'ZERO' })
}

const ConnectedCounter = connect(mapStateToProps, mapDispatchToProps)(Counter)

const App = () => {
  return (
    <div>
      <ConnectedCounter />
    </div>
  )
}

export default App
