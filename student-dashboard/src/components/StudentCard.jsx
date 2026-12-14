import PropTypes from 'prop-types';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';

/**
 * StudentCard — one student's summary card.
 * Everything it renders comes from props passed by the parent (App),
 * which is what makes it reusable for any student. It composes two
 * smaller reusable components: StatBadge (GPA / Credits) and
 * CourseTag (one pill per enrolled course).
 */
function StudentCard({
  name,
  id,
  avatar,
  avatarColor = '#4f46e5',
  gpa,
  major,
  credits,
  courses = [],
}) {
  return (
    <article className="student-card">
      <header className="student-card__header">
        <div
          className="student-card__avatar"
          style={{ backgroundColor: avatarColor }}
          aria-hidden="true"
        >
          {avatar}
        </div>
        <div>
          <h3 className="student-card__name">{name}</h3>
          <p className="student-card__id">ID: {id}</p>
          <p className="student-card__major">{major}</p>
        </div>
      </header>

      <div className="student-card__stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} accent="#4f46e5" />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="student-card__courses">
        {courses.map((course) => (
          <CourseTag
            key={course.name}
            courseName={course.name}
            color={course.color}
          />
        ))}
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  avatarColor: PropTypes.string,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
    }),
  ),
};

export default StudentCard;
