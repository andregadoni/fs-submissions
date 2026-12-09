import { renderHook, act, waitFor } from '@testing-library/react'
import { describe, test, expect, beforeEach, vi } from 'vitest'
import axios from 'axios'
import { useResource } from './useResource'

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}))

describe('useResource', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // 5.21: getAll fetches every resource of the given url
  test('getAll fetches the resources of the url', async () => {
    axios.get.mockResolvedValue({ data: [{ id: '1', name: 'first' }] })

    const { result } = renderHook(() => useResource('/api/things'))

    await waitFor(() => expect(result.current[0]).toHaveLength(1))

    expect(axios.get).toHaveBeenCalledWith('/api/things')
    expect(result.current[0]).toEqual([{ id: '1', name: 'first' }])
    expect(typeof result.current[1].getAll).toBe('function')
  })

  // 5.21: create posts a new resource and adds it to the collection
  test('create posts a new resource and adds it to the collection', async () => {
    axios.get.mockResolvedValue({ data: [{ id: '1', name: 'first' }] })
    axios.post.mockResolvedValue({ data: { id: '2', name: 'second' } })

    const { result } = renderHook(() => useResource('/api/things'))
    await waitFor(() => expect(result.current[0]).toHaveLength(1))

    await act(async () => {
      await result.current[1].create({ name: 'second' })
    })

    expect(axios.post).toHaveBeenCalledWith('/api/things', { name: 'second' })
    expect(result.current[0]).toHaveLength(2)
    expect(result.current[0][1]).toEqual({ id: '2', name: 'second' })
  })
})
