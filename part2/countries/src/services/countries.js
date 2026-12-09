const API_URL = 'https://studies.cs.helsinki.fi/restcountries/api/all'

const getAll = async () => {
  const response = await fetch(API_URL)
  if (!response.ok) {
    throw new Error(`country request failed with status ${response.status}`)
  }
  return response.json()
}

export default { getAll }
