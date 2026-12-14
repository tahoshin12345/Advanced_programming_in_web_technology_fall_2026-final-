import PropTypes from 'prop-types';

/**
 * DashboardHeader — top bar with the dashboard title, tagline and a
 * static navigation menu. Title/tagline/links all arrive as props so
 * the header can be reused with different content.
 */
function DashboardHeader({ title, tagline, links = [] }) {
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
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.string),
};

export default DashboardHeader;
