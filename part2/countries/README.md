# Data for countries (Full Stack Open, part 2 — exercises 2.18, 2.19, 2.20)

A Vite + React application that searches the
[restcountries](https://studies.cs.helsinki.fi/restcountries/) API and shows
country information, including a weather report for the capital city.

## Features

- **2.18 — step 1**: typing into the search field filters countries by name.
  - more than 10 matches → *"Too many matches, specify another filter"*
  - 2–10 matches → the list of matching country names
  - exactly 1 match → the country's basic data (capital, area, flag, languages)
- **2.19 — step 2**: each name in the list gets a **show** button that switches
  to the single-country view. Changing the search query returns to the list.
- **2.20 — step 3**: the single-country view also shows the weather for the
  capital city (temperature, wind, conditions and an icon).

## Weather provider and API key

The exercise suggests OpenWeatherMap, which needs an API key that must **not**
be committed to source control. The key is read from an environment variable:

```bash
export VITE_OPENWEATHER_API_KEY=<your key>   # VITE_SOME_KEY also works
npm run dev
```

or copy `.env.example` to `.env` (git-ignored) and fill the key in, then
restart the dev server.

If **no key is configured**, the app automatically uses the keyless
[Open-Meteo](https://open-meteo.com) API (geocoding of the capital + current
weather), so the weather feature works out of the box. The provider actually
used is displayed under the weather report.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # serve the production build
```
