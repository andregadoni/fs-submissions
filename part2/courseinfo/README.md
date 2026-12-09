# Course information (Part 2 — exercises 2.1-2.5)

Full Stack Open, part 2, chapter *Rendering a collection, modules*.

## Exercises

- **2.1** (Course information step 6): `Course` component responsible for
  formatting a single course, with the structure
  `App > Course > Header, Content > Part...`. The app works regardless of the
  number of parts a course has.
- **2.2** (Course information step 7): the sum of the course's exercises is
  shown (`Total` component).
- **2.3\*** (Course information step 8): the sum is calculated with the array
  method `reduce`.
- **2.4** (Course information step 9): the application supports an arbitrary
  number of courses.
- **2.5** (Separate module step 10): `Course` is declared as a separate module
  (`src/components/Course.jsx`) which is imported by `App`. Each subcomponent
  lives in its own module under `src/components/`.

## Structure

```
src/
├── main.jsx
├── App.jsx                  # arbitrary number of courses (2.4)
└── components/
    ├── Course.jsx           # Course module imported by App (2.5)
    ├── Header.jsx
    ├── Content.jsx
    ├── Part.jsx
    └── Total.jsx            # sum computed with reduce (2.2, 2.3)
```

## Run

```bash
npm install
npm run dev      # development server
npm run build    # production build
```
