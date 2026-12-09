import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect, beforeEach, vi } from 'vitest'
vi.mock('./services/blogs')
import App from './App'

const renderApp = (initialEntries = ['/']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  )

describe('<App />', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  // 5.16, adapted by 5.24: without a logged in user the blog list is
  // rendered at the root of the application, the login form has moved
  // to the /login view
  test('if no user is logged in, the blog list is rendered and no login form', async () => {
    const { container } = renderApp()

    await waitFor(() =>
      expect(container.querySelectorAll('.blog')).toHaveLength(3)
    )

    expect(screen.queryByText('Log in to application')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'login' })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'logout' })
    ).not.toBeInTheDocument()
  })

  // 5.16: the login form is rendered in the /login view
  test('the login form is rendered in the login view', async () => {
    const { container } = renderApp(['/login'])

    await waitFor(() =>
      expect(screen.getByText('Log in to application')).toBeInTheDocument()
    )

    expect(screen.getByRole('button', { name: 'login' })).toBeInTheDocument()
    expect(screen.getByLabelText('username')).toBeInTheDocument()
    expect(screen.getByLabelText('password')).toBeInTheDocument()
    expect(container.querySelectorAll('.blog')).toHaveLength(0)
  })

  // 5.16: a user stored in the local storage gets the blogs rendered
  test('when a user is logged in, the blogs are rendered', async () => {
    const user = {
      username: 'tester',
      token: '1231231214',
      name: 'Donald Tester',
      id: 'u1'
    }
    window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user))

    const { container } = renderApp()

    await waitFor(() =>
      expect(container.querySelectorAll('.blog')).toHaveLength(3)
    )

    expect(screen.getByText('Donald Tester logged in')).toBeInTheDocument()
    expect(container).toHaveTextContent('React patterns')
    expect(container).toHaveTextContent('Go To Statement Considered Harmful')
    expect(container).toHaveTextContent('Canonical string reduction')

    // 5.8: the blogs are sorted by likes, descending (12, 7, 5)
    const titles = container.querySelectorAll('.blog .blogTitle')
    expect(titles[0]).toHaveTextContent('Canonical string reduction')
    expect(titles[1]).toHaveTextContent('React patterns')
    expect(titles[2]).toHaveTextContent('Go To Statement Considered Harmful')
  })
})
