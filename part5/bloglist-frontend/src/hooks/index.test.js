import { renderHook, act } from '@testing-library/react'
import { describe, test, expect } from 'vitest'
import { useField } from './index'

describe('useField', () => {
  // 5.18: the hook returns the type, the value and the onChange handler
  test('returns the type, value and onChange of the field', () => {
    const { result } = renderHook(() => useField('text'))

    expect(result.current.type).toBe('text')
    expect(result.current.value).toBe('')

    act(() => result.current.onChange({ target: { value: 'hello' } }))
    expect(result.current.value).toBe('hello')
  })

  // 5.19: the hook also offers a reset operation
  test('reset clears the value of the field', () => {
    const { result } = renderHook(() => useField('password'))

    act(() => result.current.onChange({ target: { value: 'secret' } }))
    expect(result.current.value).toBe('secret')

    act(() => result.current.reset())
    expect(result.current.value).toBe('')
  })
})
