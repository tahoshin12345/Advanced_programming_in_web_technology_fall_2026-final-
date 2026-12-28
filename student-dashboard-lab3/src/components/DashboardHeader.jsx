import { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from '../context/ThemeContext.jsx';
import { StudentContext } from '../context/StudentContext.jsx';

function DashboardHeader({ title, tagline, links = [] }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favoriteIds } = useContext(StudentContext);
  const favoriteCount = favoriteIds.length;
  const isDark = theme === 'dark';

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__brand">
        <div className="dashboard-header__logo" aria-hidden="true">
          🎓
        </div>
        <div>
          <h1 className="dashboard-header__title">{title}</h1>
          <p className="dashboard-header__tagline">{tagline}</p>
        </div>
      </div>

      <div className="dashboard-header__actions">
        <span
          className="dashboard-header__favorites"
          aria-label={`${favoriteCount} favorite students`}
        >
          <span aria-hidden="true">★</span> Favorites: {favoriteCount}
        </span>

        <button
          type="button"
          className="dashboard-header__theme-toggle"
          aria-pressed={isDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        >
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>

        <nav className="dashboard-header__nav" aria-label="Main navigation">
          {links.map((link, index) => (
            <a
              key={link}
              href="#"
              className={
                index === 0
                  ? 'dashboard-header__link dashboard-header__link--active'
                  : 'dashboard-header__link'
              }
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.string),
};

export default DashboardHeader;
