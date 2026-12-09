import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'
import Notification from './Notification'

describe('<Notification />', () => {
  test('renders the message of the notification', () => {
    render(
      <Notification notification={{ message: 'a new blog added', type: 'success' }} />
    )

    expect(screen.getByText('a new blog added')).toBeInTheDocument()
  })

  test('renders nothing when there is no notification', () => {
    const { container } = render(<Notification notification={null} />)

    expect(container.firstChild).toBeNull()
  })
})
