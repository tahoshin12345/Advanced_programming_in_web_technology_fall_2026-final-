import { useContext, useEffect } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';
import AddStudentForm from './components/AddStudentForm.jsx';
import { StudentContext } from './context/StudentContext.jsx';
import './App.css';

function App() {
  const { students, displayedStudents, isLoading, searchQuery, setSearchQuery } =
    useContext(StudentContext);

  useEffect(() => {
    const count = displayedStudents.length;
    document.title = `Dashboard — ${count} Student${count === 1 ? '' : 's'}`;
  }, [displayedStudents.length]);

  const totalStudents = students.length;
  const averageGpa =
    totalStudents === 0
      ? 0
      : students.reduce((sum, student) => sum + student.gpa, 0) / totalStudents;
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

        <AddStudentForm />

        <h2 className="app__section-title">Students</h2>

        <div className="app__controls">
          <SearchBar placeholder="Search by name or major…" />
          <SortControls />
        </div>

        {isLoading ? (
          <div className="app__loading" role="status" aria-live="polite">
            <div className="loading-spinner" aria-hidden="true" />
            <p>Loading students…</p>
          </div>
        ) : (
          <>
            <p className="app__result-count" aria-live="polite">
              Showing {displayedStudents.length} of {totalStudents} students
            </p>

            {displayedStudents.length === 0 ? (
              <div className="app__empty">
                <p>
                  {totalStudents === 0
                    ? 'No students yet. Add the first one with the form above.'
                    : `No students found for “${searchQuery}”. Try a different name or major.`}
                </p>
                {totalStudents > 0 && (
                  <button
                    type="button"
                    className="app__empty-button"
                    onClick={() => setSearchQuery('')}
                  >
                    Clear search
                  </button>
                )}
              </div>
            ) : (
              <section className="app__grid" aria-label="Student list">
                {displayedStudents.map((student) => (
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
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
