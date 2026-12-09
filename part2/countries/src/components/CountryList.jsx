// Exercise 2.19: a "show" button next to each country name switches the
// application to the single-country view.
const CountryList = ({ countries, onSelect }) => (
  <div>
    <p>{countries.length} matching countries:</p>
    <ul className="country-list">
      {countries.map((country) => (
        <li key={country.cca3}>
          {country.name.common}{' '}
          <button type="button" onClick={() => onSelect(country)}>
            show
          </button>
        </li>
      ))}
    </ul>
  </div>
)

export default CountryList
