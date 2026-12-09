import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, test, expect, vi } from 'vitest'
import BlogForm from './BlogForm'

describe('<BlogForm />', () => {
  // 5.19: the form calls createBlog and clears its fields after submit
  test('calls createBlog and clears the fields after submit', () => {
    const createBlog = vi.fn()
    const { container } = render(<BlogForm createBlog={createBlog} />)

    const inputs = screen.getAllByRole('textbox')
    fireEvent.change(inputs[0], { target: { value: 'Testing forms' } })
    fireEvent.change(inputs[1], { target: { value: 'Tester' } })
    fireEvent.change(inputs[2], { target: { value: 'http://example.com' } })

    fireEvent.submit(container.querySelector('form'))

    expect(createBlog).toHaveBeenCalledTimes(1)
    expect(createBlog).toHaveBeenCalledWith({
      title: 'Testing forms',
      author: 'Tester',
      url: 'http://example.com'
    })

    expect(screen.getAllByRole('textbox')[0].value).toBe('')
    expect(screen.getAllByRole('textbox')[1].value).toBe('')
    expect(screen.getAllByRole('textbox')[2].value).toBe('')
  })

  // 5.20: reset is never spread onto the input elements
  test('does not produce the Invalid value for prop reset warning', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(<BlogForm createBlog={vi.fn()} />)

    const inputs = screen.getAllByRole('textbox')
    fireEvent.change(inputs[0], { target: { value: 'some title' } })
    fireEvent.submit(container.querySelector('form'))

    const resetWarning = errorSpy.mock.calls.some(args =>
      String(args[0]).includes('Invalid value for prop reset')
    )
    expect(resetWarning).toBe(false)

    errorSpy.mockRestore()
  })
})
