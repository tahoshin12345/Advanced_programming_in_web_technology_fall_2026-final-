# Student Dashboard

A static Student Dashboard built with reusable React components, props and a
custom CSS design system (CSS variables / design tokens).

## How to run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Component structure

```
App                     owns the data, composes the page
├── DashboardHeader     title, tagline, navigation bar
├── StatBadge x3        summary row: Total Students / Average GPA / Courses Offered
└── StudentCard x6      one card per student (name, id, avatar, gpa, major, ...)
    ├── StatBadge x2    GPA and Credits inside each card
    └── CourseTag x3    one coloured pill per enrolled course
```

- **Reusable components** — `StudentCard`, `CourseTag` and `StatBadge` render
  whatever data they receive through props; nothing is hard-coded inside them.
- **Props** — data flows one way, parent → child: `App` → `StudentCard` →
  `CourseTag` / `StatBadge`.
- **PropTypes** — every component validates its props with the `prop-types`
  package (check the browser console: wrong types log a warning in dev mode).
- **Design system** — `src/App.css` defines CSS custom properties in `:root`
  (colours, font sizes, spacing, radius, shadows). Every component style uses
  those variables, so the theme changes from one place.

Student data lives in `src/data/students.js` — edit names, GPAs or courses
there and the whole dashboard updates.
