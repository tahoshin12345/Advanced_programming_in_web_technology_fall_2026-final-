import { useContext } from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';
import { StudentContext } from '../context/StudentContext.jsx';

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
  const { favoriteIds, toggleFavorite, removeStudent } =
    useContext(StudentContext);
  const isFavorite = favoriteIds.includes(id);

  return (
    <article
      className={
        isFavorite ? 'student-card student-card--favorite' : 'student-card'
      }
    >
      <header className="student-card__header">
        <div
          className="student-card__avatar"
          style={{ backgroundColor: avatarColor }}
          aria-hidden="true"
        >
          {avatar}
        </div>
        <div className="student-card__identity">
          <h3 className="student-card__name">{name}</h3>
          <p className="student-card__id">ID: {id}</p>
          <p className="student-card__major">{major}</p>
        </div>
        <button
          type="button"
          className={
            isFavorite
              ? 'student-card__favorite student-card__favorite--active'
              : 'student-card__favorite'
          }
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${name} from favorites`
              : `Add ${name} to favorites`
          }
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={() => toggleFavorite(id)}
        >
          {isFavorite ? '★' : '☆'}
        </button>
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

      <button
        type="button"
        className="student-card__remove"
        aria-label={`Remove ${name} from the dashboard`}
        onClick={() => removeStudent(id)}
      >
        Remove Student
      </button>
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
