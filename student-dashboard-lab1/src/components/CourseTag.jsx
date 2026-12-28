import PropTypes from 'prop-types';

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
