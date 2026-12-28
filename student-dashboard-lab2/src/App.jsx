import { useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';
import studentsData from './data/students.js';
import './App.css';

function App() {

  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');

  const [sortBy, setSortBy] = useState('default');

  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentsData);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const query = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.major.toLowerCase().includes(query),
  );

  const displayedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'gpa') return b.gpa - a.gpa;
    return 0;
  });

  useEffect(() => {
    const count = displayedStudents.length;
    document.title = `Dashboard — ${count} Student${count === 1 ? '' : 's'}`;
  }, [displayedStudents.length]);

  const handleFavoriteChange = (id, isFavorite) => {
    setFavoriteIds((prev) =>
      isFavorite ? [...prev, id] : prev.filter((favId) => favId !== id),
    );
  };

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
        favoriteCount={favoriteIds.length}
      />

      <main className="app__main">
        <section className="app__summary" aria-label="Dashboard summary">
          <StatBadge label="Total Students" value={totalStudents} accent="#4f46e5" />
          <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} accent="#059669" />
          <StatBadge label="Courses Offered" value={totalCourses} accent="#db2777" />
        </section>

        <h2 className="app__section-title">Students</h2>

        <div className="app__controls">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name or major…"
          />
          <SortControls sortBy={sortBy} onSortChange={setSortBy} />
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
                  No students found for “{searchQuery}”. Try a different
                  name or major.
                </p>
                <button
                  type="button"
                  className="app__empty-button"
                  onClick={() => setSearchQuery('')}
                >
                  Clear search
                </button>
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
                    initialFavorite={favoriteIds.includes(student.id)}
                    onFavoriteChange={handleFavoriteChange}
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
