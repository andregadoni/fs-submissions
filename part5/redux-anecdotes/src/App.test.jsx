import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { describe, test, expect, afterEach } from 'vitest'
import App from './App'
import store from './store'
import { clearNotification } from './reducers/notificationReducer'

// Exercises 6.8, 6.11, 6.14: the whole connected application renders and
// voting, filtering and creating work through the connected components.
describe('App', () => {
  let container
  let root

  const render = () => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
    act(() => {
      root.render(
        <Provider store={store}>
          <App />
        </Provider>
      )
    })
  }

  afterEach(() => {
    if (root) {
      act(() => root.unmount())
      root = null
    }
    if (container) {
      container.remove()
      container = null
    }
  })

  test('renders the heading, the anecdotes, the filter and the form', () => {
    render()

    expect(container.querySelector('h2').textContent).toBe('Anecdotes')
    expect(container.textContent).toContain('If it hurts, do it more often')
    expect(container.textContent).toContain('has 0')
    expect(container.querySelector('input[name="anecdote"]')).not.toBeNull()
    expect(container.textContent).toContain('filter')
    // the Notification box is empty until something is voted or created
    expect(container.textContent).not.toContain('render here')
  })

  test('voting from the list updates the store and shows a notification', () => {
    render()

    const buttons = [...container.querySelectorAll('button')]
    const firstVote = buttons.find((b) => b.textContent === 'vote')
    act(() => {
      firstVote.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })

    expect(store.getState().anecdotes[0].votes).toBe(1)
    expect(container.textContent).toContain('has 1')
    expect(container.textContent).toContain("you voted 'If it hurts, do it more often'")
  })

  test('creating an anecdote from the form adds it to the store', () => {
    render()

    const input = container.querySelector('input[name="anecdote"]')
    const form = container.querySelector('form')
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      ).set
      setter.call(input, 'a brand new anecdote from the UI')
      input.dispatchEvent(new Event('input', { bubbles: true }))
      form.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true })
      )
    })

    const created = store
      .getState()
      .anecdotes.find((a) => a.content === 'a brand new anecdote from the UI')
    expect(created).toBeDefined()
    expect(created.votes).toBe(0)
    expect(container.textContent).toContain('a brand new anecdote from the UI')
    expect(container.textContent).toContain("you created 'a brand new anecdote from the UI'")
  })

  test('the filter input narrows down the rendered anecdotes (6.11)', () => {
    render()

    // drop the notification left over from the previous test so that only
    // the list itself is asserted on
    act(() => {
      store.dispatch(clearNotification())
    })

    const filterInput = [...container.querySelectorAll('input')].find(
      (input) => !input.getAttribute('name')
    )
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      ).set
      setter.call(filterInput, 'manpower')
      filterInput.dispatchEvent(new Event('input', { bubbles: true }))
    })

    expect(store.getState().filter).toBe('manpower')
    expect(container.textContent).toContain('Adding manpower')
    expect(container.textContent).not.toContain('If it hurts')
  })
})
