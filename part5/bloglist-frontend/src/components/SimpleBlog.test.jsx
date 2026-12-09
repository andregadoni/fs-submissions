import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, test, expect, vi } from 'vitest'
import SimpleBlog from './SimpleBlog'

const blog = {
  title: 'React patterns',
  author: 'Michael Chan',
  likes: 7
}

describe('<SimpleBlog />', () => {
  // 5.13: the component renders the title, the author and the likes
  test('renders the title, the author and the amount of likes', () => {
    render(<SimpleBlog blog={blog} onClick={vi.fn()} />)

    expect(screen.getByText('React patterns Michael Chan')).toBeInTheDocument()
    expect(screen.getByText(/blog has 7 likes/)).toBeInTheDocument()
  })

  // 5.14: pressing like twice calls the event handler twice
  test('pressing the like button twice calls the event handler twice', () => {
    const mockHandler = vi.fn()
    render(<SimpleBlog blog={blog} onClick={mockHandler} />)

    const button = screen.getByText('like')
    fireEvent.click(button)
    fireEvent.click(button)

    expect(mockHandler.mock.calls.length).toBe(2)
  })
})
