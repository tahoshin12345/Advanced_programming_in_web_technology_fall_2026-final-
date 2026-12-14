import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';
import students from './data/students.js';
import './App.css';

/**
 * App — the root component. It owns the data and composes the page:
 * DashboardHeader at the top, a summary row of StatBadges, then one
 * StudentCard per student. Data flows one way, parent -> child, as props.
 */
function App() {
  // Summary values are derived from the data, then passed down as props.
  const totalStudents = students.length;
  const averageGpa =
    students.reduce((sum, student) => sum + student.gpa, 0) / totalStudents;
  const totalCourses = new Set(
    students.flatMap((student) => student.courses.map((course) => course.name)),
  ).size;

  return (
    <div className="app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and academic progress"
        links={['Dashboard', 'Students', 'Courses', 'Settings']}
      />

      <main className="app__main">
        <section className="app__summary" aria-label="Dashboard summary">
          <StatBadge label="Total Students" value={totalStudents} accent="#4f46e5" />
          <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} accent="#059669" />
          <StatBadge label="Courses Offered" value={totalCourses} accent="#db2777" />
        </section>

        <h2 className="app__section-title">Students</h2>

        <section className="app__grid" aria-label="Student list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              avatarColor={student.avatarColor}
              gpa={student.gpa}
              major={student.major}
              credits={student.credits}
              courses={student.courses}
            />
          ))}
        </section>
      </main>

      <footer className="app__footer">
        Student Dashboard — built with reusable React components and props.
      </footer>
    </div>
  );
}

export default App;
