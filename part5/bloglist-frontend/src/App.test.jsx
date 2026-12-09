import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, test, expect, beforeEach, vi } from 'vitest'
vi.mock('./services/blogs')
import App from './App'

describe('<App />', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  // 5.16: without a logged in user only the login form is rendered
  test('if no user is logged in, only the login form is rendered and no blogs', async () => {
    render(<App />)

    await waitFor(() =>
      expect(screen.getByText('Log in to application')).toBeInTheDocument()
    )

    expect(screen.getByRole('button', { name: 'login' })).toBeInTheDocument()
    expect(screen.getByText('username')).toBeInTheDocument()
    expect(screen.getByText('password')).toBeInTheDocument()
    expect(document.querySelectorAll('.blog')).toHaveLength(0)
  })

  // 5.17: a user stored in the local storage gets the blogs rendered
  test('when a user is logged in, the blogs are rendered', async () => {
    const user = {
      username: 'tester',
      token: '1231231214',
      name: 'Donald Tester',
      id: 'u1'
    }
    window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user))

    const { container } = render(<App />)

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
