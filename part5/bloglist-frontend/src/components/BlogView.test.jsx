import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, test, expect, vi } from 'vitest'
import BlogView from './BlogView'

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

const creator = {
  id: 'u1',
  username: 'tester',
  name: 'Donald Tester',
  token: 'token'
}

const otherUser = {
  id: 'u2',
  username: 'other',
  name: 'Other User',
  token: 'token2'
}

const renderView = (user, likeBlog = vi.fn(), deleteBlog = vi.fn()) =>
  render(
    <MemoryRouter initialEntries={[`/blogs/${blog.id}`]}>
      <Routes>
        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blogs={[blog]}
              user={user}
              likeBlog={likeBlog}
              deleteBlog={deleteBlog}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  )

// exercise 5.27: tests for the single blog view
describe('<BlogView />', () => {
  test('blog information and the number of likes are displayed to unauthenticated users, buttons are not displayed', () => {
    renderView(null)

    expect(screen.getByText('React patterns')).toBeInTheDocument()
    expect(screen.getByText('Michael Chan')).toBeInTheDocument()
    expect(screen.getByText('https://reactpatterns.com/')).toBeInTheDocument()
    expect(screen.getByText(/likes 7/)).toBeInTheDocument()
    expect(screen.getByText(/added by Donald Tester/)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('authenticated users who are not the creator of the blog are shown only the like button', () => {
    renderView(otherUser)

    expect(screen.getByText(/likes 7/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'delete' })
    ).not.toBeInTheDocument()
  })

  test('the creator of the blog is also shown the delete button', () => {
    renderView(creator)

    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'delete' })).toBeInTheDocument()
  })

  test('clicking like calls likeBlog with the blog', () => {
    const likeBlog = vi.fn()
    renderView(creator, likeBlog)

    fireEvent.click(screen.getByRole('button', { name: 'like' }))

    expect(likeBlog).toHaveBeenCalledTimes(1)
    expect(likeBlog).toHaveBeenCalledWith(blog)
  })

  test('clicking delete asks for confirmation and calls deleteBlog with the blog', () => {
    const deleteBlog = vi.fn()
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderView(creator, vi.fn(), deleteBlog)

    fireEvent.click(screen.getByRole('button', { name: 'delete' }))

    expect(confirmSpy).toHaveBeenCalledTimes(1)
    expect(deleteBlog).toHaveBeenCalledWith(blog)

    confirmSpy.mockRestore()
  })
})
