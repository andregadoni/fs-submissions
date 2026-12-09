import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createStore, applyMiddleware } from 'redux'
import App from './App'
import counterReducer from './reducer'
import logger from './middleware/logger'

globalThis.IS_REACT_ACT_ENVIRONMENT = true

describe('unicafe application UI', () => {
  let container
  let root
  let store

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
    store = createStore(counterReducer, applyMiddleware(logger))
    root = createRoot(container)
    act(() => {
      root.render(
        <Provider store={store}>
          <App />
        </Provider>
      )
    })
  })

  afterEach(() => {
    act(() => {
      root.unmount()
    })
    container.remove()
  })

  const clickButton = (label) => {
    const button = [...container.querySelectorAll('button')]
      .find(btn => btn.textContent === label)
    expect(button).toBeDefined()
    act(() => {
      button.click()
    })
  }

  test('renders the feedback buttons and the counters', () => {
    const labels = [...container.querySelectorAll('button')].map(b => b.textContent)
    expect(labels).toEqual(['Good', 'Ok', 'Bad', 'Zero'])
    expect(container.textContent).toContain('good: 0')
    expect(container.textContent).toContain('ok: 0')
    expect(container.textContent).toContain('bad: 0')
  })

  test('clicking the buttons updates the counters through connect()', () => {
    clickButton('Good')
    clickButton('Good')
    clickButton('Ok')
    clickButton('Bad')

    expect(store.getState()).toEqual({ good: 2, ok: 1, bad: 1 })
    expect(container.textContent).toContain('good: 2')
    expect(container.textContent).toContain('ok: 1')
    expect(container.textContent).toContain('bad: 1')

    clickButton('Zero')
    expect(store.getState()).toEqual({ good: 0, ok: 0, bad: 0 })
    expect(container.textContent).toContain('good: 0')
    expect(container.textContent).toContain('total: 0')
  })
})
