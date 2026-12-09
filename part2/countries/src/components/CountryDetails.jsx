import Weather from './Weather'

const CountryDetails = ({ country }) => {
  const capital = country.capital?.[0]
  const languages = Object.values(country.languages || {})

  return (
    <div>
      <h2>{country.name.common}</h2>
      <p>
        capital {capital || 'n/a'}
        {country.capital?.length > 1 ? ` (also ${country.capital.slice(1).join(', ')})` : ''}
      </p>
      <p>area {country.area} km²</p>

      <h3>languages</h3>
      <ul>
        {languages.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img
        className="flag"
        src={country.flags.png}
        alt={`flag of ${country.name.common}`}
      />

      {capital ? (
        <Weather capital={capital} countryCode={country.cca2} latlng={country.latlng} />
      ) : null}
    </div>
  )
}

export default CountryDetails
