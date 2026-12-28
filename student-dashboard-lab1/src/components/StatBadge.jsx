import PropTypes from 'prop-types';

function StatBadge({ label, value, accent }) {
  return (
    <div className="stat-badge">
      <span className="stat-badge__label">{label}</span>
      <span
        className="stat-badge__value"
        style={accent ? { color: accent } : undefined}
      >
        {value}
      </span>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  accent: PropTypes.string,
};

export default StatBadge;
