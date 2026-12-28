import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext.jsx';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (High → Low)' },
];

function SortControls() {
  const { sortBy, setSortBy } = useContext(StudentContext);

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-controls__label">Sort by:</span>
      {SORT_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={sortBy === option.value}
          className={
            sortBy === option.value
              ? 'sort-controls__button sort-controls__button--active'
              : 'sort-controls__button'
          }
          onClick={() => setSortBy(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;
