import { useContext } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.jsx';

function SearchBar({ placeholder = 'Search…' }) {
  const { searchQuery, setSearchQuery } = useContext(StudentContext);

  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">
        🔍
      </span>
      <input
        className="search-bar__input"
        type="search"
        value={searchQuery}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      {searchQuery && (
        <button
          type="button"
          className="search-bar__clear"
          aria-label="Clear search"
          onClick={() => setSearchQuery('')}
        >
          ×
        </button>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  placeholder: PropTypes.string,
};

export default SearchBar;
