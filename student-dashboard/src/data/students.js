// Static data for the dashboard. In a real app this would come from an API;
// here App.jsx imports it and passes each student down to StudentCard as props.

const students = [
  {
    name: 'Ariful Islam',
    id: '24-56101-1',
    avatar: 'AI',
    avatarColor: '#4f46e5',
    gpa: 3.85,
    major: 'Computer Science & Engineering',
    credits: 96,
    courses: [
      { name: 'Web Technologies', color: '#4f46e5' },
      { name: 'Operating Systems', color: '#0891b2' },
      { name: 'Data Communication', color: '#db2777' },
    ],
  },
  {
    name: 'Nusrat Jahan',
    id: '24-56102-1',
    avatar: 'NJ',
    avatarColor: '#db2777',
    gpa: 3.92,
    major: 'Computer Science & Engineering',
    credits: 102,
    courses: [
      { name: 'Machine Learning', color: '#7c3aed' },
      { name: 'Web Technologies', color: '#4f46e5' },
      { name: 'Database Systems', color: '#059669' },
    ],
  },
  {
    name: 'Tanvir Ahmed',
    id: '24-56103-2',
    avatar: 'TA',
    avatarColor: '#d97706',
    gpa: 3.54,
    major: 'Electrical & Electronic Engineering',
    credits: 88,
    courses: [
      { name: 'Digital Logic', color: '#dc2626' },
      { name: 'Signals & Systems', color: '#0891b2' },
      { name: 'Microprocessors', color: '#4f46e5' },
    ],
  },
  {
    name: 'Farhana Rahman',
    id: '24-56104-1',
    avatar: 'FR',
    avatarColor: '#059669',
    gpa: 3.71,
    major: 'Business Administration',
    credits: 90,
    courses: [
      { name: 'Marketing', color: '#db2777' },
      { name: 'Finance', color: '#059669' },
      { name: 'Business Statistics', color: '#d97706' },
    ],
  },
  {
    name: 'Sakib Hasan',
    id: '24-56105-3',
    avatar: 'SH',
    avatarColor: '#0891b2',
    gpa: 3.38,
    major: 'Computer Science & Engineering',
    credits: 84,
    courses: [
      { name: 'Data Structures', color: '#059669' },
      { name: 'Algorithms', color: '#7c3aed' },
      { name: 'Web Technologies', color: '#4f46e5' },
    ],
  },
  {
    name: 'Sharmin Akter',
    id: '24-56106-1',
    avatar: 'SA',
    avatarColor: '#7c3aed',
    gpa: 3.66,
    major: 'Electrical & Electronic Engineering',
    credits: 94,
    courses: [
      { name: 'Power Systems', color: '#d97706' },
      { name: 'Control Systems', color: '#dc2626' },
      { name: 'Digital Logic', color: '#dc2626' },
    ],
  },
];

export default students;
