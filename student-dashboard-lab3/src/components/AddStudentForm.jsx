import { useContext, useEffect, useState } from 'react';
import { StudentContext } from '../context/StudentContext.jsx';
import {
  validateStudentForm,
  getInitials,
  colorForId,
  STUDENT_COLORS,
} from '../utils/validation.js';

const EMPTY_FORM = { name: '', id: '', major: '', gpa: '', courses: '' };

function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);

  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (successMessage === '') return undefined;

    const timerId = setTimeout(() => setSuccessMessage(''), 3000);
    return () => clearTimeout(timerId);
  }, [successMessage]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((previousValues) => ({ ...previousValues, [name]: value }));
    setErrors((previousErrors) => ({ ...previousErrors, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const existingIds = students.map((student) => student.id);
    const validationErrors = validateStudentForm(formValues, existingIds);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const trimmedId = formValues.id.trim();
    const newStudent = {
      name: formValues.name.trim(),
      id: trimmedId,
      avatar: getInitials(formValues.name),
      avatarColor: colorForId(trimmedId),
      gpa: Number(formValues.gpa),
      major: formValues.major.trim(),
      credits: 0,
      courses: formValues.courses
        .split(',')
        .map((courseName) => courseName.trim())
        .filter((courseName) => courseName !== '')
        .map((courseName, index) => ({
          name: courseName,
          color: STUDENT_COLORS[index % STUDENT_COLORS.length],
        })),
    };

    addStudent(newStudent);
    setFormValues(EMPTY_FORM);
    setErrors({});
    setSuccessMessage(`${newStudent.name} was added successfully!`);
  };

  const renderError = (fieldName) =>
    errors[fieldName] ? (
      <p className="add-student-form__error" id={`${fieldName}-error`} role="alert">
        {errors[fieldName]}
      </p>
    ) : null;

  const fieldClassName = (fieldName) =>
    errors[fieldName]
      ? 'add-student-form__input add-student-form__input--invalid'
      : 'add-student-form__input';

  return (
    <section className="add-student" aria-label="Add a new student">
      <h2 className="app__section-title">Add New Student</h2>

      {successMessage && (
        <p className="add-student__success" role="status" aria-live="polite">
          ✓ {successMessage}
        </p>
      )}

      <form className="add-student-form" onSubmit={handleSubmit} noValidate>
        <div className="add-student-form__field">
          <label htmlFor="student-name">Full Name</label>
          <input
            id="student-name"
            name="name"
            type="text"
            className={fieldClassName('name')}
            value={formValues.name}
            placeholder="e.g. Rahim Uddin"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            onChange={handleChange}
          />
          {renderError('name')}
        </div>

        <div className="add-student-form__field">
          <label htmlFor="student-id">Student ID</label>
          <input
            id="student-id"
            name="id"
            type="text"
            inputMode="numeric"
            className={fieldClassName('id')}
            value={formValues.id}
            placeholder="e.g. 2456107"
            aria-invalid={Boolean(errors.id)}
            aria-describedby={errors.id ? 'id-error' : undefined}
            onChange={handleChange}
          />
          {renderError('id')}
        </div>

        <div className="add-student-form__field">
          <label htmlFor="student-major">Major</label>
          <input
            id="student-major"
            name="major"
            type="text"
            className={fieldClassName('major')}
            value={formValues.major}
            placeholder="e.g. Computer Science & Engineering"
            aria-invalid={Boolean(errors.major)}
            aria-describedby={errors.major ? 'major-error' : undefined}
            onChange={handleChange}
          />
          {renderError('major')}
        </div>

        <div className="add-student-form__field">
          <label htmlFor="student-gpa">GPA</label>
          <input
            id="student-gpa"
            name="gpa"
            type="text"
            inputMode="decimal"
            className={fieldClassName('gpa')}
            value={formValues.gpa}
            placeholder="e.g. 3.75"
            aria-invalid={Boolean(errors.gpa)}
            aria-describedby={errors.gpa ? 'gpa-error' : undefined}
            onChange={handleChange}
          />
          {renderError('gpa')}
        </div>

        <div className="add-student-form__field add-student-form__field--wide">
          <label htmlFor="student-courses">Courses (comma-separated)</label>
          <input
            id="student-courses"
            name="courses"
            type="text"
            className={fieldClassName('courses')}
            value={formValues.courses}
            placeholder="e.g. Web Technologies, Database Systems"
            onChange={handleChange}
          />
          {renderError('courses')}
        </div>

        <button type="submit" className="add-student-form__submit">
          Add Student
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;
