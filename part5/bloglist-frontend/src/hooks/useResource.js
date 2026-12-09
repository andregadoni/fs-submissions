import { useState, useEffect } from 'react'
import axios from 'axios'

export const useResource = baseUrl => {
  const [resources, setResources] = useState([])

  const getAll = async () => {
    const response = await axios.get(baseUrl)
    setResources(response.data)
    return response.data
  }

  const create = async newObject => {
    const response = await axios.post(baseUrl, newObject)
    setResources(resources.concat(response.data))
    return response.data
  }

  useEffect(() => {
    const fetchResources = async () => {
      try {
        await getAll()
      } catch {
        // the initial fetch is allowed to fail silently
      }
    }

    fetchResources()
  }, [baseUrl])

  return [resources, { getAll, create }]
}
