export function validateStudentForm(formValues, existingIds) {
  const errors = {};

  if (formValues.name.trim() === '') {
    errors.name = 'Full name is required.';
  }

  const trimmedId = formValues.id.trim();
  if (trimmedId === '') {
    errors.id = 'Student ID is required.';
  } else if (!/^\d+$/.test(trimmedId)) {
    errors.id = 'Student ID must contain digits only.';
  } else if (existingIds.includes(trimmedId)) {
    errors.id = 'This Student ID already exists.';
  }

  if (formValues.major.trim() === '') {
    errors.major = 'Major is required.';
  }

  const gpaText = formValues.gpa.trim();
  const gpaNumber = Number(gpaText);
  if (gpaText === '') {
    errors.gpa = 'GPA is required.';
  } else if (Number.isNaN(gpaNumber) || gpaNumber < 0 || gpaNumber > 4.0) {
    errors.gpa = 'GPA must be a number between 0 and 4.0.';
  }

  return errors;
}

export function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export const STUDENT_COLORS = [
  '#4f46e5',
  '#db2777',
  '#d97706',
  '#059669',
  '#0891b2',
  '#7c3aed',
];

export function colorForId(id) {
  const digitSum = id
    .split('')
    .reduce((sum, character) => sum + (Number(character) || 0), 0);
  return STUDENT_COLORS[digitSum % STUDENT_COLORS.length];
}
