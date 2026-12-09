import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect } from 'vitest'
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

describe('<Blog />', () => {
  // 5.15, adapted by 5.24/5.25: the list still shows only the title and
  // the author, but the title is now a link to the single blog view where
  // the url, the likes and the user are displayed
  test('renders the title as a link to the single blog view and the author', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Blog blog={blog} />
      </MemoryRouter>
    )

    const link = screen.getByRole('link', { name: 'React patterns' })
    expect(link).toHaveAttribute('href', `/blogs/${blog.id}`)
    expect(screen.getByText(/Michael Chan/)).toBeInTheDocument()
    expect(screen.queryByText(/likes 7/)).not.toBeInTheDocument()
  })
})
