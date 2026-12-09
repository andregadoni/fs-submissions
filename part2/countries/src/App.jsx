import { useState, useEffect } from 'react'
import countryService from './services/countries'
import CountryList from './components/CountryList'
import CountryDetails from './components/CountryDetails'

const App = () => {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loadError, setLoadError] = useState(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    countryService
      .getAll()
      .then((data) => setCountries(data))
      .catch((error) => setLoadError(error.message))
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    // a new search invalidates the previously chosen country
    setSelected(null)
  }

  const normalizedQuery = query.trim().toLowerCase()
  const matches = normalizedQuery
    ? countries.filter((country) =>
        country.name.common.toLowerCase().includes(normalizedQuery)
      )
    : []

  let content
  if (loadError) {
    content = <p className="error">Failed to load countries: {loadError}</p>
  } else if (selected) {
    content = <CountryDetails country={selected} />
  } else if (!normalizedQuery) {
    content = <p>Type the name of a country into the search field.</p>
  } else if (matches.length > 10) {
    content = <p>Too many matches, specify another filter</p>
  } else if (matches.length === 0) {
    content = <p>No countries match &quot;{query}&quot;.</p>
  } else if (matches.length === 1) {
    content = <CountryDetails country={matches[0]} />
  } else {
    content = <CountryList countries={matches} onSelect={setSelected} />
  }

  return (
    <div>
      <h1>Data for countries</h1>
      <label>
        find countries{' '}
        <input value={query} onChange={handleQueryChange} placeholder="e.g. fin" />
      </label>
      {content}
    </div>
  )
}

export default App
