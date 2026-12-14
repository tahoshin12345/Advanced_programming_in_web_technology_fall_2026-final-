import PropTypes from 'prop-types';

/**
 * CourseTag — a small reusable pill/badge for one enrolled course.
 * The `color` prop tints both the text and the background (via a CSS
 * variable), so the same component works for any course colour.
 */
function CourseTag({ courseName, color = '#4f46e5' }) {
  return (
    <span className="course-tag" style={{ '--tag-color': color }}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};

export default CourseTag;
