import PropTypes from 'prop-types';

/**
 * StatBadge — a reusable label-value pair (e.g. "GPA: 3.8").
 * Used in two places: the dashboard summary row in App, and inside
 * every StudentCard for GPA and Credits. `accent` optionally colours
 * the value.
 */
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
