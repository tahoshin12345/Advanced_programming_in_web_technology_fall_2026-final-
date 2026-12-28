import PropTypes from 'prop-types';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (High → Low)' },
];

function SortControls({ sortBy, onSortChange }) {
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
          onClick={() => onSortChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;
