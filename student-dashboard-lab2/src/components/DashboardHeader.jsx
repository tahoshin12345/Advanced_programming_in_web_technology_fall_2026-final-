import PropTypes from 'prop-types';

function DashboardHeader({ title, tagline, links = [], favoriteCount = 0 }) {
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
  favoriteCount: PropTypes.number,
};

export default DashboardHeader;
