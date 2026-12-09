import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, test, expect, vi } from 'vitest'
import Blog from './Blog'

const blog = {
  id: '5a422a851b54a676234d17f9',
  title: 'React patterns',
  author: 'Michael Chan',
  url: 'https://reactpatterns.com/',
  likes: 7,
  user: {
    id: 'u1',
    username: 'tester',
    name: 'Donald Tester'
  }
}

const currentUser = {
  id: 'u1',
  username: 'tester',
  name: 'Donald Tester',
  token: 'token'
}

const renderBlog = () =>
  render(
    <Blog
      blog={blog}
      likeBlog={vi.fn()}
      deleteBlog={vi.fn()}
      currentUser={currentUser}
    />
  )

describe('<Blog />', () => {
  // 5.15: by default only the name and the author are shown
  test('by default renders only the title and the author of the blog', () => {
    renderBlog()

    expect(
      screen.getByText('React patterns Michael Chan')
    ).toBeInTheDocument()
    expect(
      screen.queryByText('https://reactpatterns.com/')
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/likes 7/)).not.toBeInTheDocument()
    expect(screen.queryByText(/added by/)).not.toBeInTheDocument()
  })

  // 5.15: clicking the blog reveals the rest of the information
  test('clicking the blog shows the url, the likes and the user', () => {
    renderBlog()

    fireEvent.click(screen.getByText('React patterns Michael Chan'))

    expect(
      screen.getByText('https://reactpatterns.com/')
    ).toBeInTheDocument()
    expect(screen.getByText(/likes 7/)).toBeInTheDocument()
    expect(screen.getByText(/added by Donald Tester/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
  })
})
